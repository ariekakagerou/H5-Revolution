import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { FaEye, FaExpandArrowsAlt, FaLightbulb } from "react-icons/fa";
import { MEMBERS } from "../data/idolData";

export const SIGHTLINE_ZONES = {
  vip: {
    id: "vip",
    label: "VIP / Front Pit",
    cameraPos: [0.6, 1.35, 0.3],
    target: [0, 1.45, -4.6],
    distance: "8m - 12m",
    elevation: "Eye-Level Stage",
    angle: "Close-Up Catwalk",
    description: "Tepat di depan B-Stage & catwalk, sangat dekat dengan koreografi dan interaksi member.",
  },
  arena: {
    id: "arena",
    label: "Arena / CAT 1",
    cameraPos: [1.4, 2.3, 4.1],
    target: [0, 1.6, -4.4],
    distance: "24m - 30m",
    elevation: "Low Tribune",
    angle: "Center Sightline",
    description: "Posisi tengah seimbang untuk menikmati formasi 5 member sekaligus visual LED utama.",
  },
  balcony: {
    id: "balcony",
    label: "Balcony / Upper",
    cameraPos: [-1.8, 4.85, 7.8],
    target: [0, 1.2, -3.8],
    distance: "46m - 55m",
    elevation: "Upper Deck",
    angle: "Full Panorama",
    description: "Sudut pandang menyeluruh terhadap seluruh panggung, tata cahaya, dan lautan lightstick.",
  },
  overview: {
    id: "overview",
    label: "Overview 360°",
    cameraPos: [9.8, 7.6, 9.6],
    target: [0, 0.8, -2.0],
    distance: "Full Arena",
    elevation: "Bird's-Eye",
    angle: "360° Layout",
    description: "Tampilan arsitektur arena lengkap beserta pembagian zona penonton.",
  },
};

const createStageScreenTexture = (venueName) => {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, 1024, 512);
  grad.addColorStop(0, "#09090D");
  grad.addColorStop(0.5, "#1E1B2E");
  grad.addColorStop(1, "#09090D");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle stage grid lines
  ctx.strokeStyle = "rgba(250, 204, 21, 0.16)";
  ctx.lineWidth = 2;
  for (let y = 64; y < 512; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Gold accent frame
  ctx.strokeStyle = "#FACC15";
  ctx.lineWidth = 8;
  ctx.strokeRect(20, 20, 984, 472);

  // Top label
  ctx.fillStyle = "#FACC15";
  ctx.font = "bold 26px monospace";
  ctx.textAlign = "center";
  ctx.fillText("2026 WORLD TOUR • LIVE STAGE", 512, 130);

  // Main Title
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "900 84px sans-serif";
  ctx.fillText("H5-REVOLUTION", 512, 245);

  // Subtitle
  ctx.fillStyle = "#FB7185";
  ctx.font = "bold 32px monospace";
  ctx.fillText(venueName.toUpperCase(), 512, 320);

  // 5 member color bars
  const colors = MEMBERS.map((m) => m.colorHex);
  const barW = 110;
  const gap = 20;
  const startX = 512 - ((barW * 5 + gap * 4) / 2);
  colors.forEach((hex, idx) => {
    ctx.fillStyle = hex;
    ctx.fillRect(startX + idx * (barW + gap), 385, barW, 14);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
};

/**
 * StageSightline3D
 * Interactive Three.js WebGL 3D concert arena & seat sightline simulator.
 */
const StageSightline3D = ({
  zone = "vip",
  onSelectZone,
  venueName = "Tokyo Dome",
  accentColor = "#FACC15",
  className = "w-full h-[320px] sm:h-[380px]",
}) => {
  const containerRef = useRef(null);
  const cameraLerpRef = useRef(null);
  const activeZoneRef = useRef(zone);
  const accentRef = useRef(accentColor);
  const [stageLightsOn, setStageLightsOn] = useState(true);
  const lightsOnRef = useRef(true);
  const [webglError, setWebglError] = useState(false);

  const currentZoneMeta = SIGHTLINE_ZONES[zone] || SIGHTLINE_ZONES.vip;

  useEffect(() => {
    activeZoneRef.current = zone;
    const preset = SIGHTLINE_ZONES[zone] || SIGHTLINE_ZONES.vip;
    cameraLerpRef.current = {
      pos: new THREE.Vector3(...preset.cameraPos),
      target: new THREE.Vector3(...preset.target),
      alpha: 0,
    };
  }, [zone]);

  useEffect(() => {
    accentRef.current = accentColor;
  }, [accentColor]);

  useEffect(() => {
    lightsOnRef.current = stageLightsOn;
  }, [stageLightsOn]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 360;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0b12, 0.025);

    const initial = SIGHTLINE_ZONES[activeZoneRef.current] || SIGHTLINE_ZONES.vip;
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(...initial.cameraPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initial.target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.minDistance = 2.0;
    controls.maxDistance = 22;

    const disposables = [];
    const track = (item) => {
      disposables.push(item);
      return item;
    };

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambient);

    const stageSpot = new THREE.SpotLight(0xfacc15, 6, 30, Math.PI * 0.35, 0.45);
    stageSpot.position.set(0, 9, -2);
    stageSpot.target.position.set(0, 0.8, -5);
    scene.add(stageSpot);
    scene.add(stageSpot.target);

    const backRim = new THREE.DirectionalLight(0xe11d48, 1.4);
    backRim.position.set(-5, 6, -8);
    scene.add(backRim);

    // Arena Floor
    const floorGeo = track(new THREE.PlaneGeometry(26, 28));
    const floorMat = track(
      new THREE.MeshStandardMaterial({ color: 0x101017, roughness: 0.85, metalness: 0.15 })
    );
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    // Stage Main Deck
    const stageMat = track(new THREE.MeshStandardMaterial({ color: 0x1a1a24, roughness: 0.4, metalness: 0.45 }));
    const goldMat = track(new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.85, emissive: 0xf59e0b, emissiveIntensity: 0.2 }));

    const mainStageGeo = track(new THREE.BoxGeometry(9.2, 0.9, 3.6));
    const mainStage = new THREE.Mesh(mainStageGeo, stageMat);
    mainStage.position.set(0, 0.45, -5.5);
    scene.add(mainStage);

    // Stage front gold edge trim
    const trimGeo = track(new THREE.BoxGeometry(9.3, 0.08, 0.08));
    const trimMesh = new THREE.Mesh(trimGeo, goldMat);
    trimMesh.position.set(0, 0.88, -3.7);
    scene.add(trimMesh);

    // Thrust Catwalk & B-Stage
    const catwalkGeo = track(new THREE.BoxGeometry(1.5, 0.88, 2.8));
    const catwalk = new THREE.Mesh(catwalkGeo, stageMat);
    catwalk.position.set(0, 0.44, -2.5);
    scene.add(catwalk);

    const bStageGeo = track(new THREE.CylinderGeometry(1.35, 1.45, 0.9, 32));
    const bStage = new THREE.Mesh(bStageGeo, stageMat);
    bStage.position.set(0, 0.45, -1.2);
    scene.add(bStage);

    const bStageRingGeo = track(new THREE.TorusGeometry(1.38, 0.04, 12, 48));
    const bStageRing = new THREE.Mesh(bStageRingGeo, goldMat);
    bStageRing.rotation.x = Math.PI / 2;
    bStageRing.position.set(0, 0.9, -1.2);
    scene.add(bStageRing);

    // Main LED Screen Backdrop
    const screenTex = createStageScreenTexture(venueName);
    if (screenTex) track(screenTex);
    const screenGeo = track(new THREE.PlaneGeometry(8.6, 4.2));
    const screenMat = track(
      new THREE.MeshBasicMaterial({
        map: screenTex,
        color: 0xffffff,
      })
    );
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 3.05, -7.15);
    scene.add(screenMesh);

    // Screen Truss Frame
    const trussGeo = track(new THREE.BoxGeometry(9.0, 4.5, 0.25));
    const trussMat = track(new THREE.MeshStandardMaterial({ color: 0x09090d, metalness: 0.8, roughness: 0.3 }));
    const trussMesh = new THREE.Mesh(trussGeo, trussMat);
    trussMesh.position.set(0, 3.05, -7.3);
    scene.add(trussMesh);

    // 5 Member Stage Performers / Illuminated Pedestal Markers
    const performerGeo = track(new THREE.CylinderGeometry(0.14, 0.18, 1.05, 16));
    const headGeo = track(new THREE.SphereGeometry(0.14, 16, 16));
    const memberPositions = [
      [0, 1.42, -1.2], // Center Yuki on B-Stage
      [-1.4, 1.42, -4.4],
      [1.4, 1.42, -4.4],
      [-2.8, 1.42, -4.9],
      [2.8, 1.42, -4.9],
    ];
    memberPositions.forEach((pos, idx) => {
      const mColor = MEMBERS[idx]?.colorHex || "#FACC15";
      const mMat = track(
        new THREE.MeshStandardMaterial({
          color: mColor,
          emissive: mColor,
          emissiveIntensity: 0.65,
          roughness: 0.3,
        })
      );
      const body = new THREE.Mesh(performerGeo, mMat);
      body.position.set(pos[0], pos[1], pos[2]);
      scene.add(body);

      const head = new THREE.Mesh(headGeo, mMat);
      head.position.set(pos[0], pos[1] + 0.68, pos[2]);
      scene.add(head);
    });

    // Volumetric Stage Light Beams
    const beamCones = [];
    const beamGeo = track(new THREE.ConeGeometry(1.5, 7.5, 24, 1, true));
    [-3.2, -1.1, 1.1, 3.2].forEach((bx, idx) => {
      const beamMat = track(
        new THREE.MeshBasicMaterial({
          color: idx % 2 === 0 ? 0xfacc15 : 0xe11d48,
          transparent: true,
          opacity: 0.11,
          side: THREE.DoubleSide,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.set(bx, 4.4, -4.6);
      beam.rotation.z = idx % 2 === 0 ? 0.22 : -0.22;
      scene.add(beam);
      beamCones.push({ mesh: beam, mat: beamMat, baseX: bx, phase: idx * 1.4 });
    });

    // Seating Tier Blocks (VIP, Arena, Balcony) with dynamic highlight
    const zoneMats = {};
    const makeZoneMesh = (zoneKey, w, h, d, x, y, z) => {
      const geo = track(new THREE.BoxGeometry(w, h, d));
      const mat = track(
        new THREE.MeshStandardMaterial({
          color: 0x22222e,
          emissive: 0xfacc15,
          emissiveIntensity: 0.05,
          roughness: 0.65,
        })
      );
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      scene.add(mesh);
      zoneMats[zoneKey] = mat;
    };

    // VIP Standing zone wrapping around B-Stage
    makeZoneMesh("vip", 7.4, 0.12, 3.2, 0, 0.06, 0.2);
    // Arena Floor / CAT 1 Tribune
    makeZoneMesh("arena", 10.6, 0.9, 3.4, 0, 0.45, 4.1);
    // Upper Balcony Tier
    makeZoneMesh("balcony", 12.8, 1.4, 3.6, 0, 3.1, 7.9);

    // Crowd Lightsticks (Single InstancedMesh for 60fps performance)
    const dotGeo = track(new THREE.SphereGeometry(0.055, 8, 8));
    const dotMat = track(new THREE.MeshBasicMaterial({ color: 0xfef08a }));
    const count = 240;
    const crowdMesh = new THREE.InstancedMesh(dotGeo, dotMat, count);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      let x = (Math.random() - 0.5) * 10.5;
      let z = -0.8 + Math.random() * 9.5;
      let y = 0.72;
      if (z > 6.1) {
        y = 4.05;
        x = (Math.random() - 0.5) * 12;
      } else if (z > 2.3) {
        y = 1.25;
      }
      dummy.position.set(x, y, z);
      dummy.updateMatrix();
      crowdMesh.setMatrixAt(i, dummy.matrix);
    }
    crowdMesh.instanceMatrix.needsUpdate = true;
    scene.add(crowdMesh);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let rafId;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (cameraLerpRef.current && cameraLerpRef.current.alpha < 1) {
        cameraLerpRef.current.alpha = Math.min(1, cameraLerpRef.current.alpha + 0.045);
        camera.position.lerp(cameraLerpRef.current.pos, 0.12);
        controls.target.lerp(cameraLerpRef.current.target, 0.12);
        if (cameraLerpRef.current.alpha >= 1) {
          cameraLerpRef.current = null;
        }
      }

      const activeKey = activeZoneRef.current;
      Object.entries(zoneMats).forEach(([key, mat]) => {
        const isHit = key === activeKey;
        mat.emissiveIntensity = isHit ? 0.45 + 0.15 * Math.sin(t * 3) : 0.04;
        mat.color.setHex(isHit ? 0x3b2f14 : 0x1e1e28);
      });

      const on = lightsOnRef.current;
      stageSpot.intensity = on ? 6 : 1.2;
      beamCones.forEach((b) => {
        b.mat.opacity = on ? 0.1 + 0.04 * Math.sin(t * 2 + b.phase) : 0;
        b.mesh.rotation.z = Math.sin(t * 0.9 + b.phase) * 0.28;
      });
      crowdMesh.visible = on;

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();
      disposables.forEach((d) => d.dispose?.());
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [venueName]);

  if (webglError) {
    return (
      <div className={`${className} rounded-2xl bg-zinc-900 text-zinc-400 text-xs font-mono flex items-center justify-center p-6 text-center`}>
        Pratinjau 3D Seat Sightline tidak tersedia pada perangkat ini.
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-zinc-950 text-white border border-zinc-800 overflow-hidden shadow-sm">
      {/* Top Toolbar */}
      <div className="px-4 sm:px-5 py-3.5 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <FaEye className="text-amber-400" size={13} />
          <span className="text-xs font-mono font-bold uppercase tracking-wider">
            3D Seat Sightline Simulator
          </span>
        </div>

        <button
          type="button"
          onClick={() => setStageLightsOn((prev) => !prev)}
          className={`px-3 py-1 rounded-lg text-[10px] font-mono font-bold uppercase flex items-center gap-1.5 border transition-colors cursor-pointer ${
            stageLightsOn
              ? "bg-amber-400 text-zinc-950 border-amber-400"
              : "bg-zinc-900 text-zinc-400 border-zinc-700"
          }`}
        >
          <FaLightbulb size={10} />
          <span>{stageLightsOn ? "Stage Lights ON" : "House Lights"}</span>
        </button>
      </div>

      {/* 3D Viewport */}
      <div className={`relative ${className}`}>
        <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing touch-none" />

        <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-sm border border-white/15 text-[10px] font-mono text-amber-300 pointer-events-none">
          VIEW: {currentZoneMeta.label.toUpperCase()}
        </div>

        <div className="hidden sm:flex items-center gap-1.5 absolute bottom-3 right-3 z-10 px-3 py-1 rounded-full bg-black/65 backdrop-blur-sm border border-white/15 text-[10px] font-mono text-zinc-300 pointer-events-none">
          <FaExpandArrowsAlt size={9} /> Drag untuk lihat sekitar • Scroll zoom
        </div>
      </div>

      {/* Zone Switcher & Sightline Telemetry */}
      <div className="p-4 sm:p-5 bg-[#121218] border-t border-zinc-800 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {Object.values(SIGHTLINE_ZONES).map((z) => {
            const active = zone === z.id;
            return (
              <button
                type="button"
                key={z.id}
                onClick={() => onSelectZone?.(z.id)}
                className={`py-2 px-2.5 rounded-xl text-[11px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? "bg-amber-400 text-zinc-950 border-amber-400"
                    : "bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-600"
                }`}
              >
                {z.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-2.5 text-center pt-1">
          <div className="p-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800">
            <span className="text-[9px] font-mono text-zinc-400 uppercase block">Jarak</span>
            <span className="text-xs font-mono font-bold text-amber-400">{currentZoneMeta.distance}</span>
          </div>
          <div className="p-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800">
            <span className="text-[9px] font-mono text-zinc-400 uppercase block">Elevasi</span>
            <span className="text-xs font-mono font-bold text-white">{currentZoneMeta.elevation}</span>
          </div>
          <div className="p-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800">
            <span className="text-[9px] font-mono text-zinc-400 uppercase block">Sudut</span>
            <span className="text-xs font-mono font-bold text-emerald-400">{currentZoneMeta.angle}</span>
          </div>
        </div>

        <p className="text-xs text-zinc-400 leading-relaxed">{currentZoneMeta.description}</p>
      </div>
    </div>
  );
};

export default StageSightline3D;
