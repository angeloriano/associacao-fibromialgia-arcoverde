import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';

export interface ReflectiveWaterHandle {
  mesh: Reflector;
  update: (time: number, pointerWorld: THREE.Vector3 | null, ripplePulse: number) => void;
  setPalette: (waterTint: THREE.Color, deepColor: THREE.Color) => void;
  resize: (width: number, height: number, dpr: number) => void;
  dispose: () => void;
}

const WaterRippleShader = {
  name: 'SanctuaryWaterShader',
  uniforms: {
    color: { value: new THREE.Color(0xb8a5cf) },
    tDiffuse: { value: null },
    textureMatrix: { value: new THREE.Matrix4() },
    uTime: { value: 0 },
    uDeepColor: { value: new THREE.Color(0x523f6b) },
    uWaterTint: { value: new THREE.Color(0xcab9df) },
    uSunColor: { value: new THREE.Color(0xffe4c4) },
    uRippleCenter: { value: new THREE.Vector2(0, 0) },
    uRippleStrength: { value: 0 },
  },
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying vec3 vWorldPos;

    #include <common>
    #include <logdepthbuf_pars_vertex>

    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vec4 worldPosition = modelMatrix * vec4(position, 1.0);
      vWorldPos = worldPosition.xyz;
      gl_Position = projectionMatrix * viewMatrix * worldPosition;

      #include <logdepthbuf_vertex>
    }
  `,
  fragmentShader: /* glsl */ `
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec3 uDeepColor;
    uniform vec3 uWaterTint;
    uniform vec3 uSunColor;
    uniform vec2 uRippleCenter;
    uniform float uRippleStrength;

    varying vec4 vUv;
    varying vec3 vWorldPos;

    #include <logdepthbuf_pars_fragment>

    // Multi-layered gentle water surface derivative for natural Unseen-style ripples
    vec2 waveGradient(vec2 p, float t) {
      float gx = 0.0;
      float gz = 0.0;

      // Primary slow swell
      float p1 = p.x * 0.55 + p.y * 0.42 + t * 0.65;
      gx += cos(p1) * 0.55 * 0.018;
      gz += cos(p1) * 0.42 * 0.018;

      // Cross ripple
      float p2 = p.x * -0.82 + p.y * 0.68 - t * 0.92;
      gx += cos(p2) * -0.82 * 0.011;
      gz += cos(p2) * 0.68 * 0.011;

      // Fine shimmer
      float p3 = p.x * 1.9 + p.y * 1.4 + t * 1.45;
      gx += cos(p3) * 1.9 * 0.0045;
      gz += cos(p3) * 1.4 * 0.0045;

      // Interactive pointer radial ripple
      vec2 toPtr = p - uRippleCenter;
      float dist = length(toPtr);
      if (dist > 0.01 && dist < 8.0 && uRippleStrength > 0.001) {
        float fade = exp(-dist * 0.48) * uRippleStrength;
        float phase = dist * 4.2 - t * 5.2;
        float amp = cos(phase) * fade * 0.032;
        vec2 dir = toPtr / dist;
        gx += dir.x * amp;
        gz += dir.y * amp;
      }

      return vec2(gx, gz);
    }

    void main() {
      #include <logdepthbuf_fragment>

      vec2 grad = waveGradient(vWorldPos.xz, uTime);
      vec3 normal = normalize(vec3(-grad.x, 1.0, -grad.y));

      // Distort planar reflection coordinates proportionally to surface wave normal
      vec4 projUv = vUv;
      projUv.x += grad.x * projUv.w * 2.35;
      projUv.y += grad.y * projUv.w * 1.85;

      vec4 refl = texture2DProj(tDiffuse, projUv);

      // Fresnel term between camera view and disturbed water normal
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      float ndotv = clamp(dot(normal, viewDir), 0.0, 1.0);
      float fresnel = pow(1.0 - ndotv, 2.6);
      float reflWeight = mix(0.46, 0.92, fresnel);

      // Blend deep mauve-lavender pool base with real-time planar reflection
      vec3 baseWater = mix(uDeepColor, uWaterTint, 0.42);
      vec3 col = mix(baseWater, refl.rgb * mix(vec3(1.0), color, 0.22), reflWeight);

      // Soft sunlit specular shimmer toward the sanctuary apse
      vec3 sunDir = normalize(vec3(0.25, 0.35, -1.0));
      vec3 halfVec = normalize(sunDir + viewDir);
      float spec = pow(max(dot(normal, halfVec), 0.0), 96.0);
      col += uSunColor * spec * 0.38;

      // Gentle radial distance fade into horizon haze so basin meets sky seamlessly
      float distFromCenter = length(vWorldPos.xz);
      float horizonFade = smoothstep(18.0, 44.0, distFromCenter);
      col = mix(col, uWaterTint, horizonFade * 0.72);

      gl_FragColor = vec4(col, 1.0);

      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `,
};

export function createReflectiveWater(width: number, height: number, dpr: number): ReflectiveWaterHandle {
  const geometry = new THREE.PlaneGeometry(96, 96);
  const texScale = Math.min(dpr, 1.5) * 0.75;

  const mesh = new Reflector(geometry, {
    clipBias: 0.003,
    textureWidth: Math.max(512, Math.floor(width * texScale)),
    textureHeight: Math.max(512, Math.floor(height * texScale)),
    color: 0xcab9df,
    shader: WaterRippleShader,
    multisample: 2,
  });

  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.0;

  const mat = mesh.material as THREE.ShaderMaterial;

  return {
    mesh,
    update(time: number, pointerWorld: THREE.Vector3 | null, ripplePulse: number) {
      mat.uniforms.uTime.value = time;
      if (pointerWorld) {
        mat.uniforms.uRippleCenter.value.set(pointerWorld.x, pointerWorld.z);
      }
      mat.uniforms.uRippleStrength.value = ripplePulse;
    },
    setPalette(waterTint: THREE.Color, deepColor: THREE.Color) {
      (mat.uniforms.uWaterTint.value as THREE.Color).copy(waterTint);
      (mat.uniforms.color.value as THREE.Color).copy(waterTint);
      (mat.uniforms.uDeepColor.value as THREE.Color).copy(deepColor);
    },
    resize(w: number, h: number, nextDpr: number) {
      const s = Math.min(nextDpr, 1.5) * 0.75;
      const rt = mesh.getRenderTarget();
      rt.setSize(Math.max(512, Math.floor(w * s)), Math.max(512, Math.floor(h * s)));
    },
    dispose() {
      geometry.dispose();
      mat.dispose();
      mesh.getRenderTarget().dispose();
    },
  };
}
