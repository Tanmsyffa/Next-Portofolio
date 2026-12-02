import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import * as THREE from "three";

export default function ThreeBackground() {
  const containerRef = useRef(null);
  const materialRef = useRef(null);
  const renderOnceRef = useRef(null);
  const userPausedRef = useRef(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const initialDark = document.documentElement.classList.contains("dark");
    userPausedRef.current = Boolean(window.__bgPaused);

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
    camera.position.y = 15;
    camera.position.z = 30;
    camera.rotation.x = -Math.PI / 8;

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    container.appendChild(renderer.domElement);

    const segments = isMobile ? 18 : 42;
    const planeGeometry = new THREE.PlaneGeometry(150, 150, segments, segments);
    planeGeometry.rotateX(-Math.PI / 2);

    const wireframeGeometry = new THREE.WireframeGeometry(planeGeometry);
    const material = new THREE.LineBasicMaterial({
      color: initialDark ? 0xffffff : 0x09090b,
      transparent: true,
      opacity: initialDark ? 0.08 : 0.06,
    });
    materialRef.current = material;

    const wireframe = new THREE.LineSegments(wireframeGeometry, material);
    scene.add(wireframe);

    const renderOnce = () => {
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    };
    renderOnceRef.current = renderOnce;

    let mouseX = 0;
    let scrollProgress = 0;
    let windowHalfX = window.innerWidth / 2;

    const updateScrollProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onDocumentMouseMove = (event) => {
      mouseX = (event.clientX - windowHalfX) * 0.01;
    };

    if (!isMobile && !prefersReducedMotion) {
      document.addEventListener("mousemove", onDocumentMouseMove, { passive: true });
    }
    if (!prefersReducedMotion) {
      updateScrollProgress();
      window.addEventListener("scroll", updateScrollProgress, { passive: true });
    }

    const updateVertices = (time) => {
      const waveSpeed = isMobile ? 0.28 : 0.45;
      const positions = wireframeGeometry.attributes.position.array;
      for (let i = 0; i < positions.length; i += 3) {
        const x = positions[i];
        const z = positions[i + 2];
        positions[i + 1] =
          Math.sin(x * 0.1 + time * waveSpeed) * 2 +
          Math.cos(z * 0.1 + time * (waveSpeed * 0.8)) * 2;
      }
      wireframeGeometry.attributes.position.needsUpdate = true;
    };

    const clock = new THREE.Clock();
    let elapsedOffset = 0;
    let animationFrameId = null;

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

      // Gently shift camera elevation and depth with page scroll progress.
      const targetY = 15 - scrollProgress * 4.5;
      const targetZ = 30 - scrollProgress * 7;
      camera.position.y += (targetY - camera.position.y) * 0.06;
      camera.position.z += (targetZ - camera.position.z) * 0.06;
      wireframe.rotation.y += (scrollProgress * 0.18 - wireframe.rotation.y) * 0.05;

      updateVertices(time);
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

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    updateVertices(0);
    renderOnce();
    startLoop();

    return () => {
      if (!isMobile && !prefersReducedMotion) {
        document.removeEventListener("mousemove", onDocumentMouseMove);
      }
      if (!prefersReducedMotion) {
        window.removeEventListener("scroll", updateScrollProgress);
      }
      window.removeEventListener("resize", onWindowResize);
      window.removeEventListener("portfolio:bg-motion", onMotionToggle);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      stopLoop();

      planeGeometry.dispose();
      wireframeGeometry.dispose();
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
