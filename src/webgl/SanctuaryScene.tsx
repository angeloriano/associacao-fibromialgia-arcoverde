import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ROOM_CHAPTERS, type RoomId } from '../data/associationData';
import { createReflectiveWater } from './ReflectiveWater';
import { createSkyAtmosphere } from './SkyAtmosphere';

interface SanctuarySceneProps {
  activeRoom: RoomId;
  onLoadProgress: (percent: number) => void;
  onReady: () => void;
}

interface ButterflyRig {
  root: THREE.Object3D;
  wingL: THREE.Object3D | null;
  wingR: THREE.Object3D | null;
  wingLBaseY: number;
  wingRBaseY: number;
  basePos: THREE.Vector3;
  phase: number;
  speed: number;
}

export function SanctuaryScene({ activeRoom, onLoadProgress, onReady }: SanctuarySceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeRoomRef = useRef<RoomId>(activeRoom);
  const onProgressRef = useRef(onLoadProgress);
  const onReadyRef = useRef(onReady);

  useEffect(() => {
    activeRoomRef.current = activeRoom;
  }, [activeRoom]);

  useEffect(() => {
    onProgressRef.current = onLoadProgress;
    onReadyRef.current = onReady;
  }, [onLoadProgress, onReady]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobileViewport = width < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobileViewport ? 1.6 : 2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialChapter = ROOM_CHAPTERS[0];
    scene.fog = new THREE.FogExp2(initialChapter.palette.fogColor, 0.0175);

    // Procedural studio reflection environment for plaster, gold, and satin ribbon sheen
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.55;

    const camera = new THREE.PerspectiveCamera(initialChapter.camera.fov, width / height, 0.1, 140);
    camera.position.set(...initialChapter.camera.position);
    const currentLookAt = new THREE.Vector3(...initialChapter.camera.lookAt);
    camera.lookAt(currentLookAt);

    // Lighting — Unseen-inspired sunlit plaster warmth + soft lavender bounce
    const hemiLight = new THREE.HemisphereLight('#f8eefc', '#c7b4d9', 0.95);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight('#fff0dd', 2.25);
    sunLight.position.set(11, 16, -14);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 55;
    sunLight.shadow.camera.left = -18;
    sunLight.shadow.camera.right = 18;
    sunLight.shadow.camera.top = 18;
    sunLight.shadow.camera.bottom = -18;
    sunLight.shadow.bias = -0.0004;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight('#d7c2f5', 0.72);
    fillLight.position.set(-10, 8, 12);
    scene.add(fillLight);

    const ribbonGlowLight = new THREE.PointLight('#9e6bf5', 1.6, 8, 1.5);
    ribbonGlowLight.position.set(0, 2.5, 1.8);
    scene.add(ribbonGlowLight);

    // Sky & Luminous Particles
    const sky = createSkyAtmosphere();
    scene.add(sky.skyMesh);
    scene.add(sky.particles);

    // Real-time Reflective Water Basin
    const water = createReflectiveWater(width, height, dpr);
    scene.add(water.mesh);

    // Architectural crest medallion on front of the central island plinth
    const texLoader = new THREE.TextureLoader();
    const crestTexture = texLoader.load('./images/logo-clean.png');
    crestTexture.colorSpace = THREE.SRGBColorSpace;
    const medallionGeo = new THREE.CircleGeometry(0.42, 48);
    const medallionMat = new THREE.MeshStandardMaterial({
      map: crestTexture,
      transparent: true,
      roughness: 0.35,
      metalness: 0.05,
    });
    const medallionMesh = new THREE.Mesh(medallionGeo, medallionMat);
    medallionMesh.position.set(0, 0.45, 1.66);
    scene.add(medallionMesh);

    const medallionRingGeo = new THREE.RingGeometry(0.42, 0.455, 48);
    const medallionRingMat = new THREE.MeshStandardMaterial({
      color: '#d4b483',
      metalness: 0.85,
      roughness: 0.28,
    });
    const medallionRing = new THREE.Mesh(medallionRingGeo, medallionRingMat);
    medallionRing.position.set(0, 0.45, 1.662);
    scene.add(medallionRing);

    // Animated Blender scene references
    let ribbonObj: THREE.Object3D | null = null;
    let ribbonBaseY = 2.05;
    const butterflies: ButterflyRig[] = [];
    let sanctuaryGroup: THREE.Group | null = null;

    const loader = new GLTFLoader();
    loader.load(
      './models/santuario.glb',
      (gltf) => {
        sanctuaryGroup = gltf.scene;
        sanctuaryGroup.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;
          }
          if (child.name === 'Ribbon_Sculpture') {
            ribbonObj = child;
            ribbonBaseY = child.position.y;
          }
          if (
            child.name === 'Butterfly_Green' ||
            child.name === 'Butterfly_Violet_A' ||
            child.name === 'Butterfly_Violet_B'
          ) {
            let wingL: THREE.Object3D | null = null;
            let wingR: THREE.Object3D | null = null;
            child.traverse((sub) => {
              if (sub.name.includes('Wing_L')) wingL = sub;
              if (sub.name.includes('Wing_R')) wingR = sub;
            });
            butterflies.push({
              root: child,
              wingL,
              wingR,
              wingLBaseY: wingL ? (wingL as THREE.Object3D).rotation.y : 0,
              wingRBaseY: wingR ? (wingR as THREE.Object3D).rotation.y : 0,
              basePos: child.position.clone(),
              phase: butterflies.length * 2.1,
              speed: 5.5 + butterflies.length * 1.1,
            });
          }
        });

        scene.add(sanctuaryGroup);
        onProgressRef.current(100);
        // Let first frame render before lifting curtain
        requestAnimationFrame(() => {
          onReadyRef.current();
        });
      },
      (evt) => {
        if (evt.total > 0) {
          onProgressRef.current(Math.min(96, Math.round((evt.loaded / evt.total) * 100)));
        }
      },
      (err) => {
        console.error('Erro ao carregar santuario.glb:', err);
        onProgressRef.current(100);
        onReadyRef.current();
      }
    );

    // Pointer parallax & interactive water ripple raycast
    const pointerNdc = new THREE.Vector2(0, 0);
    const smoothPointer = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    const waterPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const rippleHit = new THREE.Vector3(0, 0, 2);
    let rippleStrength = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointerNdc, camera);
      const hit = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(waterPlane, hit)) {
        if (hit.length() < 26) {
          rippleHit.copy(hit);
          rippleStrength = Math.min(1.0, rippleStrength + 0.35);
        }
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      handlePointerMove(e);
      rippleStrength = 1.15;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    // Resize handling
    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(nextDpr);
      water.resize(w, h, nextDpr);
    };
    window.addEventListener('resize', handleResize);

    // Live color interpolation state
    const curZenith = new THREE.Color(initialChapter.palette.zenith);
    const curHorizon = new THREE.Color(initialChapter.palette.horizon);
    const curSunGlow = new THREE.Color(initialChapter.palette.sunGlow);
    const curWaterTint = new THREE.Color(initialChapter.palette.waterTint);
    const curFog = new THREE.Color(initialChapter.palette.fogColor);
    const deepWaterBase = new THREE.Color('#4d3969');

    const tgtZenith = new THREE.Color();
    const tgtHorizon = new THREE.Color();
    const tgtSunGlow = new THREE.Color();
    const tgtWaterTint = new THREE.Color();
    const tgtFog = new THREE.Color();

    const tgtPos = new THREE.Vector3();
    const tgtLook = new THREE.Vector3();

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      const chapter =
        ROOM_CHAPTERS.find((c) => c.id === activeRoomRef.current) || ROOM_CHAPTERS[0];

      // Smooth pointer damping + subtle mobile breathing motion
      smoothPointer.x += (pointerNdc.x - smoothPointer.x) * (1 - Math.exp(-4.5 * dt));
      smoothPointer.y += (pointerNdc.y - smoothPointer.y) * (1 - Math.exp(-4.5 * dt));

      const aspect = camera.aspect || 1;
      const isPortrait = aspect < 0.95;
      // Widen vertical FOV & pull camera slightly back on narrow portrait phones
      // so the hero arches, ribbon, butterflies, and staircase fit harmoniously
      const portraitExtraFov = isPortrait ? Math.min(20, (1.0 - aspect) * 30) : 0;
      const portraitPullbackZ = isPortrait ? Math.min(2.4, (1.0 - aspect) * 3.6) : 0;
      const targetFov = chapter.camera.fov + portraitExtraFov;

      const camFactor = 1 - Math.exp(-2.8 * dt);
      const idleSwayX = Math.sin(elapsed * 0.35) * (isPortrait ? 0.22 : 0.08);
      tgtPos.set(
        chapter.camera.position[0] + smoothPointer.x * 0.55 + idleSwayX,
        chapter.camera.position[1] + smoothPointer.y * 0.25 + Math.sin(elapsed * 0.45) * 0.04,
        chapter.camera.position[2] + portraitPullbackZ
      );
      tgtLook.set(
        chapter.camera.lookAt[0] + smoothPointer.x * 0.25,
        chapter.camera.lookAt[1] + smoothPointer.y * 0.14 + (isPortrait ? 0.15 : 0),
        chapter.camera.lookAt[2]
      );

      camera.position.lerp(tgtPos, camFactor);
      currentLookAt.lerp(tgtLook, camFactor);
      camera.lookAt(currentLookAt);

      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov += (targetFov - camera.fov) * camFactor;
        camera.updateProjectionMatrix();
      }

      // Sky & water palette interpolation
      const colFactor = 1 - Math.exp(-2.4 * dt);
      tgtZenith.set(chapter.palette.zenith);
      tgtHorizon.set(chapter.palette.horizon);
      tgtSunGlow.set(chapter.palette.sunGlow);
      tgtWaterTint.set(chapter.palette.waterTint);
      tgtFog.set(chapter.palette.fogColor);

      curZenith.lerp(tgtZenith, colFactor);
      curHorizon.lerp(tgtHorizon, colFactor);
      curSunGlow.lerp(tgtSunGlow, colFactor);
      curWaterTint.lerp(tgtWaterTint, colFactor);
      curFog.lerp(tgtFog, colFactor);

      sky.setColors(curZenith, curHorizon, curSunGlow);
      sky.update(elapsed);
      water.setPalette(curWaterTint, deepWaterBase);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(curFog);
      }

      // Decay ripple energy cleanly
      rippleStrength *= Math.exp(-1.65 * dt);
      water.update(elapsed, rippleHit, rippleStrength);

      // Animate central Fibromyalgia Ribbon sculpture
      if (ribbonObj) {
        ribbonObj.position.y = ribbonBaseY + Math.sin(elapsed * 1.1) * 0.08;
        ribbonObj.rotation.y = Math.sin(elapsed * 0.42) * 0.28;
      }

      // Animate the 3 sculptural butterflies
      for (const b of butterflies) {
        b.root.position.y = b.basePos.y + Math.sin(elapsed * 1.6 + b.phase) * 0.11;
        b.root.position.x = b.basePos.x + Math.cos(elapsed * 0.8 + b.phase) * 0.07;
        const flap = Math.sin(elapsed * b.speed + b.phase) * 0.34;
        if (b.wingL) b.wingL.rotation.y = b.wingLBaseY + flap;
        if (b.wingR) b.wingR.rotation.y = b.wingRBaseY - flap;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);

      water.dispose();
      sky.dispose();
      medallionGeo.dispose();
      medallionMat.dispose();
      medallionRingGeo.dispose();
      medallionRingMat.dispose();
      crestTexture.dispose();
      envTex.dispose();
      pmrem.dispose();

      if (sanctuaryGroup) {
        sanctuaryGroup.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            const m = obj as THREE.Mesh;
            m.geometry.dispose();
            if (Array.isArray(m.material)) {
              m.material.forEach((mat) => mat.dispose());
            } else {
              m.material.dispose();
            }
          }
        });
      }

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="sanctuary-canvas-host"
      aria-hidden="true"
    />
  );
}
