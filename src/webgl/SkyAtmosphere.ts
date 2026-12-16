import * as THREE from 'three';

export interface SkyAtmosphereHandle {
  skyMesh: THREE.Mesh;
  particles: THREE.Points;
  update: (time: number) => void;
  setColors: (zenith: THREE.Color, horizon: THREE.Color, sunGlow: THREE.Color) => void;
  dispose: () => void;
}

export function createSkyAtmosphere(): SkyAtmosphereHandle {
  // 1. Atmospheric gradient sky dome + soft Arcoverde sun disk
  const skyGeo = new THREE.SphereGeometry(75, 48, 32);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uZenith: { value: new THREE.Color('#cfc0e6') },
      uHorizon: { value: new THREE.Color('#f7e4df') },
      uSunGlow: { value: new THREE.Color('#ffdcb8') },
      uSunDir: { value: new THREE.Vector3(0.08, 0.16, -0.98).normalize() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uSunGlow;
      uniform vec3 uSunDir;
      varying vec3 vWorldDir;

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y * 1.35 + 0.08, 0.0, 1.0);
        vec3 sky = mix(uHorizon, uZenith, pow(h, 0.65));

        // Soft glowing sun halo behind the sanctuary triple-arch pavilion
        float sunDot = max(dot(dir, uSunDir), 0.0);
        float halo = pow(sunDot, 12.0) * 0.45 + pow(sunDot, 160.0) * 0.65;
        sky += uSunGlow * halo;

        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  });

  const skyMesh = new THREE.Mesh(skyGeo, skyMat);

  // 2. Luminous floating sunbeam dust / petal motes
  const count = 160;
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 1] = 0.4 + Math.random() * 6.2;
    positions[i * 3 + 2] = -12 + Math.random() * 24;

    seeds[i * 3] = Math.random() * Math.PI * 2;
    seeds[i * 3 + 1] = 0.4 + Math.random() * 1.1;
    seeds[i * 3 + 2] = 0.6 + Math.random() * 1.4;
  }

  const ptGeo = new THREE.BufferGeometry();
  ptGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  ptGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));

  const ptMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color('#fff4e6') },
      uColorB: { value: new THREE.Color('#c7a4ff') },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aSeed;
      uniform float uTime;
      varying float vAlpha;
      varying float vMix;

      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.35 * aSeed.y + aSeed.x) * 0.45;
        p.y += sin(uTime * 0.48 * aSeed.z + aSeed.x * 1.7) * 0.35;
        p.z += cos(uTime * 0.30 * aSeed.y + aSeed.x * 0.9) * 0.45;

        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp((34.0 / -mv.z) * aSeed.z, 2.0, 11.0);
        vAlpha = 0.32 + 0.35 * sin(uTime * 0.9 + aSeed.x);
        vMix = fract(aSeed.x * 1.37);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying float vAlpha;
      varying float vMix;

      void main() {
        vec2 c = gl_PointCoord - vec2(0.5);
        float r = length(c);
        if (r > 0.5) discard;
        float soft = smoothstep(0.5, 0.05, r);
        vec3 col = mix(uColorA, uColorB, vMix * 0.55);
        gl_FragColor = vec4(col, soft * vAlpha);
      }
    `,
  });

  const particles = new THREE.Points(ptGeo, ptMat);

  return {
    skyMesh,
    particles,
    update(time: number) {
      ptMat.uniforms.uTime.value = time;
    },
    setColors(zenith: THREE.Color, horizon: THREE.Color, sunGlow: THREE.Color) {
      (skyMat.uniforms.uZenith.value as THREE.Color).copy(zenith);
      (skyMat.uniforms.uHorizon.value as THREE.Color).copy(horizon);
      (skyMat.uniforms.uSunGlow.value as THREE.Color).copy(sunGlow);
    },
    dispose() {
      skyGeo.dispose();
      skyMat.dispose();
      ptGeo.dispose();
      ptMat.dispose();
    },
  };
}
