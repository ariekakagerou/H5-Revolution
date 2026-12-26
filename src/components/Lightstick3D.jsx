import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { FaSyncAlt, FaPause, FaPlay } from "react-icons/fa";

const CAMERA_PRESETS = {
  full: { pos: [0.35, 0.55, 5.2], target: [0, 0.05, 0] },
  dome: { pos: [0.15, 1.35, 3.1], target: [0, 1.15, 0] },
  handle: { pos: [1.4, -0.55, 3.0], target: [0, -0.85, 0] },
  orbit: { pos: [-2.6, 1.85, 3.2], target: [0, 1.1, 0] },
};

/**
 * Lightstick3D
 * Real-time Three.js WebGL interactive model of the H5-Revolution Official Lightstick V2.
 */
const Lightstick3D = ({
  colorHex = "#E11D48",
  isPowerOn = true,
  mode = "pulse",
  brightness = 95,
  viewPreset = "full",
  onTogglePower,
  className = "w-full h-[380px] sm:h-[430px]",
  compact = false,
}) => {
  const containerRef = useRef(null);
  const stateRef = useRef({ colorHex, isPowerOn, mode, brightness, autoRotate: true });
  const initialPresetRef = useRef(CAMERA_PRESETS[viewPreset] || CAMERA_PRESETS.full);
  const cameraTargetRef = useRef(null);
  const controlsRef = useRef(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [webglError, setWebglError] = useState(false);

  // Sync reactive props into animation loop without recreating scene
  useEffect(() => {
    stateRef.current = {
      ...stateRef.current,
      colorHex,
      isPowerOn,
      mode,
      brightness,
    };
  }, [colorHex, isPowerOn, mode, brightness]);

  useEffect(() => {
    stateRef.current.autoRotate = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  // Smooth camera preset transition
  useEffect(() => {
    const preset = CAMERA_PRESETS[viewPreset] || CAMERA_PRESETS.full;
    cameraTargetRef.current = {
      pos: new THREE.Vector3(...preset.pos),
      target: new THREE.Vector3(...preset.target),
      progress: 0,
    };
  }, [viewPreset]);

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

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 420;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const preset = initialPresetRef.current;
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(...preset.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...preset.target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 7.5;
    controls.autoRotate = stateRef.current.autoRotate;
    controls.autoRotateSpeed = 1.4;
    controlsRef.current = controls;

    // Studio & Stage Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xfacc15, 1.1);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x94a3b8, 0.65);
    fillLight.position.set(0, -4, 3);
    scene.add(fillLight);

    // Master Lightstick Group
    const rootGroup = new THREE.Group();
    rootGroup.rotation.z = -0.06;
    scene.add(rootGroup);

    const disposables = [];
    const track = (obj) => {
      disposables.push(obj);
      return obj;
    };

    // Shared Materials
    const matteObsidianMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x16161d,
        roughness: 0.42,
        metalness: 0.28,
      })
    );
    const satinDarkMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x24242f,
        roughness: 0.3,
        metalness: 0.55,
      })
    );
    const stageGoldMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        roughness: 0.2,
        metalness: 0.88,
      })
    );
    const activeGlowMat = track(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(stateRef.current.colorHex),
        emissive: new THREE.Color(stateRef.current.colorHex),
        emissiveIntensity: 2.2,
        roughness: 0.15,
        metalness: 0.1,
      })
    );
    const haloAuraMat = track(
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(stateRef.current.colorHex),
        transparent: true,
        opacity: 0.16,
        depthWrite: false,
      })
    );
    const crystalDomeMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.3,
        roughness: 0.08,
        metalness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        reflectivity: 0.9,
        depthWrite: false,
      })
    );

    // 1. Handle Shaft (ergonomic tapered cylinder)
    const handleGeo = track(new THREE.CylinderGeometry(0.24, 0.195, 2.05, 48));
    const handleMesh = new THREE.Mesh(handleGeo, matteObsidianMat);
    handleMesh.position.y = -0.78;
    rootGroup.add(handleMesh);

    // Top handle flare
    const flareGeo = track(new THREE.CylinderGeometry(0.32, 0.24, 0.28, 48));
    const flareMesh = new THREE.Mesh(flareGeo, satinDarkMat);
    flareMesh.position.y = 0.38;
    rootGroup.add(flareMesh);

    // Stage Gold Collar
    const collarGeo = track(new THREE.CylinderGeometry(0.35, 0.33, 0.14, 48));
    const collarMesh = new THREE.Mesh(collarGeo, stageGoldMat);
    collarMesh.position.y = 0.56;
    rootGroup.add(collarMesh);

    // Upper Gold Lip Ring
    const lipGeo = track(new THREE.TorusGeometry(0.34, 0.025, 16, 48));
    const lipMesh = new THREE.Mesh(lipGeo, stageGoldMat);
    lipMesh.rotation.x = Math.PI / 2;
    lipMesh.position.y = 0.63;
    rootGroup.add(lipMesh);

    // Bottom Cap & Gold Trim
    const bottomCapGeo = track(new THREE.CylinderGeometry(0.195, 0.17, 0.14, 48));
    const bottomCapMesh = new THREE.Mesh(bottomCapGeo, satinDarkMat);
    bottomCapMesh.position.y = -1.87;
    rootGroup.add(bottomCapMesh);

    const bottomRingGeo = track(new THREE.TorusGeometry(0.196, 0.018, 12, 48));
    const bottomRingMesh = new THREE.Mesh(bottomRingGeo, stageGoldMat);
    bottomRingMesh.rotation.x = Math.PI / 2;
    bottomRingMesh.position.y = -1.8;
    rootGroup.add(bottomRingMesh);

    // Lanyard Wrist Loop
    const strapGeo = track(new THREE.TorusGeometry(0.24, 0.016, 12, 40, Math.PI * 1.4));
    const strapMesh = new THREE.Mesh(strapGeo, stageGoldMat);
    strapMesh.position.set(0.08, -2.07, 0);
    strapMesh.rotation.z = Math.PI * 0.82;
    rootGroup.add(strapMesh);

    // Illuminated LED Strip & Tactile Power Button on Handle Front
    const ledBarGeo = track(new THREE.BoxGeometry(0.055, 0.72, 0.05));
    const ledBarMesh = new THREE.Mesh(ledBarGeo, activeGlowMat);
    ledBarMesh.position.set(0, -0.82, 0.21);
    rootGroup.add(ledBarMesh);

    const btnRimGeo = track(new THREE.CylinderGeometry(0.095, 0.095, 0.05, 32));
    const btnRimMesh = new THREE.Mesh(btnRimGeo, stageGoldMat);
    btnRimMesh.rotation.x = Math.PI / 2;
    btnRimMesh.position.set(0, -0.25, 0.22);
    rootGroup.add(btnRimMesh);

    const btnCoreGeo = track(new THREE.CylinderGeometry(0.068, 0.068, 0.06, 32));
    const btnCoreMesh = new THREE.Mesh(btnCoreGeo, activeGlowMat);
    btnCoreMesh.rotation.x = Math.PI / 2;
    btnCoreMesh.position.set(0, -0.25, 0.225);
    rootGroup.add(btnCoreMesh);

    // 2. Crystal Dome Assembly
    const domeCenterY = 1.24;

    // Inner Glowing Core
    const coreGeo = track(new THREE.SphereGeometry(0.24, 32, 32));
    const coreMesh = new THREE.Mesh(coreGeo, activeGlowMat);
    coreMesh.position.y = domeCenterY;
    rootGroup.add(coreMesh);

    // Soft Outer Glow Aura inside Dome
    const auraGeo = track(new THREE.SphereGeometry(0.56, 32, 32));
    const auraMesh = new THREE.Mesh(auraGeo, haloAuraMat);
    auraMesh.position.y = domeCenterY;
    rootGroup.add(auraMesh);

    // 3D "H5" Emblem Group inside the Dome
    const emblemGroup = new THREE.Group();
    emblemGroup.position.y = domeCenterY;
    rootGroup.add(emblemGroup);

    const barMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xffffff,
        emissiveIntensity: 0.4,
        roughness: 0.2,
        metalness: 0.6,
      })
    );

    const addBar = (w, h, d, x, y, z = 0, mat = barMat, rz = 0) => {
      const geo = track(new THREE.BoxGeometry(w, h, d));
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      mesh.rotation.z = rz;
      emblemGroup.add(mesh);
      return mesh;
    };

    // Bold "H" (left side)
    addBar(0.085, 0.48, 0.09, -0.28, 0, 0);
    addBar(0.085, 0.48, 0.09, -0.08, 0, 0);
    addBar(0.22, 0.08, 0.09, -0.18, 0, 0);

    // Stylized Stage Gold "5" (right side)
    addBar(0.24, 0.08, 0.09, 0.16, 0.2, 0, stageGoldMat);
    addBar(0.08, 0.22, 0.09, 0.08, 0.11, 0, stageGoldMat);
    addBar(0.24, 0.08, 0.09, 0.16, 0.01, 0, stageGoldMat);
    addBar(0.08, 0.21, 0.09, 0.24, -0.1, 0, stageGoldMat);
    addBar(0.24, 0.08, 0.09, 0.16, -0.2, 0, stageGoldMat);

    // Signature Slanted Gold Orbital Ring around H5 Core
    const orbitRingGeo = track(new THREE.TorusGeometry(0.58, 0.022, 16, 64));
    const orbitRingMesh = new THREE.Mesh(orbitRingGeo, stageGoldMat);
    orbitRingMesh.rotation.set(0.95, 0.25, 0.42);
    emblemGroup.add(orbitRingMesh);

    const orbitDotGeo = track(new THREE.SphereGeometry(0.048, 16, 16));
    const orbitDot1 = new THREE.Mesh(orbitDotGeo, stageGoldMat);
    orbitDot1.position.set(0.58, 0, 0);
    orbitRingMesh.add(orbitDot1);
    const orbitDot2 = new THREE.Mesh(orbitDotGeo, stageGoldMat);
    orbitDot2.position.set(-0.58, 0, 0);
    orbitRingMesh.add(orbitDot2);

    // Outer Glass Sphere Dome
    const domeGeo = track(new THREE.SphereGeometry(0.74, 48, 48));
    const domeMesh = new THREE.Mesh(domeGeo, crystalDomeMat);
    domeMesh.position.y = domeCenterY;
    rootGroup.add(domeMesh);

    // Inner PointLight illuminating the dome & gold collar
    const innerLight = new THREE.PointLight(new THREE.Color(stateRef.current.colorHex), 4.5, 6.5);
    innerLight.position.set(0, domeCenterY, 0);
    rootGroup.add(innerLight);

    // Resize Observer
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

    // Animation Loop
    let rafId;
    const clock = new THREE.Clock();
    const targetColor = new THREE.Color();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const { colorHex: hex, isPowerOn: on, mode: lightMode, brightness: bright } = stateRef.current;

      // Smooth camera transition when preset changes
      if (cameraTargetRef.current && cameraTargetRef.current.progress < 1) {
        cameraTargetRef.current.progress = Math.min(1, cameraTargetRef.current.progress + 0.06);
        camera.position.lerp(cameraTargetRef.current.pos, 0.12);
        controls.target.lerp(cameraTargetRef.current.target, 0.12);
        if (cameraTargetRef.current.progress >= 1) {
          cameraTargetRef.current = null;
        }
      }

      // Dynamic Color & Mode Intensity
      targetColor.set(hex);
      activeGlowMat.color.lerp(targetColor, 0.15);
      activeGlowMat.emissive.lerp(targetColor, 0.15);
      haloAuraMat.color.lerp(targetColor, 0.15);
      innerLight.color.lerp(targetColor, 0.15);

      const normalizedBright = Math.max(0.2, Math.min(1.3, bright / 90));
      let wave = 1;
      if (!on) {
        wave = 0;
      } else if (lightMode === "pulse") {
        wave = 0.55 + 0.45 * Math.sin(elapsed * 2.6);
      } else if (lightMode === "strobe") {
        wave = Math.sin(elapsed * 16) > 0 ? 1.35 : 0.15;
      } else if (lightMode === "stage_sync") {
        wave = 0.7 + 0.45 * Math.sin(elapsed * 5.2);
      }

      activeGlowMat.emissiveIntensity = on ? 2.1 * normalizedBright * wave : 0.05;
      haloAuraMat.opacity = on ? 0.19 * normalizedBright * Math.max(0.3, wave) : 0;
      innerLight.intensity = on ? 4.8 * normalizedBright * wave : 0.1;

      // Subtle floating + emblem counter-rotation
      rootGroup.position.y = Math.sin(elapsed * 1.4) * 0.035;
      emblemGroup.rotation.y = elapsed * 0.35;

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();
      disposables.forEach((item) => item.dispose?.());
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleResetView = () => {
    const preset = CAMERA_PRESETS.full;
    cameraTargetRef.current = {
      pos: new THREE.Vector3(...preset.pos),
      target: new THREE.Vector3(...preset.target),
      progress: 0,
    };
  };

  if (webglError) {
    return (
      <div className={`${className} flex items-center justify-center rounded-2xl bg-zinc-900 text-zinc-400 text-xs font-mono p-6 text-center`}>
        WebGL 3D tidak didukung pada browser ini.
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {/* Dynamic Ambient Backlight */}
      <div
        className="absolute inset-8 rounded-full blur-[70px] pointer-events-none transition-all duration-500"
        style={{
          backgroundColor: isPowerOn ? colorHex : "transparent",
          opacity: isPowerOn ? Math.min(0.45, (brightness / 120) * 0.45) : 0,
        }}
      />

      {/* Three.js Mount Canvas */}
      <div
        ref={containerRef}
        className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing touch-none"
      />

      {/* Minimal 3D Controls Overlay */}
      <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setAutoRotate((prev) => !prev)}
          title={autoRotate ? "Jeda Putar Otomatis" : "Putar Otomatis"}
          className="w-8 h-8 rounded-lg bg-black/55 hover:bg-black/80 text-white border border-white/15 backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer"
        >
          {autoRotate ? <FaPause size={10} /> : <FaPlay size={10} />}
        </button>
        <button
          type="button"
          onClick={handleResetView}
          title="Reset Sudut Kamera"
          className="w-8 h-8 rounded-lg bg-black/55 hover:bg-black/80 text-white border border-white/15 backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer"
        >
          <FaSyncAlt size={10} />
        </button>
      </div>

      {!compact && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-full bg-black/55 border border-white/15 backdrop-blur-sm text-[10px] font-mono text-zinc-200 whitespace-nowrap pointer-events-none">
          Drag untuk putar 360° • Scroll untuk zoom
        </div>
      )}

      {onTogglePower && (
        <button
          type="button"
          onClick={onTogglePower}
          className="sr-only"
          aria-label="Toggle Lightstick Power"
        >
          Toggle Power
        </button>
      )}
    </div>
  );
};

export default Lightstick3D;
