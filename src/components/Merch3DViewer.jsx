import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { FaRotate, FaPause, FaPlay, FaCube } from "react-icons/fa6";

const createLabelTexture = (heading, subheading, accentHex = "#F59E0B", variant = "dark") => {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = variant === "cream" ? "#FAF8F3" : "#11121A";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle geometric border
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 10;
  ctx.strokeRect(24, 24, 464, 464);

  ctx.strokeStyle = variant === "cream" ? "rgba(17,18,26,0.18)" : "rgba(255,255,255,0.14)";
  ctx.lineWidth = 2;
  ctx.strokeRect(42, 42, 428, 428);

  // Center emblem circle
  ctx.beginPath();
  ctx.arc(256, 200, 74, 0, Math.PI * 2);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.fillStyle = variant === "cream" ? "#11121A" : "#FFFFFF";
  ctx.font = "bold 56px Outfit, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("H5", 256, 220);

  ctx.fillStyle = variant === "cream" ? "#11121A" : "#FFFFFF";
  ctx.font = "bold 28px Outfit, sans-serif";
  ctx.fillText(heading.slice(0, 22), 256, 345);

  ctx.fillStyle = accentHex;
  ctx.font = "bold 18px monospace";
  ctx.fillText(subheading.slice(0, 28), 256, 385);

  ctx.fillStyle = variant === "cream" ? "#6B7280" : "#9CA3AF";
  ctx.font = "14px monospace";
  ctx.fillText("OFFICIAL COLLECTOR EDITION", 256, 442);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
};

const buildMerchGroup = (artType, colorHex, title, disposables) => {
  const root = new THREE.Group();
  const track = (item) => {
    disposables.push(item);
    return item;
  };

  const accent = new THREE.Color(colorHex || "#F59E0B");
  const goldMat = track(
    new THREE.MeshStandardMaterial({
      color: accent,
      metalness: 0.78,
      roughness: 0.25,
    })
  );
  const obsidianMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x14151e,
      metalness: 0.25,
      roughness: 0.55,
    })
  );

  if (artType === "album") {
    const frontTex = track(createLabelTexture("REVOLUTIONARY", "1ST FULL ALBUM", colorHex, "dark"));
    const frontMat = track(
      new THREE.MeshStandardMaterial({
        map: frontTex,
        roughness: 0.42,
        metalness: 0.15,
      })
    );

    const sleeveGeo = track(new THREE.BoxGeometry(2.1, 2.1, 0.16));
    const sleeveMats = [obsidianMat, obsidianMat, obsidianMat, obsidianMat, frontMat, obsidianMat];
    const sleeve = new THREE.Mesh(sleeveGeo, sleeveMats);
    sleeve.position.set(-0.35, 0, 0.06);
    root.add(sleeve);

    // Metallic obi strip on left edge
    const obiGeo = track(new THREE.BoxGeometry(0.28, 2.13, 0.19));
    const obi = new THREE.Mesh(obiGeo, goldMat);
    obi.position.set(-1.12, 0, 0.06);
    root.add(obi);

    // Partially emerging vinyl disc
    const vinylMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x0b0b10,
        metalness: 0.65,
        roughness: 0.22,
      })
    );
    const vinylGeo = track(new THREE.CylinderGeometry(0.95, 0.95, 0.04, 64));
    const vinyl = new THREE.Mesh(vinylGeo, vinylMat);
    vinyl.rotation.x = Math.PI / 2;
    vinyl.position.set(0.75, 0, -0.06);
    vinyl.name = "vinylDisc";
    root.add(vinyl);

    const labelGeo = track(new THREE.CylinderGeometry(0.34, 0.34, 0.048, 32));
    const label = new THREE.Mesh(labelGeo, goldMat);
    label.rotation.x = Math.PI / 2;
    label.position.set(0.75, 0, -0.06);
    root.add(label);
  } else if (artType === "photobook") {
    const coverTex = track(createLabelTexture("DAWN ARCHIVE", "220P PHOTOBOOK", colorHex, "cream"));
    const coverMat = track(
      new THREE.MeshStandardMaterial({
        map: coverTex,
        roughness: 0.6,
        metalness: 0.08,
      })
    );
    const pagesMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xf4efe6,
        roughness: 0.85,
      })
    );

    const bookGeo = track(new THREE.BoxGeometry(1.75, 2.35, 0.38));
    const book = new THREE.Mesh(bookGeo, [pagesMat, goldMat, pagesMat, pagesMat, coverMat, obsidianMat]);
    book.rotation.z = -0.04;
    root.add(book);

    // Bookmark ribbon
    const ribbonGeo = track(new THREE.BoxGeometry(0.08, 0.55, 0.02));
    const ribbon = new THREE.Mesh(ribbonGeo, goldMat);
    ribbon.position.set(0.25, -1.35, 0.05);
    ribbon.rotation.z = 0.08;
    root.add(ribbon);
  } else if (artType === "keychain") {
    const ringGeo = track(new THREE.TorusGeometry(0.38, 0.055, 16, 48));
    const ring = new THREE.Mesh(ringGeo, goldMat);
    ring.position.set(0, 1.15, 0);
    root.add(ring);

    const linkGeo = track(new THREE.CylinderGeometry(0.04, 0.04, 0.42, 16));
    const link = new THREE.Mesh(linkGeo, goldMat);
    link.position.set(0, 0.62, 0);
    root.add(link);

    const crestTex = track(createLabelTexture("H5 CREST", title || "ACRYLIC CHARM", colorHex, "dark"));
    const crestMat = track(
      new THREE.MeshStandardMaterial({
        map: crestTex,
        roughness: 0.15,
        metalness: 0.3,
      })
    );
    const acrylicRim = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.55,
        roughness: 0.1,
        metalness: 0.1,
      })
    );

    const charmGeo = track(new THREE.BoxGeometry(1.35, 1.35, 0.16));
    const charm = new THREE.Mesh(charmGeo, [
      acrylicRim,
      acrylicRim,
      acrylicRim,
      acrylicRim,
      crestMat,
      crestMat,
    ]);
    charm.position.set(0, -0.25, 0);
    charm.rotation.z = Math.PI / 16;
    root.add(charm);
  } else if (artType === "towel") {
    const barGeo = track(new THREE.CylinderGeometry(0.06, 0.06, 2.9, 24));
    const bar = new THREE.Mesh(barGeo, goldMat);
    bar.rotation.z = Math.PI / 2;
    bar.position.set(0, 0.9, 0);
    root.add(bar);

    const towelTex = track(createLabelTexture("WE ARE H5", "JACQUARD MUFFLER", colorHex, "dark"));
    const towelMat = track(
      new THREE.MeshStandardMaterial({
        map: towelTex,
        roughness: 0.85,
        metalness: 0.05,
        side: THREE.DoubleSide,
      })
    );
    const clothGeo = track(new THREE.BoxGeometry(2.4, 1.45, 0.08));
    const cloth = new THREE.Mesh(clothGeo, [goldMat, goldMat, goldMat, goldMat, towelMat, towelMat]);
    cloth.position.set(0, 0.1, 0);
    root.add(cloth);
  } else {
    // Apparel showcase bust / tour tee
    const frontTex = track(createLabelTexture("WORLD TOUR '26", "OVERSIZED TEE", colorHex, "dark"));
    const shirtFront = track(
      new THREE.MeshStandardMaterial({
        map: frontTex,
        roughness: 0.78,
        metalness: 0.05,
      })
    );
    const fabricMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x181924,
        roughness: 0.82,
      })
    );

    const torsoGeo = track(new THREE.BoxGeometry(1.55, 2.05, 0.36));
    const torso = new THREE.Mesh(torsoGeo, [fabricMat, fabricMat, fabricMat, fabricMat, shirtFront, fabricMat]);
    torso.position.set(0, -0.05, 0);
    root.add(torso);

    const leftSleeve = new THREE.Mesh(track(new THREE.BoxGeometry(0.75, 0.56, 0.32)), fabricMat);
    leftSleeve.position.set(-1.02, 0.62, 0);
    leftSleeve.rotation.z = 0.38;
    root.add(leftSleeve);

    const rightSleeve = new THREE.Mesh(track(new THREE.BoxGeometry(0.75, 0.56, 0.32)), fabricMat);
    rightSleeve.position.set(1.02, 0.62, 0);
    rightSleeve.rotation.z = -0.38;
    root.add(rightSleeve);

    const collar = new THREE.Mesh(track(new THREE.TorusGeometry(0.32, 0.06, 12, 32)), goldMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 0.98, 0);
    root.add(collar);
  }

  return root;
};

const Merch3DViewer = ({
  artType = "album",
  title = "",
  colorHex = "#F59E0B",
  className = "w-full h-[360px] sm:h-[420px]",
}) => {
  const containerRef = useRef(null);
  const controlsRef = useRef(null);
  const autoRotateRef = useRef(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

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
    const height = container.clientHeight || 400;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0.4, 0.55, 4.4);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 6.8;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 1.8;
    controlsRef.current = controls;

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff7e6, 2.0);
    keyLight.position.set(3.5, 4.5, 4.2);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(new THREE.Color(colorHex || "#F59E0B"), 2.4, 15);
    rimLight.position.set(-3.2, 1.5, -2.5);
    scene.add(rimLight);

    const disposables = [];
    const merchGroup = buildMerchGroup(artType, colorHex, title, disposables);
    scene.add(merchGroup);

    // Pedestal ring
    const ringGeo = new THREE.RingGeometry(1.18, 1.24, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colorHex || "#F59E0B"),
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    disposables.push(ringGeo, ringMat);
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.y = -1.55;
    scene.add(ringMesh);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      merchGroup.position.y = Math.sin(elapsed * 1.4) * 0.06;
      const vinyl = merchGroup.getObjectByName("vinylDisc");
      if (vinyl) {
        vinyl.rotation.y = elapsed * 0.8;
      }
      controls.update();
      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const nextW = container.clientWidth || 400;
      const nextH = container.clientHeight || 400;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      controls.dispose();
      disposables.forEach((d) => d.dispose?.());
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [artType, colorHex, title]);

  const handleResetView = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  if (webglError) {
    return (
      <div className={`${className} rounded-2xl bg-[#11121A] text-gray-300 flex flex-col items-center justify-center p-6 text-center`}>
        <FaCube className="text-3xl text-amber-500 mb-3" />
        <p className="text-sm font-bold text-white">Pratinjau 3D tidak tersedia</p>
        <p className="text-xs text-gray-400 mt-1">Browser Anda belum mengaktifkan WebGL.</p>
      </div>
    );
  }

  return (
    <div className="relative w-full">
      <div ref={containerRef} className={`${className} cursor-grab active:cursor-grabbing`} />

      {/* Top badge */}
      <div className="absolute top-3 left-3 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 border border-white/10 text-[10px] font-mono tracking-widest uppercase text-amber-400">
          <FaCube className="text-[10px]" /> 360° 3D Preview
        </span>
      </div>

      {/* Bottom controls */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
        <span className="px-3 py-1 rounded-full bg-black/70 border border-white/10 text-[10px] font-mono text-gray-300">
          Seret untuk putar • Scroll untuk zoom
        </span>
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            aria-label={autoRotate ? "Jeda rotasi" : "Putar otomatis"}
            className="w-8 h-8 rounded-full bg-black/75 hover:bg-black border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {autoRotate ? <FaPause className="text-[10px]" /> : <FaPlay className="text-[10px]" />}
          </button>
          <button
            type="button"
            onClick={handleResetView}
            aria-label="Reset sudut kamera"
            className="w-8 h-8 rounded-full bg-black/75 hover:bg-black border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <FaRotate className="text-[10px]" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Merch3DViewer;
