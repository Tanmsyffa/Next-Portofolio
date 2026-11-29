import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import * as THREE from "three";

/**
 * 3D Wireframe Terrain Background
 * Mounts WebGL once, updates material theme in-place, pauses when tab is hidden,
 * and respects prefers-reduced-motion.
 */
export default function ThreeBackground() {
  const containerRef = useRef(null);
  const materialRef = useRef(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isMobile });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    container.appendChild(renderer.domElement);

    const segments = isMobile ? 20 : 45;
    const planeGeometry = new THREE.PlaneGeometry(150, 150, segments, segments);
    planeGeometry.rotateX(-Math.PI / 2);

    const wireframeGeometry = new THREE.WireframeGeometry(planeGeometry);
    const material = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.08,
    });
    materialRef.current = material;

    const wireframe = new THREE.LineSegments(wireframeGeometry, material);
    scene.add(wireframe);

    let mouseX = 0;
    let windowHalfX = window.innerWidth / 2;

    const onDocumentMouseMove = (event) => {
      mouseX = (event.clientX - windowHalfX) * 0.01;
    };
    if (!isMobile && !prefersReducedMotion) {
      document.addEventListener("mousemove", onDocumentMouseMove, { passive: true });
    }

    const updateVertices = (time) => {
      const waveSpeed = isMobile ? 0.3 : 0.5;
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

    const onWindowResize = () => {
      windowHalfX = window.innerWidth / 2;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };
    window.addEventListener("resize", onWindowResize, false);

    if (prefersReducedMotion) {
      updateVertices(0);
      camera.lookAt(scene.position);
      renderer.render(scene, camera);

      return () => {
        window.removeEventListener("resize", onWindowResize);
        planeGeometry.dispose();
        wireframeGeometry.dispose();
        material.dispose();
        materialRef.current = null;
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      };
    }

    const clock = new THREE.Clock();
    let animationFrameId = null;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      if (!isMobile) {
        const targetX = mouseX * 0.5;
        camera.position.x += (targetX - camera.position.x) * 0.05;
      }
      camera.lookAt(scene.position);

      updateVertices(time);
      renderer.render(scene, camera);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (animationFrameId !== null) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
        clock.stop();
      } else {
        clock.start();
        if (animationFrameId === null) {
          animate();
        }
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    animate();

    return () => {
      if (!isMobile) {
        document.removeEventListener("mousemove", onDocumentMouseMove);
      }
      window.removeEventListener("resize", onWindowResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }

      planeGeometry.dispose();
      wireframeGeometry.dispose();
      material.dispose();
      materialRef.current = null;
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
    material.color.setHex(isDark ? 0xffffff : 0x000000);
    material.opacity = isDark ? 0.08 : 0.06;
  }, [resolvedTheme]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: resolvedTheme === "dark" ? 1 : 0.8 }}
      aria-hidden="true"
    />
  );
}
