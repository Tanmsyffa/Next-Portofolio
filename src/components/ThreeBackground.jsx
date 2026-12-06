import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import * as THREE from "three";
import { getCurrentStyle, getStyleMeta } from "@/lib/stylesConfig";

const TERRAIN_VERTEX_SHADER = `
  uniform float uTime;
  uniform float uWaveSpeed;
  uniform float uWaveAmp;
  uniform float uRippleActive;
  uniform vec2 uRippleCenter;
  uniform float uRippleAge;

  void main() {
    vec3 pos = position;
    float y = sin(pos.x * 0.1 + uTime * uWaveSpeed) * uWaveAmp
            + cos(pos.z * 0.1 + uTime * (uWaveSpeed * 0.8)) * uWaveAmp;

    if (uRippleActive > 0.5 && uRippleAge < 3.2) {
      float dist = length(pos.xz - uRippleCenter);
      float waveFront = uRippleAge * 26.0;
      float diff = (dist - waveFront) / 10.0;
      float envelope = exp(-(diff * diff)) * exp(-uRippleAge * 1.1);
      y += sin(dist * 0.35 - uRippleAge * 8.0) * (uWaveAmp * 1.6) * envelope;
    }

    pos.y = y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const TERRAIN_FRAGMENT_SHADER = `
  uniform vec3 uColor;
  uniform float uOpacity;

  void main() {
    gl_FragColor = vec4(uColor, uOpacity);
  }
`;

const VALID_MODES = new Set(["terrain", "sphere", "torus"]);

export default function ThreeBackground() {
  const containerRef = useRef(null);
  const terrainMaterialRef = useRef(null);
  const lineMaterialRef = useRef(null);
  const nailongOrbsRef = useRef(null);
  const renderOnceRef = useRef(null);
  const userPausedRef = useRef(false);
  const modeRef = useRef("terrain");
  const styleRef = useRef("obsidian");
  const customOpacityRef = useRef(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let cleanupScene = null;

    const initScene = () => {
      if (cancelled || !containerRef.current) return;

      const isMobile = window.innerWidth < 768;
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const initialDark = document.documentElement.classList.contains("dark");
      styleRef.current = getCurrentStyle();
      const initialStyleMeta = getStyleMeta(styleRef.current);
      userPausedRef.current = Boolean(window.__bgPaused);
      modeRef.current = VALID_MODES.has(window.__bgMode) ? window.__bgMode : "terrain";

      const defaultSpeed = isMobile ? 0.28 : 0.45;
      const defaultAmp = 2.0;
      const savedConfig = window.__shaderConfig || {};
      const initialSpeed = typeof savedConfig.speed === "number" ? savedConfig.speed : defaultSpeed;
      const initialAmp = typeof savedConfig.amplitude === "number" ? savedConfig.amplitude : defaultAmp;
      if (typeof savedConfig.opacity === "number") {
        customOpacityRef.current = savedConfig.opacity;
      }

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: !isMobile,
          powerPreference: "high-performance",
        });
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

      const initialColor = new THREE.Color(
        initialDark ? initialStyleMeta.wireDark : initialStyleMeta.wireLight
      );
      const initialOpacity =
        customOpacityRef.current !== null
          ? customOpacityRef.current
          : initialDark
          ? initialStyleMeta.wireOpacityDark
          : initialStyleMeta.wireOpacityLight;

      // Geometry 1: GPU-driven wireframe terrain
      const segments = isMobile ? 20 : 44;
      const planeGeometry = new THREE.PlaneGeometry(150, 150, segments, segments);
      planeGeometry.rotateX(-Math.PI / 2);
      const terrainWireGeometry = new THREE.WireframeGeometry(planeGeometry);

      const terrainMaterial = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uWaveSpeed: { value: initialSpeed },
          uWaveAmp: { value: initialAmp },
          uRippleActive: { value: 0 },
          uRippleCenter: { value: new THREE.Vector2(0, 0) },
          uRippleAge: { value: 10 },
          uColor: { value: initialColor.clone() },
          uOpacity: { value: initialOpacity },
        },
        vertexShader: TERRAIN_VERTEX_SHADER,
        fragmentShader: TERRAIN_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
      });
      terrainMaterialRef.current = terrainMaterial;

      const terrainMesh = new THREE.LineSegments(terrainWireGeometry, terrainMaterial);
      scene.add(terrainMesh);

      const sharedLineMaterial = new THREE.LineBasicMaterial({
        color: initialColor.clone(),
        transparent: true,
        opacity: initialOpacity,
      });
      lineMaterialRef.current = sharedLineMaterial;

      // Geometry 2: Wireframe icosahedron sphere
      const sphereBaseGeometry = new THREE.IcosahedronGeometry(16, isMobile ? 2 : 3);
      const sphereWireGeometry = new THREE.WireframeGeometry(sphereBaseGeometry);
      const sphereMesh = new THREE.LineSegments(sphereWireGeometry, sharedLineMaterial);
      sphereMesh.position.set(0, 2, -4);
      scene.add(sphereMesh);

      // Geometry 3: Sculptural wireframe torus knot
      const torusBaseGeometry = new THREE.TorusKnotGeometry(
        10,
        3,
        isMobile ? 64 : 110,
        isMobile ? 10 : 16
      );
      const torusWireGeometry = new THREE.WireframeGeometry(torusBaseGeometry);
      const torusMesh = new THREE.LineSegments(torusWireGeometry, sharedLineMaterial);
      torusMesh.position.set(0, 1.5, -4);
      scene.add(torusMesh);

      // Soft floating 3D clay spheres shown exclusively in Nailong 3D style
      const nailongGroup = new THREE.Group();
      const orbHemi = new THREE.HemisphereLight(0xfffef5, 0xffcc66, 1.15);
      const orbDir = new THREE.DirectionalLight(0xffffff, 0.9);
      orbDir.position.set(10, 20, 15);
      nailongGroup.add(orbHemi, orbDir);

      const orbGeo = new THREE.SphereGeometry(1, 20, 16);
      const orbMaterials = [
        new THREE.MeshStandardMaterial({ color: 0xffe066, roughness: 0.45, transparent: true, opacity: 0.45 }),
        new THREE.MeshStandardMaterial({ color: 0xfff1c1, roughness: 0.5, transparent: true, opacity: 0.42 }),
        new THREE.MeshStandardMaterial({ color: 0xffb38a, roughness: 0.5, transparent: true, opacity: 0.36 }),
      ];
      const orbCount = isMobile ? 7 : 12;
      const orbSeeds = [];
      for (let i = 0; i < orbCount; i++) {
        const mesh = new THREE.Mesh(orbGeo, orbMaterials[i % orbMaterials.length]);
        const radius = 1.1 + (i % 3) * 0.65;
        const baseX = ((i * 19) % 44) - 22;
        const baseY = 3 + ((i * 7) % 14);
        const baseZ = -6 - ((i * 11) % 24);
        mesh.scale.setScalar(radius);
        mesh.position.set(baseX, baseY, baseZ);
        nailongGroup.add(mesh);
        orbSeeds.push({ mesh, baseY, phase: i * 0.9, speed: 0.5 + (i % 4) * 0.18 });
      }
      nailongGroup.visible = styleRef.current === "nailong";
      scene.add(nailongGroup);
      nailongOrbsRef.current = nailongGroup;

      const syncVisibility = () => {
        terrainMesh.visible = modeRef.current === "terrain";
        sphereMesh.visible = modeRef.current === "sphere";
        torusMesh.visible = modeRef.current === "torus";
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

      const ripple = { active: false, startTime: 0 };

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
        ripple.startTime = getCurrentTime();
        terrainMaterial.uniforms.uRippleCenter.value.set(nx * 42, ny * 36);
        terrainMaterial.uniforms.uRippleActive.value = 1;
        terrainMaterial.uniforms.uRippleAge.value = 0;
      };

      if (!isMobile && !prefersReducedMotion) {
        document.addEventListener("mousemove", onDocumentMouseMove, { passive: true });
      }
      if (!prefersReducedMotion) {
        updateScrollProgress();
        window.addEventListener("scroll", updateScrollProgress, { passive: true });
        document.addEventListener("click", onDocumentClick, { passive: true });
      }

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
        const speedFactor = terrainMaterial.uniforms.uWaveSpeed.value / 0.45;

        if (!isMobile) {
          const targetX = mouseX * 0.5;
          camera.position.x += (targetX - camera.position.x) * 0.05;
        }

        if (modeRef.current === "sphere" || modeRef.current === "torus") {
          const activeMesh = modeRef.current === "sphere" ? sphereMesh : torusMesh;
          const targetY = 3 - scrollProgress * 4 + (isMobile ? 0 : -mouseY * 0.6);
          const targetZ = 34 - scrollProgress * 6;
          camera.position.y += (targetY - camera.position.y) * 0.06;
          camera.position.z += (targetZ - camera.position.z) * 0.06;

          activeMesh.rotation.y = time * 0.12 * speedFactor + scrollProgress * 1.1;
          activeMesh.rotation.x = time * 0.07 * speedFactor + scrollProgress * 0.45;
          const pulse = ripple.active
            ? 1 + Math.max(0, 1 - (time - ripple.startTime) / 1.4) * 0.06
            : 1;
          activeMesh.scale.setScalar(pulse);
          if (ripple.active && time - ripple.startTime > 1.5) {
            ripple.active = false;
          }
        } else {
          const targetY = 15 - scrollProgress * 4.5;
          const targetZ = 30 - scrollProgress * 7;
          camera.position.y += (targetY - camera.position.y) * 0.06;
          camera.position.z += (targetZ - camera.position.z) * 0.06;
          terrainMesh.rotation.y += (scrollProgress * 0.18 - terrainMesh.rotation.y) * 0.05;

          terrainMaterial.uniforms.uTime.value = time;
          if (ripple.active) {
            const age = time - ripple.startTime;
            terrainMaterial.uniforms.uRippleAge.value = age;
            if (age > 3.2) {
              ripple.active = false;
              terrainMaterial.uniforms.uRippleActive.value = 0;
            }
          }
        }

        if (nailongGroup.visible) {
          for (const item of orbSeeds) {
            item.mesh.position.y =
              item.baseY + Math.sin(time * item.speed + item.phase) * 1.15;
          }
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
        const requested = event.detail?.mode;
        const nextMode = VALID_MODES.has(requested) ? requested : "terrain";
        modeRef.current = nextMode;
        window.__bgMode = nextMode;
        syncVisibility();
        if (nextMode === "terrain") {
          camera.position.set(0, 15, 30);
        } else {
          camera.position.set(0, 3, 34);
        }
        renderOnce();
      };
      window.addEventListener("portfolio:bg-mode", onModeToggle);

      const onShaderConfig = (event) => {
        const cfg = event.detail || {};
        window.__shaderConfig = { ...(window.__shaderConfig || {}), ...cfg };
        if (typeof cfg.speed === "number") {
          terrainMaterial.uniforms.uWaveSpeed.value = cfg.speed;
        }
        if (typeof cfg.amplitude === "number") {
          terrainMaterial.uniforms.uWaveAmp.value = cfg.amplitude;
        }
        if (cfg.opacity === null) {
          customOpacityRef.current = null;
          const dark = document.documentElement.classList.contains("dark");
          const meta = getStyleMeta(styleRef.current);
          const baseOp = dark ? meta.wireOpacityDark : meta.wireOpacityLight;
          terrainMaterial.uniforms.uOpacity.value = baseOp;
          sharedLineMaterial.opacity = baseOp;
        } else if (typeof cfg.opacity === "number") {
          customOpacityRef.current = cfg.opacity;
          terrainMaterial.uniforms.uOpacity.value = cfg.opacity;
          sharedLineMaterial.opacity = cfg.opacity;
        }
        renderOnce();
      };
      window.addEventListener("portfolio:shader-config", onShaderConfig);

      const onStyleChange = (event) => {
        const nextStyle = event.detail?.style || getCurrentStyle();
        styleRef.current = nextStyle;
        const meta = getStyleMeta(nextStyle);
        const dark = document.documentElement.classList.contains("dark");
        const hex = dark ? meta.wireDark : meta.wireLight;
        const op =
          customOpacityRef.current !== null
            ? customOpacityRef.current
            : dark
            ? meta.wireOpacityDark
            : meta.wireOpacityLight;
        terrainMaterial.uniforms.uColor.value.setHex(hex);
        terrainMaterial.uniforms.uOpacity.value = op;
        sharedLineMaterial.color.setHex(hex);
        sharedLineMaterial.opacity = op;
        nailongGroup.visible = nextStyle === "nailong";
        renderOnce();
      };
      window.addEventListener("portfolio:style-change", onStyleChange);

      const onVisibilityChange = () => {
        if (document.hidden) {
          stopLoop();
        } else {
          startLoop();
        }
      };
      document.addEventListener("visibilitychange", onVisibilityChange);

      renderOnce();
      startLoop();

      cleanupScene = () => {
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
        window.removeEventListener("portfolio:shader-config", onShaderConfig);
        window.removeEventListener("portfolio:style-change", onStyleChange);
        document.removeEventListener("visibilitychange", onVisibilityChange);
        stopLoop();

        planeGeometry.dispose();
        terrainWireGeometry.dispose();
        sphereBaseGeometry.dispose();
        sphereWireGeometry.dispose();
        torusBaseGeometry.dispose();
        torusWireGeometry.dispose();
        orbGeo.dispose();
        orbMaterials.forEach((m) => m.dispose());
        terrainMaterial.dispose();
        sharedLineMaterial.dispose();
        terrainMaterialRef.current = null;
        lineMaterialRef.current = null;
        nailongOrbsRef.current = null;
        renderOnceRef.current = null;
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      };
    };

    let idleId = null;
    let timeoutId = null;
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(initScene, { timeout: 250 });
    } else {
      timeoutId = window.setTimeout(initScene, 60);
    }

    return () => {
      cancelled = true;
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      cleanupScene?.();
    };
  }, []);

  useEffect(() => {
    const isDark = resolvedTheme === "dark";
    const meta = getStyleMeta(styleRef.current || getCurrentStyle());
    const hex = isDark ? meta.wireDark : meta.wireLight;
    const opacity =
      customOpacityRef.current !== null
        ? customOpacityRef.current
        : isDark
        ? meta.wireOpacityDark
        : meta.wireOpacityLight;

    if (terrainMaterialRef.current) {
      terrainMaterialRef.current.uniforms.uColor.value.setHex(hex);
      terrainMaterialRef.current.uniforms.uOpacity.value = opacity;
    }
    if (lineMaterialRef.current) {
      lineMaterialRef.current.color.setHex(hex);
      lineMaterialRef.current.opacity = opacity;
    }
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
