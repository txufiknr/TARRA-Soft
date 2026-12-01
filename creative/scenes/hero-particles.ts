import type * as THREE from "three";

export const HERO_PARTICLE_CONFIG = {
  densityDivisor: 300,
  minParticles: 900,
  maxParticles: 4600,
  resizeRebuildThreshold: 180,
  desktopPixelRatio: 1.35,
  mobilePixelRatio: 1.05,
} as const;

export function getHeroParticleCount(width: number, height: number): number {
  const area = Math.max(width, 1) * Math.max(height, 1);
  return Math.min(
    HERO_PARTICLE_CONFIG.maxParticles,
    Math.max(HERO_PARTICLE_CONFIG.minParticles, Math.round(area / HERO_PARTICLE_CONFIG.densityDivisor)),
  );
}

function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function createHeroParticleGeometry(
  three: typeof import("three"),
  count: number,
): THREE.BufferGeometry {
  const random = createRandom(0x54415252);
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const alphas = new Float32Array(count);
  const phases = new Float32Array(count);
  const colors = new Float32Array(count * 3);

  const violet = new three.Color(0x9b62ff);
  const indigo = new three.Color(0x536dff);
  const blue = new three.Color(0x168cff);
  const color = new three.Color();

  for (let index = 0; index < count; index += 1) {
    const offset = index * 3;
    positions[offset] = random() * 2 - 1;
    positions[offset + 1] = random() * 2 - 1;
    positions[offset + 2] = (random() - 0.5) * 0.72;

    sizes[index] = 1.1 + random() * 2.25;
    alphas[index] = 0.2 + random() * 0.5;
    phases[index] = random() * Math.PI * 2;

    const mix = random();
    if (mix < 0.5) {
      color.lerpColors(violet, indigo, mix * 2);
    } else {
      color.lerpColors(indigo, blue, (mix - 0.5) * 2);
    }
    colors[offset] = color.r;
    colors[offset + 1] = color.g;
    colors[offset + 2] = color.b;
  }

  const geometry = new three.BufferGeometry();
  geometry.setAttribute("position", new three.BufferAttribute(positions, 3));
  geometry.setAttribute("aSize", new three.BufferAttribute(sizes, 1));
  geometry.setAttribute("aAlpha", new three.BufferAttribute(alphas, 1));
  geometry.setAttribute("aPhase", new three.BufferAttribute(phases, 1));
  geometry.setAttribute("aColor", new three.BufferAttribute(colors, 3));
  geometry.computeBoundingSphere();
  return geometry;
}

export function createHeroParticleMaterial(
  three: typeof import("three"),
  pixelRatio: number,
): THREE.ShaderMaterial {
  return new three.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPointer: { value: new three.Vector2(0, 0) },
      uPointerActive: { value: 0 },
      uAspect: { value: 1 },
      uPixelRatio: { value: pixelRatio },
    },
    vertexShader: `
      uniform float uTime;
      uniform vec2 uPointer;
      uniform float uPointerActive;
      uniform float uAspect;
      uniform float uPixelRatio;

      attribute float aSize;
      attribute float aAlpha;
      attribute float aPhase;
      attribute vec3 aColor;

      varying vec3 vColor;
      varying float vAlpha;
      varying float vPhase;

      void main() {
        vec3 pointPosition = position;
        float phaseTime = uTime * 0.14 + aPhase;

        float horizontalFlow = sin(pointPosition.y * 3.1 + phaseTime * 0.7) * 0.012;
        float verticalFlow = cos(pointPosition.x * 2.6 - phaseTime) * 0.016;
        pointPosition.x += horizontalFlow;
        pointPosition.y += verticalFlow;

        pointPosition.x *= uAspect * 2.1;
        pointPosition.y *= 2.1;

        vec2 scaledPointer = vec2(uPointer.x * uAspect * 2.1, uPointer.y * 2.1);
        vec2 pointerDelta = pointPosition.xy - scaledPointer;
        float pointerDistance = length(pointerDelta);
        float pointerInfluence =
          exp(-pointerDistance * pointerDistance * 15.0) * uPointerActive;
        vec2 pointerDirection = pointerDelta / max(pointerDistance, 0.001);
        float pulse = 0.5 + 0.5 * sin(uTime * 1.45 + aPhase);

        // Cursor interaction: a soft repulsion with a small tangential curl.
        pointPosition.xy += pointerDirection * pointerInfluence * (0.075 + pulse * 0.025);
        pointPosition.xy += vec2(-pointerDirection.y, pointerDirection.x)
          * pointerInfluence * 0.018;

        pointPosition.x *= uAspect;

        vec4 viewPosition = modelViewMatrix * vec4(pointPosition, 1.0);
        gl_Position = projectionMatrix * viewPosition;
        gl_PointSize = aSize * uPixelRatio * (0.82 + pulse * 0.3);

        vColor = aColor;
        vAlpha = aAlpha * (0.74 + pulse * 0.26);
        vPhase = aPhase;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vAlpha;
      varying float vPhase;

      void main() {
        float radius = length(gl_PointCoord - vec2(0.5));
        float core = 1.0 - smoothstep(0.06, 0.5, radius);
        float halo = exp(-radius * 10.0) * 0.18;
        float alpha = max(core, halo) * vAlpha;

        gl_FragColor = vec4(vColor, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: three.AdditiveBlending,
    toneMapped: false,
  });
}
