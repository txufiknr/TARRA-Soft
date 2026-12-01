<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import {
  getHeroParticleCount,
  HERO_PARTICLE_CONFIG,
  createHeroParticleGeometry,
  createHeroParticleMaterial,
} from "~~/creative/scenes/hero-particles";
import { getMotionState, setMotionState } from "~~/creative/engine/motion-bus";

const stageRef = ref<HTMLDivElement | null>(null);
const canvasRef = ref<HTMLCanvasElement | null>(null);

let startTimer: number | undefined;
let disposeScene: (() => void) | undefined;
let cancelled = false;

onMounted(() => {
  // Keep first paint and the semantic hero independent of WebGL initialization.
  startTimer = window.setTimeout(() => { void initializeScene(); }, 360);
});

onBeforeUnmount(() => {
  cancelled = true;
  if (startTimer !== undefined) window.clearTimeout(startTimer);
  disposeScene?.();
});

async function initializeScene(): Promise<void> {
  const stage = stageRef.value;
  const canvas = canvasRef.value;
  if (!stage || !canvas || cancelled) return;

  let renderer: import("three").WebGLRenderer | undefined;
  let observer: ResizeObserver | undefined;
  let visibilityObserver: IntersectionObserver | undefined;
  let disposed = false;

  try {
    const THREE = await import("three");
    if (cancelled) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 2;

    const mobileQuery = window.matchMedia("(max-width: 760px)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = reducedMotionQuery.matches;
    let documentVisible = !document.hidden;
    let inViewport = true;
    let previousFrameTime = 0;
    let elapsed = 0;
    let currentPointerActive = 0;

    const initialPixelRatio = Math.min(
      window.devicePixelRatio || 1,
      mobileQuery.matches
        ? HERO_PARTICLE_CONFIG.mobilePixelRatio
        : HERO_PARTICLE_CONFIG.desktopPixelRatio,
    );

    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(initialPixelRatio);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    let particleCount = getHeroParticleCount(stage.clientWidth, stage.clientHeight);
    let geometry = createHeroParticleGeometry(THREE, particleCount);
    const material = createHeroParticleMaterial(THREE, initialPixelRatio);
    const particles = new THREE.Points(geometry, material);
    particles.frustumCulled = false;
    scene.add(particles);

    const pointer = new THREE.Vector2(0, 0);
    const pointerTarget = new THREE.Vector2(0, 0);

    const resize = () => {
      const width = Math.max(stage.clientWidth, 1);
      const height = Math.max(stage.clientHeight, 1);
      const aspect = width / height;
      const mobile = mobileQuery.matches;
      const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        mobile
          ? HERO_PARTICLE_CONFIG.mobilePixelRatio
          : HERO_PARTICLE_CONFIG.desktopPixelRatio,
      );

      renderer?.setPixelRatio(pixelRatio);
      renderer?.setSize(width, height, false);

      camera.left = -aspect;
      camera.right = aspect;
      camera.top = 1;
      camera.bottom = -1;
      camera.updateProjectionMatrix();

      material.uniforms.uAspect.value = aspect;
      material.uniforms.uPixelRatio.value = pixelRatio;

      const nextCount = getHeroParticleCount(width, height);
      if (Math.abs(nextCount - particleCount) >= HERO_PARTICLE_CONFIG.resizeRebuildThreshold) {
        const nextGeometry = createHeroParticleGeometry(THREE, nextCount);
        particles.geometry = nextGeometry;
        geometry.dispose();
        geometry = nextGeometry;
        particleCount = nextCount;
      }
    };

    const draw = (timestamp: number) => {
      if (disposed || !renderer) return;

      const delta = previousFrameTime === 0
        ? 0
        : Math.min((timestamp - previousFrameTime) / 1000, 0.05);
      previousFrameTime = timestamp;

      if (!reducedMotion) elapsed += delta;

      const motion = getMotionState();
      pointerTarget.set(motion.pointerX, motion.pointerY);
      const smoothing = reducedMotion ? 1 : 1 - Math.exp(-delta * 8);
      pointer.lerp(pointerTarget, smoothing);

      const nextActive = reducedMotion ? 0 : motion.pointerActive;
      currentPointerActive += (nextActive - currentPointerActive) * smoothing;

      material.uniforms.uTime.value = elapsed;
      material.uniforms.uPointer.value.copy(pointer);
      material.uniforms.uPointerActive.value = currentPointerActive;

      renderer.render(scene, camera);
    };

    const syncAnimationLoop = () => {
      if (disposed || !renderer) return;

      if (reducedMotion || !documentVisible || !inViewport) {
        renderer.setAnimationLoop(null);
        previousFrameTime = 0;
        draw(performance.now());
      } else {
        previousFrameTime = 0;
        renderer.setAnimationLoop(draw);
      }
    };

    const onVisibilityChange = () => {
      documentVisible = !document.hidden;
      syncAnimationLoop();
    };
    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) setMotionState({ pointerActive: 0 });
      syncAnimationLoop();
    };
    const onContextLost = (event: Event) => {
      event.preventDefault();
      stage.dataset.webgl = "context-lost";
      renderer?.setAnimationLoop(null);
    };
    const onContextRestored = () => {
      stage.dataset.webgl = "ready";
      syncAnimationLoop();
    };

    observer = new ResizeObserver(resize);
    observer.observe(stage);
    resize();

    mobileQuery.addEventListener("change", resize);
    reducedMotionQuery.addEventListener("change", onMotionPreferenceChange);
    document.addEventListener("visibilitychange", onVisibilityChange);
    canvas.addEventListener("webglcontextlost", onContextLost, false);
    canvas.addEventListener("webglcontextrestored", onContextRestored, false);

    visibilityObserver = new IntersectionObserver((entries) => {
      inViewport = entries[0]?.isIntersecting ?? true;
      syncAnimationLoop();
    }, { threshold: 0.01 });
    visibilityObserver.observe(stage);

    stage.dataset.webgl = "ready";
    syncAnimationLoop();

    disposeScene = () => {
      disposed = true;
      observer?.disconnect();
      visibilityObserver?.disconnect();
      mobileQuery.removeEventListener("change", resize);
      reducedMotionQuery.removeEventListener("change", onMotionPreferenceChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      renderer?.setAnimationLoop(null);
      geometry.dispose();
      material.dispose();
      renderer?.dispose();
      stage.dataset.webgl = "disposed";
    };
  } catch {
    renderer?.dispose();
    stage.dataset.webgl = "unavailable";
  }
}
</script>

<template>
  <div
    ref="stageRef"
    class="hero-particle-field"
    data-webgl="loading"
    aria-hidden="true"
  >
    <canvas ref="canvasRef" class="hero-particle-canvas" />
  </div>
</template>
