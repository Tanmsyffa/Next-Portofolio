import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import * as THREE from "three";

export default function ThreeBackground() {
  const containerRef = useRef(null);
  const materialRef = useRef(null);
  const renderOnceRef = useRef(null);
  const userPausedRef = useRef(false);
  const modeRef = useRef("terrain");
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const initialDark = document.documentElement.classList.contains("dark");
    userPausedRef.current = Boolean(window.__bgPaused);
    modeRef.current = window.__bgMode === "sphere" ? "sphere" : "terrain";

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isMobile });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 15, 30);

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    container.appendChild(renderer.domElement);

    const material = new THREE.LineBasicMaterial({
      color: initialDark ? 0xffffff : 0x09090b,
      transparent: true,
      opacity: initialDark ? 0.08 : 0.06,
    });
    materialRef.current = material;

    // Geometry 1: Terrain wireframe plane
    const segments = isMobile ? 18 : 42;
    const planeGeometry = new THREE.PlaneGeometry(150, 150, segments, segments);
    planeGeometry.rotateX(-Math.PI / 2);
    const terrainWireGeometry = new THREE.WireframeGeometry(planeGeometry);
    const terrainMesh = new THREE.LineSegments(terrainWireGeometry, material);
    scene.add(terrainMesh);

    // Geometry 2: Sculptural wireframe icosahedron sphere
    const sphereBaseGeometry = new THREE.IcosahedronGeometry(16, isMobile ? 2 : 3);
    const sphereWireGeometry = new THREE.WireframeGeometry(sphereBaseGeometry);
    const sphereMesh = new THREE.LineSegments(sphereWireGeometry, material);
    sphereMesh.position.set(0, 2, -4);
    scene.add(sphereMesh);

    const syncVisibility = () => {
      const isSphere = modeRef.current === "sphere";
      terrainMesh.visible = !isSphere;
      sphereMesh.visible = isSphere;
    };
    syncVisibility();

    const renderOnce = () => {
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    };
    renderOnceRef.current = renderOnce;

    let mouseX = 0;
    let mouseY = 0;
    let scrollProgress = 0;
    let windowHalfX = window.innerWidth / 2;
    let windowHalfY = window.innerHeight / 2;

    // Subtle decaying physics ripple triggered by clicks on non-interactive canvas area.
    const ripple = { active: false, x: 0, z: 0, startTime: 0 };

    const updateScrollProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onDocumentMouseMove = (event) => {
      mouseX = (event.clientX - windowHalfX) * 0.01;
      mouseY = (event.clientY - windowHalfY) * 0.005;
    };

    const clock = new THREE.Clock();
    let elapsedOffset = 0;
    let animationFrameId = null;

    const getCurrentTime = () =>
      elapsedOffset + (clock.running ? clock.getElapsedTime() : 0);

    const onDocumentClick = (event) => {
      if (prefersReducedMotion || userPausedRef.current) return;
      if (event.target.closest("a, button, input, textarea, [role='dialog']")) return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      ripple.active = true;
      ripple.x = nx * 42;
      ripple.z = ny * 36;
      ripple.startTime = getCurrentTime();
    };

    if (!isMobile && !prefersReducedMotion) {
      document.addEventListener("mousemove", onDocumentMouseMove, { passive: true });
    }
    if (!prefersReducedMotion) {
      updateScrollProgress();
      window.addEventListener("scroll", updateScrollProgress, { passive: true });
      document.addEventListener("click", onDocumentClick, { passive: true });
    }

    const updateTerrainVertices = (time) => {
      const waveSpeed = isMobile ? 0.28 : 0.45;
      const positions = terrainWireGeometry.attributes.position.array;
      const rippleAge = ripple.active ? time - ripple.startTime : 99;
      if (rippleAge > 3.2) {
        ripple.active = false;
      }

      for (let i = 0; i < positions.length; i += 3) {
        const x = positions[i];
        const z = positions[i + 2];
        let y =
          Math.sin(x * 0.1 + time * waveSpeed) * 2 +
          Math.cos(z * 0.1 + time * (waveSpeed * 0.8)) * 2;

        if (ripple.active) {
          const dx = x - ripple.x;
          const dz = z - ripple.z;
          const dist = Math.sqrt(dx * dx + dz * dz);
          const waveFront = rippleAge * 26;
          const envelope = Math.exp(-Math.pow((dist - waveFront) / 10, 2)) * Math.exp(-rippleAge * 1.1);
          y += Math.sin(dist * 0.35 - rippleAge * 8) * 3.2 * envelope;
        }

        positions[i + 1] = y;
      }
      terrainWireGeometry.attributes.position.needsUpdate = true;
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      if (clock.running) {
        elapsedOffset += clock.getElapsedTime();
        clock.stop();
      }
    };

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = elapsedOffset + clock.getElapsedTime();

      if (!isMobile) {
        const targetX = mouseX * 0.5;
        camera.position.x += (targetX - camera.position.x) * 0.05;
      }

      if (modeRef.current === "sphere") {
        const targetY = 3 - scrollProgress * 4 + (isMobile ? 0 : -mouseY * 0.6);
        const targetZ = 34 - scrollProgress * 6;
        camera.position.y += (targetY - camera.position.y) * 0.06;
        camera.position.z += (targetZ - camera.position.z) * 0.06;

        sphereMesh.rotation.y = time * 0.12 + scrollProgress * 1.1;
        sphereMesh.rotation.x = time * 0.07 + scrollProgress * 0.45;
        const pulse = ripple.active
          ? 1 + Math.max(0, 1 - (time - ripple.startTime) / 1.4) * 0.06
          : 1;
        sphereMesh.scale.setScalar(pulse);
        if (ripple.active && time - ripple.startTime > 1.5) {
          ripple.active = false;
        }
      } else {
        const targetY = 15 - scrollProgress * 4.5;
        const targetZ = 30 - scrollProgress * 7;
        camera.position.y += (targetY - camera.position.y) * 0.06;
        camera.position.z += (targetZ - camera.position.z) * 0.06;
        terrainMesh.rotation.y += (scrollProgress * 0.18 - terrainMesh.rotation.y) * 0.05;
        updateTerrainVertices(time);
      }

      renderOnce();
    };

    const startLoop = () => {
      if (prefersReducedMotion || userPausedRef.current || document.hidden) return;
      clock.start();
      if (animationFrameId === null) {
        animate();
      }
    };

    const onWindowResize = () => {
      windowHalfX = window.innerWidth / 2;
      windowHalfY = window.innerHeight / 2;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      if (animationFrameId === null) {
        renderOnce();
      }
    };
    window.addEventListener("resize", onWindowResize, false);

    const onMotionToggle = (event) => {
      const paused = Boolean(event.detail?.paused);
      userPausedRef.current = paused;
      window.__bgPaused = paused;
      if (paused) {
        stopLoop();
        renderOnce();
      } else {
        startLoop();
      }
    };
    window.addEventListener("portfolio:bg-motion", onMotionToggle);

    const onModeToggle = (event) => {
      const nextMode = event.detail?.mode === "sphere" ? "sphere" : "terrain";
      modeRef.current = nextMode;
      window.__bgMode = nextMode;
      syncVisibility();
      if (nextMode === "sphere") {
        camera.position.set(0, 3, 34);
      } else {
        camera.position.set(0, 15, 30);
      }
      renderOnce();
    };
    window.addEventListener("portfolio:bg-mode", onModeToggle);

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    updateTerrainVertices(0);
    renderOnce();
    startLoop();

    return () => {
      if (!isMobile && !prefersReducedMotion) {
        document.removeEventListener("mousemove", onDocumentMouseMove);
      }
      if (!prefersReducedMotion) {
        window.removeEventListener("scroll", updateScrollProgress);
        document.removeEventListener("click", onDocumentClick);
      }
      window.removeEventListener("resize", onWindowResize);
      window.removeEventListener("portfolio:bg-motion", onMotionToggle);
      window.removeEventListener("portfolio:bg-mode", onModeToggle);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      stopLoop();

      planeGeometry.dispose();
      terrainWireGeometry.dispose();
      sphereBaseGeometry.dispose();
      sphereWireGeometry.dispose();
      material.dispose();
      materialRef.current = null;
      renderOnceRef.current = null;
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const material = materialRef.current;
    if (!material) return;
    const isDark = resolvedTheme === "dark";
    material.color.setHex(isDark ? 0xffffff : 0x09090b);
    material.opacity = isDark ? 0.08 : 0.06;
    renderOnceRef.current?.();
  }, [resolvedTheme]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: resolvedTheme === "dark" ? 1 : 0.85 }}
      aria-hidden="true"
    />
  );
}
