import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import * as THREE from "three";
import { DEFAULT_STYLE_ID, getCurrentStyle, getStyleMeta } from "@/lib/stylesConfig";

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
  const cinematicBodyMatRef = useRef(null);
  const cinematicLedMatRef = useRef(null);
  const renderOnceRef = useRef(null);
  const userPausedRef = useRef(false);
  const modeRef = useRef("terrain");
  const styleRef = useRef(DEFAULT_STYLE_ID);
  const customModeOverrideRef = useRef(false);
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

      // 1. Minimalism & Shader Studio base wireframe geometries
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

      const sphereBaseGeometry = new THREE.IcosahedronGeometry(16, isMobile ? 2 : 3);
      const sphereWireGeometry = new THREE.WireframeGeometry(sphereBaseGeometry);
      const sphereMesh = new THREE.LineSegments(sphereWireGeometry, sharedLineMaterial);
      sphereMesh.position.set(0, 2, -4);
      scene.add(sphereMesh);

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

      // 2. Neobrutalism: bold tumbling low-poly wireframe cubes & octahedrons
      const brutalistGroup = new THREE.Group();
      const brutalCubeGeo = new THREE.BoxGeometry(1, 1, 1);
      const brutalCubeEdges = new THREE.EdgesGeometry(brutalCubeGeo);
      const brutalOctGeo = new THREE.OctahedronGeometry(1, 0);
      const brutalOctEdges = new THREE.EdgesGeometry(brutalOctGeo);

      const brutalSpecs = isMobile
        ? [
            { edges: brutalCubeEdges, pos: [-9, 7, -8], sc: 4.5, rx: 0.28, ry: 0.35 },
            { edges: brutalOctEdges, pos: [10, 4, -10], sc: 3.8, rx: -0.24, ry: 0.3 },
            { edges: brutalCubeEdges, pos: [7, -4, -7], sc: 3.2, rx: 0.2, ry: -0.28 },
          ]
        : [
            { edges: brutalCubeEdges, pos: [-18, 9, -10], sc: 5.5, rx: 0.25, ry: 0.32 },
            { edges: brutalOctEdges, pos: [19, 8, -11], sc: 4.8, rx: -0.22, ry: 0.3 },
            { edges: brutalCubeEdges, pos: [14, -3, -8], sc: 4.2, rx: 0.18, ry: -0.26 },
            { edges: brutalOctEdges, pos: [-15, -3, -12], sc: 4.4, rx: -0.2, ry: -0.24 },
            { edges: brutalCubeEdges, pos: [0, 13, -16], sc: 5.2, rx: 0.15, ry: 0.22 },
          ];
      const brutalItems = brutalSpecs.map((spec, idx) => {
        const mesh = new THREE.LineSegments(spec.edges, sharedLineMaterial);
        mesh.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
        mesh.scale.setScalar(spec.sc);
        mesh.rotation.set(idx * 0.7, idx * 0.5, 0.2);
        brutalistGroup.add(mesh);
        return { mesh, baseY: spec.pos[1], phase: idx * 1.1, rx: spec.rx, ry: spec.ry };
      });
      scene.add(brutalistGroup);

      // 3. Cinematic 3D (Ori Koji inspired): scroll-driven sculptural hardware prism + glowing cyan LEDs
      const cinematicGroup = new THREE.Group();
      const cinKeyLight = new THREE.DirectionalLight(0xffffff, 2.4);
      cinKeyLight.position.set(14, 20, 24);
      const cinRimLight = new THREE.DirectionalLight(0x38c7f4, 2.2);
      cinRimLight.position.set(-18, 8, -8);
      const cinUnderLight = new THREE.DirectionalLight(0x38c7f4, 1.1);
      cinUnderLight.position.set(0, -14, 12);
      const cinAmbient = new THREE.HemisphereLight(0xe0f2fe, 0x18181b, 0.9);
      cinematicGroup.add(cinKeyLight, cinRimLight, cinUnderLight, cinAmbient);

      const cinRig = new THREE.Group();
      const cinBodyGeo = new THREE.CapsuleGeometry(1.9, 12.5, isMobile ? 10 : 18, isMobile ? 18 : 32);
      const cinBodyMat = new THREE.MeshStandardMaterial({
        color: initialDark ? 0x2b3342 : 0xd5dfe9,
        roughness: 0.22,
        metalness: 0.72,
        transparent: true,
        opacity: 0.9,
      });
      cinematicBodyMatRef.current = cinBodyMat;
      const cinBodyMesh = new THREE.Mesh(cinBodyGeo, cinBodyMat);
      cinRig.add(cinBodyMesh);

      const cinLedGeo = new THREE.BoxGeometry(0.48, 0.85, 0.22);
      const cinLedMat = new THREE.MeshStandardMaterial({
        color: initialDark ? 0x38c7f4 : 0x0369a1,
        emissive: new THREE.Color(initialDark ? 0x38c7f4 : 0x0369a1),
        emissiveIntensity: initialDark ? 2.2 : 0.95,
        roughness: 0.15,
      });
      cinematicLedMatRef.current = cinLedMat;
      const ledOffsets = [-2.5, -0.85, 0.85, 2.5];
      ledOffsets.forEach((ly) => {
        const led = new THREE.Mesh(cinLedGeo, cinLedMat);
        led.position.set(0, ly, 1.9);
        cinRig.add(led);
      });

      const cinHaloGeo = new THREE.TorusGeometry(10.5, 0.05, 8, isMobile ? 56 : 96);
      const cinHaloWire = new THREE.WireframeGeometry(cinHaloGeo);
      const cinHaloMesh = new THREE.LineSegments(cinHaloWire, sharedLineMaterial);
      cinHaloMesh.rotation.set(0.7, 0.35, 0.15);
      cinRig.add(cinHaloMesh);

      cinRig.scale.setScalar(isMobile ? 0.78 : 1.05);
      cinRig.position.set(0, 3, -7);
      cinRig.rotation.z = Math.PI * 0.5;
      cinematicGroup.add(cinRig);
      scene.add(cinematicGroup);

      // 4. Kinetic Studio (CalumCC inspired): lightweight editorial wireframe planes & motion arcs
      const kineticGroup = new THREE.Group();
      const kinFrameGeo = new THREE.BoxGeometry(10, 6.2, 0.2);
      const kinFrameEdges = new THREE.EdgesGeometry(kinFrameGeo);
      const kinArcGeo = new THREE.TorusGeometry(14, 0.05, 6, isMobile ? 48 : 80);
      const kinArcWire = new THREE.WireframeGeometry(kinArcGeo);

      const kinArcMesh = new THREE.LineSegments(kinArcWire, sharedLineMaterial);
      kinArcMesh.position.set(0, 3, -12);
      kinArcMesh.rotation.set(0.45, -0.3, 0.15);
      kineticGroup.add(kinArcMesh);

      const kinFrameSpecs = isMobile
        ? [
            { pos: [-7, 7, -12], rot: [0.15, 0.25, -0.06] },
            { pos: [8, -2, -14], rot: [-0.12, -0.22, 0.08] },
          ]
        : [
            { pos: [-16, 8, -12], rot: [0.16, 0.28, -0.06] },
            { pos: [17, 5, -14], rot: [-0.14, -0.26, 0.08] },
            { pos: [12, -4, -10], rot: [0.12, -0.2, -0.05] },
          ];
      const kineticItems = kinFrameSpecs.map((spec, idx) => {
        const mesh = new THREE.LineSegments(kinFrameEdges, sharedLineMaterial);
        mesh.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
        mesh.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
        kineticGroup.add(mesh);
        return { mesh, baseY: spec.pos[1], phase: idx * 1.1 };
      });
      scene.add(kineticGroup);

      // 5. Editorial: calm rotating sculptural architectural rings
      const editorialGroup = new THREE.Group();
      const ringGeo1 = new THREE.TorusGeometry(13, 0.08, 8, 96);
      const ringGeo2 = new THREE.TorusGeometry(17.5, 0.06, 8, 96);
      const ringGeo3 = new THREE.TorusGeometry(9, 0.07, 8, 80);
      const ringWire1 = new THREE.WireframeGeometry(ringGeo1);
      const ringWire2 = new THREE.WireframeGeometry(ringGeo2);
      const ringWire3 = new THREE.WireframeGeometry(ringGeo3);
      const ringMesh1 = new THREE.LineSegments(ringWire1, sharedLineMaterial);
      const ringMesh2 = new THREE.LineSegments(ringWire2, sharedLineMaterial);
      const ringMesh3 = new THREE.LineSegments(ringWire3, sharedLineMaterial);
      ringMesh1.rotation.set(0.55, 0.25, 0.1);
      ringMesh2.rotation.set(-0.45, 0.65, 0.35);
      ringMesh3.rotation.set(1.1, -0.3, 0.2);
      editorialGroup.position.set(0, 3, -6);
      editorialGroup.add(ringMesh1, ringMesh2, ringMesh3);
      scene.add(editorialGroup);

      // 6. Nailong 3D: playful 3D clay-toy sky world (clouds + clay donuts/capsules/spheres)
      const nailongGroup = new THREE.Group();
      const orbHemi = new THREE.HemisphereLight(0xffffff, 0xffd27a, 1.35);
      const orbDir = new THREE.DirectionalLight(0xffffff, 1.15);
      orbDir.position.set(14, 22, 18);
      const orbRim = new THREE.DirectionalLight(0xffdf80, 0.65);
      orbRim.position.set(-16, 8, -12);
      nailongGroup.add(orbHemi, orbDir, orbRim);

      const orbGeo = new THREE.SphereGeometry(1, 24, 18);
      const donutGeo = new THREE.TorusGeometry(1.35, 0.46, 18, 36);
      const capsuleGeo = new THREE.CapsuleGeometry(0.55, 1.1, 12, 18);

      const clayYellow = new THREE.MeshStandardMaterial({ color: 0xffe047, roughness: 0.36, metalness: 0.02, transparent: true, opacity: 0.82 });
      const clayCream = new THREE.MeshStandardMaterial({ color: 0xfff6d6, roughness: 0.42, metalness: 0.0, transparent: true, opacity: 0.85 });
      const clayPeach = new THREE.MeshStandardMaterial({ color: 0xffa987, roughness: 0.4, metalness: 0.02, transparent: true, opacity: 0.78 });
      const cloudMat = new THREE.MeshStandardMaterial({ color: 0xfffdf5, roughness: 0.65, metalness: 0.0, transparent: true, opacity: 0.72 });
      const orbMaterials = [clayYellow, clayCream, clayPeach, cloudMat];

      const orbSeeds = [];
      const cloudPositions = isMobile
        ? [[-14, 15, -16], [14, 13, -18]]
        : [[-24, 15, -18], [22, 14, -20], [-8, 18, -26], [12, 6, -24]];
      cloudPositions.forEach(([cx, cy, cz], idx) => {
        const cloud = new THREE.Group();
        const puffs = [
          [0, 0, 0, 2.2],
          [-2.0, -0.35, 0.2, 1.55],
          [2.1, -0.3, 0.1, 1.65],
          [0.7, 0.8, -0.2, 1.45],
        ];
        puffs.forEach(([px, py, pz, sc]) => {
          const m = new THREE.Mesh(orbGeo, cloudMat);
          m.position.set(px, py, pz);
          m.scale.setScalar(sc);
          cloud.add(m);
        });
        cloud.position.set(cx, cy, cz);
        nailongGroup.add(cloud);
        orbSeeds.push({ mesh: cloud, baseY: cy, phase: idx * 1.4, speed: 0.42, spin: 0 });
      });

      const toySpecs = isMobile
        ? [
            { geo: donutGeo, mat: clayYellow, pos: [-10, 4, -8], sc: 1.05, spin: 0.45 },
            { geo: donutGeo, mat: clayPeach, pos: [11, 8, -11], sc: 0.95, spin: -0.4 },
            { geo: orbGeo, mat: clayYellow, pos: [9, -2, -6], sc: 1.4, spin: 0.2 },
            { geo: capsuleGeo, mat: clayCream, pos: [-9, 10, -12], sc: 1.1, spin: 0.35 },
          ]
        : [
            { geo: donutGeo, mat: clayYellow, pos: [-19, 8, -10], sc: 1.35, spin: 0.42 },
            { geo: donutGeo, mat: clayPeach, pos: [20, 10, -12], sc: 1.25, spin: -0.38 },
            { geo: donutGeo, mat: clayCream, pos: [16, -2, -8], sc: 1.0, spin: 0.5 },
            { geo: capsuleGeo, mat: clayYellow, pos: [-16, -1, -9], sc: 1.25, spin: 0.36 },
            { geo: capsuleGeo, mat: clayPeach, pos: [-5, 13, -16], sc: 1.15, spin: -0.32 },
            { geo: orbGeo, mat: clayYellow, pos: [10, 12, -14], sc: 1.65, spin: 0.15 },
            { geo: orbGeo, mat: clayCream, pos: [-22, 1, -15], sc: 1.85, spin: 0.12 },
            { geo: orbGeo, mat: clayPeach, pos: [23, 3, -15], sc: 1.5, spin: -0.18 },
          ];
      toySpecs.forEach((spec, idx) => {
        const mesh = new THREE.Mesh(spec.geo, spec.mat);
        mesh.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
        mesh.scale.setScalar(spec.sc);
        mesh.rotation.set(idx * 0.6, idx * 0.8, idx * 0.4);
        nailongGroup.add(mesh);
        orbSeeds.push({ mesh, baseY: spec.pos[1], phase: idx * 0.95, speed: 0.65 + (idx % 3) * 0.18, spin: spec.spin });
      });
      scene.add(nailongGroup);

      const syncVisibility = () => {
        const st = styleRef.current;
        const override = customModeOverrideRef.current;

        const useBrutalist = !override && st === "neobrutalism";
        const useCinematic = !override && st === "cinematic";
        const useKinetic = !override && st === "kinetic";
        const useEditorial = !override && st === "editorial";
        const useNailong = !override && st === "nailong";
        const useCustomWorld = useBrutalist || useCinematic || useKinetic || useEditorial || useNailong;

        brutalistGroup.visible = useBrutalist;
        cinematicGroup.visible = useCinematic;
        kineticGroup.visible = useKinetic;
        editorialGroup.visible = useEditorial;
        nailongGroup.visible = st === "nailong";

        terrainMesh.visible = !useCustomWorld && modeRef.current === "terrain";
        sphereMesh.visible = !useCustomWorld && modeRef.current === "sphere";
        torusMesh.visible = !useCustomWorld && modeRef.current === "torus";
      };
      syncVisibility();

      const renderOnce = () => {
        if (nailongGroup.visible && !terrainMesh.visible && !sphereMesh.visible && !torusMesh.visible) {
          camera.lookAt(0, 6, -12);
        } else if (editorialGroup.visible || kineticGroup.visible) {
          camera.lookAt(0, 2.5, -8);
        } else if (brutalistGroup.visible || cinematicGroup.visible) {
          camera.lookAt(0, 3, -8);
        } else {
          camera.lookAt(scene.position);
        }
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

        if (brutalistGroup.visible) {
          const targetY = 5 - scrollProgress * 4 + (isMobile ? 0 : -mouseY * 0.5);
          const targetZ = 29 - scrollProgress * 4;
          camera.position.y += (targetY - camera.position.y) * 0.06;
          camera.position.z += (targetZ - camera.position.z) * 0.06;
          for (const item of brutalItems) {
            item.mesh.rotation.x += 0.005 * item.rx * speedFactor;
            item.mesh.rotation.y += 0.006 * item.ry * speedFactor;
            item.mesh.position.y = item.baseY + Math.sin(time * 0.6 + item.phase) * 0.9;
          }
        } else if (cinematicGroup.visible) {
          // Exact 3-beat Ori Koji scroll-driven choreography synced to Hero & full page
          const heroBeat = Math.min(1, scrollProgress * 3.1);
          const targetY = 3.2 - scrollProgress * 2.2 + (isMobile ? 0 : -mouseY * 0.45);
          const targetZ = 22.5 - Math.sin(heroBeat * Math.PI) * 3.8 + scrollProgress * 3;
          camera.position.y += (targetY - camera.position.y) * 0.06;
          camera.position.z += (targetZ - camera.position.z) * 0.06;

          // Beat 1: horizontal center -> Beat 2: upright on left -> Beat 3: dramatic diagonal -> orbital glide
          const targetPosX = isMobile ? 0 : -Math.sin(heroBeat * Math.PI) * 6.8;
          const targetRotZ =
            heroBeat < 0.55
              ? Math.PI * 0.5 * (1 - heroBeat / 0.55)
              : -0.58 * Math.min(1, (heroBeat - 0.55) / 0.45);
          const targetRotY = scrollProgress * Math.PI * 1.65 + Math.sin(time * 0.38 * speedFactor) * 0.22;
          const targetRotX = 0.08 + Math.sin(heroBeat * Math.PI * 1.5) * 0.22;

          cinRig.position.x += (targetPosX - cinRig.position.x) * 0.07;
          cinRig.rotation.z += (targetRotZ - cinRig.rotation.z) * 0.08;
          cinRig.rotation.y += (targetRotY - cinRig.rotation.y) * 0.07;
          cinRig.rotation.x += (targetRotX - cinRig.rotation.x) * 0.07;
          cinRig.position.y = 3 + Math.sin(time * 0.6 * speedFactor) * 0.42;
          cinHaloMesh.rotation.z = time * 0.08 * speedFactor + scrollProgress * 1.4;
        } else if (kineticGroup.visible) {
          const targetY = 4 - scrollProgress * 4 + (isMobile ? 0 : -mouseY * 0.4);
          const targetZ = 31 - scrollProgress * 3;
          camera.position.y += (targetY - camera.position.y) * 0.06;
          camera.position.z += (targetZ - camera.position.z) * 0.06;
          kinArcMesh.rotation.z = time * 0.04 * speedFactor + scrollProgress * 0.7;
          for (const item of kineticItems) {
            item.mesh.position.y =
              item.baseY + Math.sin(time * 0.45 * speedFactor + item.phase) * 0.8 + scrollProgress * 3.5;
          }
        } else if (editorialGroup.visible) {
          const targetY = 4 - scrollProgress * 3 + (isMobile ? 0 : -mouseY * 0.4);
          const targetZ = 32 - scrollProgress * 4;
          camera.position.y += (targetY - camera.position.y) * 0.06;
          camera.position.z += (targetZ - camera.position.z) * 0.06;
          ringMesh1.rotation.z = time * 0.05 * speedFactor + scrollProgress * 0.6;
          ringMesh2.rotation.y = time * 0.04 * speedFactor - scrollProgress * 0.5;
          ringMesh3.rotation.x = 1.1 + time * 0.06 * speedFactor;
        } else if (nailongGroup.visible && !terrainMesh.visible && !sphereMesh.visible && !torusMesh.visible) {
          const targetY = 7 - scrollProgress * 4 + (isMobile ? 0 : -mouseY * 0.6);
          const targetZ = 28 - scrollProgress * 4;
          camera.position.y += (targetY - camera.position.y) * 0.06;
          camera.position.z += (targetZ - camera.position.z) * 0.06;
        } else if (modeRef.current === "sphere" || modeRef.current === "torus") {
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
          const bounceBoost = ripple.active
            ? Math.max(0, 1 - (time - ripple.startTime) / 1.2) * 1.4
            : 0;
          for (const item of orbSeeds) {
            item.mesh.position.y =
              item.baseY + Math.sin(time * item.speed + item.phase) * 1.25 + bounceBoost;
            if (item.spin) {
              item.mesh.rotation.x += 0.004 * item.spin * speedFactor;
              item.mesh.rotation.y += 0.006 * item.spin * speedFactor;
            }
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
        customModeOverrideRef.current = true;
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
        customModeOverrideRef.current = false;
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
        syncVisibility();
        if (nextStyle === "minimalism") {
          camera.position.set(0, modeRef.current === "terrain" ? 15 : 3, 30);
        } else if (nextStyle === "cinematic") {
          camera.position.set(0, 3.5, 24);
        } else {
          camera.position.set(0, 5, 30);
        }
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
        brutalCubeGeo.dispose();
        brutalCubeEdges.dispose();
        brutalOctGeo.dispose();
        brutalOctEdges.dispose();
        cinBodyGeo.dispose();
        cinBodyMat.dispose();
        cinLedGeo.dispose();
        cinLedMat.dispose();
        cinHaloGeo.dispose();
        cinHaloWire.dispose();
        kinFrameGeo.dispose();
        kinFrameEdges.dispose();
        kinArcGeo.dispose();
        kinArcWire.dispose();
        ringGeo1.dispose();
        ringGeo2.dispose();
        ringGeo3.dispose();
        ringWire1.dispose();
        ringWire2.dispose();
        ringWire3.dispose();
        orbGeo.dispose();
        donutGeo.dispose();
        capsuleGeo.dispose();
        orbMaterials.forEach((m) => m.dispose());
        terrainMaterial.dispose();
        sharedLineMaterial.dispose();
        terrainMaterialRef.current = null;
        lineMaterialRef.current = null;
        cinematicBodyMatRef.current = null;
        cinematicLedMatRef.current = null;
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
    if (cinematicBodyMatRef.current) {
      cinematicBodyMatRef.current.color.setHex(isDark ? 0x2b3342 : 0xd5dfe9);
    }
    if (cinematicLedMatRef.current) {
      const ledHex = isDark ? 0x38c7f4 : 0x0369a1;
      cinematicLedMatRef.current.color.setHex(ledHex);
      cinematicLedMatRef.current.emissive.setHex(ledHex);
      cinematicLedMatRef.current.emissiveIntensity = isDark ? 2.2 : 0.95;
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
