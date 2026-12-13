"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Static CSS fallback rendered when WebGL is unavailable or before hydration.
 * Matches the premium hybrid theme (Navy, Teal, Platinum).
 */
export function HeroSculptureFallback() {
  return (
    <div
      className="hero-sculpture-fallback"
      role="img"
      aria-label="Platinum faceted polyhedron sculpture with teal accent edges on navy background"
    >
      <div className="hero-sculpture-fallback__core" />
      <div className="hero-sculpture-fallback__edge-highlight" />
    </div>
  );
}

/**
 * Premium 3D centerpiece: Faceted platinum polyhedron with teal accent edges.
 * Realistic materials, studio lighting, subtle pointer interaction.
 */
function checkWebGLSupport(): boolean {
  if (typeof document === "undefined") return true;
  try {
    const testCanvas = document.createElement("canvas");
    return Boolean(
      testCanvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
        testCanvas.getContext("webgl", { failIfMajorPerformanceCaveat: false })
    );
  } catch {
    return false;
  }
}

export default function HeroSculpture3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglSupported] = useState<boolean>(checkWebGLSupport);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !webglSupported) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarsePointer =
      window.matchMedia("(pointer: coarse)").matches ||
      navigator.maxTouchPoints > 0;
    const isMobileViewport = window.innerWidth < 768;

    // Scene & Camera
    const scene = new THREE.Scene();
    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobileViewport,
      alpha: true,
      powerPreference: "high-performance",
    });
    const maxDpr = isMobileViewport ? 1.5 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04,
    ).texture;

    container.appendChild(renderer.domElement);

    // Lighting — Midnight Navy studio with Teal accent
    const hemiLight = new THREE.HemisphereLight(0x18263a, 0x0c1421, 2.0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(3, 4, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd6e0ea, 0.6);
    fillLight.position.set(-3, 2, 3);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x55c6b5, 0.5);
    rimLight.position.set(0, -3, -4);
    scene.add(rimLight);

    const tealAccentLight = new THREE.PointLight(0x55c6b5, 8, 12);
    tealAccentLight.position.set(-2.5, 1.5, 2.5);
    scene.add(tealAccentLight);

    // Sculpture Group
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // 1. Main body: Faceted polyhedron (architectural platinum form)
    // Using Icosahedron with subdivisions for a faceted look
    const bodyGeo = new THREE.IcosahedronGeometry(1.35, 1);
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0xd6e0ea, // Platinum base
      metalness: 0.9,
      roughness: 0.2,
      clearcoat: 0.55,
      clearcoatRoughness: 0.12,
      reflectivity: 1.0,
      flatShading: true,
      envMapIntensity: 1.15,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    sculpture.add(bodyMesh);

    // 2. Teal accent edges - wireframe overlay on key edges
    const edgesGeo = new THREE.EdgesGeometry(bodyGeo);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0x55c6b5,
      transparent: true,
      opacity: 0.5,
      linewidth: 1,
    });
    const edges = new THREE.LineSegments(edgesGeo, edgesMat);
    sculpture.add(edges);
    edgesGeo.dispose();

    // 3. Inner core glow - subtle teal emission from within
    const coreGeo = new THREE.SphereGeometry(0.55, 24, 24);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x55c6b5,
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculpture.add(coreMesh);

    // 3b. Modelled orbit rings with a single teal node
    const orbitRingA = new THREE.Mesh(
      new THREE.TorusGeometry(1.95, 0.014, 8, 160),
      new THREE.MeshPhysicalMaterial({
        color: 0xd6e0ea,
        metalness: 0.9,
        roughness: 0.28,
        transparent: true,
        opacity: 0.55,
        envMapIntensity: 1.0,
      }),
    );
    orbitRingA.rotation.set(1.15, 0.2, 0);
    const orbitNode = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 16, 16),
      new THREE.MeshPhysicalMaterial({
        color: 0x55c6b5,
        emissive: 0x1d7a6d,
        emissiveIntensity: 0.6,
        metalness: 0.4,
        roughness: 0.3,
      }),
    );
    orbitNode.position.set(1.95, 0, 0);
    orbitRingA.add(orbitNode);
    sculpture.add(orbitRingA);

    const orbitRingB = new THREE.Mesh(
      new THREE.TorusGeometry(2.12, 0.01, 8, 160),
      new THREE.MeshPhysicalMaterial({
        color: 0x55c6b5,
        metalness: 0.8,
        roughness: 0.3,
        transparent: true,
        opacity: 0.4,
        envMapIntensity: 0.8,
      }),
    );
    orbitRingB.rotation.set(1.35, -0.35, 0);
    sculpture.add(orbitRingB);

    // 4. Subtle floating platinum platelets around the sculpture
    const plateletGroup = new THREE.Group();
    sculpture.add(plateletGroup);

    const plateletGeo = new THREE.BoxGeometry(0.18, 0.02, 0.28);
    const plateletMat = new THREE.MeshPhysicalMaterial({
      color: 0xe8edf2,
      metalness: 0.7,
      roughness: 0.18,
      clearcoat: 0.5,
      clearcoatRoughness: 0.1,
    });

    for (let i = 0; i < 8; i++) {
      const platelet = new THREE.Mesh(plateletGeo, plateletMat);
      const radius = 2.05;
      const theta = (i / 8) * Math.PI * 2;
      const phi = 0.42 + (i % 2) * 0.06 - 0.03;
      platelet.position.set(
        radius * Math.cos(theta) * Math.cos(phi),
        radius * Math.sin(phi),
        radius * Math.sin(theta) * Math.cos(phi)
      );
      platelet.rotation.set(0.42, -theta, 0.15);
      platelet.userData = {
        baseRadius: radius,
        baseTheta: theta,
        basePhi: phi,
        speed: 0.06 + (i % 3) * 0.015,
      };
      plateletGroup.add(platelet);
    }

    // Ground plane for shadow catching
    const groundGeo = new THREE.PlaneGeometry(8, 8);
    const groundMat = new THREE.ShadowMaterial({
      color: 0x101b2d,
      opacity: 0.25,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1.6;
    ground.receiveShadow = true;
    scene.add(ground);

    // Interaction & animation state
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let isInViewport = true;
    let isTabVisible = !document.hidden;
    let animationFrameId: number | null = null;
    const clock = new THREE.Clock();

    const handlePointerMove = (e: PointerEvent) => {
      if (isCoarsePointer || prefersReducedMotion) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetX = nx * 0.35;
      targetY = ny * 0.25;
    };

    if (!isCoarsePointer && !prefersReducedMotion) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
    }

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        // Slow, dignified rotation
        sculpture.rotation.y = elapsed * 0.06 + currentX;
        sculpture.rotation.x = Math.sin(elapsed * 0.3) * 0.08 + currentY;

        // Subtle breathing scale
        const breath = 1 + Math.sin(elapsed * 0.7) * 0.008;
        sculpture.scale.setScalar(breath);

        // Core pulse
        coreMesh.scale.setScalar(1 + Math.sin(elapsed * 1.2) * 0.06);
        coreMesh.material.opacity = 0.1 + Math.sin(elapsed * 1.2) * 0.03;

        // Slow counter-rotation of the orbit rings
        orbitRingA.rotation.z = elapsed * 0.05;
        orbitRingB.rotation.z = -elapsed * 0.035;

        // Platelets orbit slowly
        plateletGroup.children.forEach((platelet, i) => {
          const data = platelet.userData;
          const angle = elapsed * data.speed + data.baseTheta;
          const r = data.baseRadius + Math.sin(elapsed * 0.5 + i) * 0.08;
          platelet.position.x = r * Math.cos(angle) * Math.cos(data.basePhi);
          platelet.position.z = r * Math.sin(angle) * Math.cos(data.basePhi);
          platelet.position.y = r * Math.sin(data.basePhi) + Math.sin(elapsed * 0.9 + i) * 0.05;
          platelet.rotation.y += 0.003;
          platelet.rotation.x += 0.002;
        });

        // Smooth pointer parallax lerp
        currentX += (targetX - currentX) * 0.04;
        currentY += (targetY - currentY) * 0.04;
      }

      renderer.render(scene, camera);
    };

    const startLoop = () => {
      if (animationFrameId !== null || prefersReducedMotion) return;
      clock.start();
      const tick = () => {
        if (!isInViewport || !isTabVisible) {
          animationFrameId = null;
          return;
        }
        renderFrame();
        animationFrameId = window.requestAnimationFrame(tick);
      };
      animationFrameId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      clock.stop();
    };

    // Initial render (ensures reduced-motion users still see the sculpture)
    renderFrame();
    if (!prefersReducedMotion) {
      startLoop();
    }

    // Pause when outside viewport
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isInViewport = entry ? entry.isIntersecting : true;
        if (isInViewport && isTabVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    // Pause when tab is hidden
    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isInViewport && isTabVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Responsive resize
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const newW = Math.max(1, Math.floor(entry.contentRect.width));
      const newH = Math.max(1, Math.floor(entry.contentRect.height));
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
      if (prefersReducedMotion) {
        renderFrame();
      }
    });
    resizeObserver.observe(container);

    // Cleanup & resource disposal
    return () => {
      stopLoop();
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();

      pmremGenerator.dispose();
      scene.environment?.dispose();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglSupported]);

  if (!webglSupported) {
    return <HeroSculptureFallback />;
  }

  return (
    <div
      ref={containerRef}
      className="hero-sculpture-canvas-wrap"
      role="img"
      aria-label="Interactive 3D platinum faceted polyhedron sculpture with teal accent edges"
    />
  );
}