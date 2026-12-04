<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import type { BufferGeometry } from "three";
import {
  createHeroParticleGeometry,
  createHeroParticleMaterial,
  getHeroParticleCount,
  HERO_PARTICLE_CONFIG,
} from "~~/creative/scenes/hero-particles";
import { getMotionState, setMotionState } from "~~/creative/engine/motion-bus";

const stageRef = ref<HTMLDivElement | null>(null);
const canvasRef = ref<HTMLCanvasElement | null>(null);
let disposeScene: (() => void) | undefined;
let startTimer: number | undefined;
let cancelled = false;

onMounted(() => {
  startTimer = window.setTimeout(() => { void initializeScene(); }, 420);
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
  let resizeObserver: ResizeObserver | undefined;
  let visibilityObserver: IntersectionObserver | undefined;
  let disposed = false;

  try {
    const THREE = await import("three");
    const { createTarraRibbonGeometries } = await import("~~/creative/geometries/tarra-ribbon");
    if (cancelled) return;

    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: window.devicePixelRatio < 1.5,
      powerPreference: "high-performance"
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
    camera.position.set(0.1, 0, 8.3);

    const hemisphere = new THREE.HemisphereLight(0xbfc5ff, 0x160626, 1.05);
    const violetLight = new THREE.DirectionalLight(0x9a4dff, 2.1);
    violetLight.position.set(-3.8, 3.6, 4.5);
    const blueLight = new THREE.DirectionalLight(0x3b8eff, 1.55);
    blueLight.position.set(4.2, -1.2, 3.8);
    const rimLight = new THREE.PointLight(0x5b2bff, 14, 12, 2);
    rimLight.position.set(-1.2, 0.2, -1.4);
    scene.add(hemisphere, violetLight, blueLight, rimLight);

    const mark = new THREE.Group();
    scene.add(mark);
    const geometries = createTarraRibbonGeometries();

    function applyGradient(geometry: BufferGeometry, startHex: number, endHex: number): void {
      geometry.computeBoundingBox();
      const bounds = geometry.boundingBox;
      const positions = geometry.getAttribute("position");
      if (!bounds || !positions) return;
      const rangeX = Math.max(bounds.max.x - bounds.min.x, 0.0001);
      const rangeY = Math.max(bounds.max.y - bounds.min.y, 0.0001);
      const start = new THREE.Color(startHex);
      const end = new THREE.Color(endHex);
      const mixed = new THREE.Color();
      const colors = new Float32Array(positions.count * 3);
      for (let index = 0; index < positions.count; index += 1) {
        const x = (positions.getX(index) - bounds.min.x) / rangeX;
        const y = (positions.getY(index) - bounds.min.y) / rangeY;
        mixed.lerpColors(start, end, THREE.MathUtils.smoothstep(x, 0, 1));
        mixed.multiplyScalar(0.9 + y * 0.13);
        colors[index * 3] = mixed.r;
        colors[index * 3 + 1] = mixed.g;
        colors[index * 3 + 2] = mixed.b;
      }
      geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    }

    const deformationUniforms = {
      time: { value: 0 },
      pointer: { value: new THREE.Vector2(0, 0) }
    };

    function createMaterials(geometry: BufferGeometry, start: number, end: number, sideColor: number) {
      applyGradient(geometry, start, end);
      const side = new THREE.MeshStandardMaterial({
        color: sideColor,
        roughness: 0.34,
        metalness: 0.18
      });
      const face = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        vertexColors: true,
        roughness: 0.27,
        metalness: 0.12,
        clearcoat: 0.82,
        clearcoatRoughness: 0.2,
        emissive: new THREE.Color(0x17002e),
        emissiveIntensity: 0.16,
        side: THREE.DoubleSide
      });
      face.onBeforeCompile = (shader) => {
        shader.uniforms.uTarraTime = deformationUniforms.time;
        shader.uniforms.uTarraPointer = deformationUniforms.pointer;
        shader.vertexShader = shader.vertexShader.replace(
          "#include <common>",
          "#include <common>\\nuniform float uTarraTime;\\nuniform vec2 uTarraPointer;"
        );
        shader.vertexShader = shader.vertexShader.replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
            float ribbonWave = sin(position.x * 1.8 + uTarraTime * 0.34) * 0.012;
            transformed.z += ribbonWave;
            transformed.z += uTarraPointer.x * sin(position.y * 1.3) * 0.025;
            transformed.y += uTarraPointer.y * sin(position.x * 1.45) * 0.014;`
        );
      };
      face.customProgramCacheKey = () => "tarra-folded-ribbon-v1";
      return [side, face] as const;
    }

    const definitions = [
      { key: "backFold" as const, start: 0x3a06a5, end: 0x581bc1, side: 0x260078, z: -0.08 },
      { key: "frontFold" as const, start: 0x6420d8, end: 0x087cff, side: 0x28109a, z: 0.025 },
      { key: "top" as const, start: 0x7900df, end: 0x087cff, side: 0x31009d, z: 0.14 }
    ];

    const parts = definitions.map((definition) => {
      const geometry = geometries[definition.key];
      const materials = createMaterials(geometry, definition.start, definition.end, definition.side);
      const mesh = new THREE.Mesh(geometry, [...materials]);
      mesh.position.z = definition.z;
      mark.add(mesh);
      return { key: definition.key, mesh, geometry, materials };
    });

    const orbitMaterialA = new THREE.MeshBasicMaterial({ color: 0x7657ff, transparent: true, opacity: 0.2, depthWrite: false });
    const orbitMaterialB = new THREE.MeshBasicMaterial({ color: 0x1686ff, transparent: true, opacity: 0.14, depthWrite: false });
    const orbitA = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.006, 3, 200), orbitMaterialA);
    const orbitB = new THREE.Mesh(new THREE.TorusGeometry(4.0, 0.004, 3, 200), orbitMaterialB);
    orbitA.rotation.set(0.92, 0.2, -0.32);
    orbitA.scale.set(1.16, 0.72, 1);
    orbitB.rotation.set(0.55, -0.28, 0.42);
    orbitB.scale.set(0.94, 0.58, 1);
    scene.add(orbitA, orbitB);

    const onThemeChange = (event: Event) => {
      const theme = (event as CustomEvent<{ theme?: string }>).detail?.theme;
      const lightMode = theme === "light";
      // Use brighter, more chromatic tints on the light canvas. Keep the same
      // purple-to-blue ribbon gradients, but avoid grey-lavender midtones.
      const palette = lightMode
        ? {
            backFold: { start: 0x8b5cf6, end: 0x818cf8, side: 0x6d28d9 },
            frontFold: { start: 0xa855f7, end: 0x60a5fa, side: 0x4f46e5 },
            top: { start: 0xc084fc, end: 0x60a5fa, side: 0x6b4bc6 }
          }
        : {
            backFold: { start: 0x3a06a5, end: 0x581bc1, side: 0x260078 },
            frontFold: { start: 0x6420d8, end: 0x087cff, side: 0x28109a },
            top: { start: 0x7900df, end: 0x087cff, side: 0x31009d }
          };

      parts.forEach(({ key, geometry, materials }) => {
        const colors = palette[key];
        applyGradient(geometry, colors.start, colors.end);
        materials[0].color.setHex(colors.side);
        materials[1].emissive.setHex(lightMode ? 0x281044 : 0x17002e);
        materials[1].emissiveIntensity = lightMode ? 0.13 : 0.16;
      });

      // Keep illumination strong enough to preserve saturation under ACES tone mapping.
      hemisphere.color.setHex(lightMode ? 0xe3e5ff : 0xbfc5ff);
      hemisphere.groundColor.setHex(lightMode ? 0x21143d : 0x160626);
      hemisphere.intensity = lightMode ? 1.05 : 1.05;
      violetLight.color.setHex(lightMode ? 0xc084fc : 0x9a4dff);
      violetLight.intensity = lightMode ? 1.9 : 2.1;
      blueLight.color.setHex(lightMode ? 0x60a5fa : 0x3b8eff);
      blueLight.intensity = lightMode ? 1.45 : 1.55;
      rimLight.color.setHex(lightMode ? 0xa78bfa : 0x5b2bff);
      rimLight.intensity = lightMode ? 11 : 14;

      orbitMaterialA.color.setHex(lightMode ? 0x8067c8 : 0x7657ff);
      orbitMaterialA.opacity = lightMode ? 0.12 : 0.2;
      orbitMaterialB.color.setHex(lightMode ? 0x5485c7 : 0x1686ff);
      orbitMaterialB.opacity = lightMode ? 0.09 : 0.14;
    };
    window.addEventListener("tarra-theme-change", onThemeChange);
    onThemeChange(new CustomEvent("tarra-theme-change", {
      detail: { theme: document.documentElement.dataset.theme ?? "dark" }
    }));

    const mobileQuery = window.matchMedia("(max-width: 760px)");
    let mobile = mobileQuery.matches;
    let particleCount = getHeroParticleCount(stage.clientWidth, stage.clientHeight);
    let particleGeometry = createHeroParticleGeometry(THREE, particleCount);
    let pixelRatio = Math.min(
      window.devicePixelRatio || 1,
      mobile ? HERO_PARTICLE_CONFIG.mobilePixelRatio : HERO_PARTICLE_CONFIG.desktopPixelRatio,
    );
    const particleMaterial = createHeroParticleMaterial(THREE, pixelRatio);
    const heroParticles = new THREE.Points(particleGeometry, particleMaterial);
    heroParticles.position.z = -1.45;
    heroParticles.frustumCulled = false;
    scene.add(heroParticles);

    let markBaseY = 0;
    const resize = () => {
      const width = Math.max(stage.clientWidth, 1);
      const height = Math.max(stage.clientHeight, 1);
      const aspect = width / height;
      mobile = mobileQuery.matches;
      pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        mobile ? HERO_PARTICLE_CONFIG.mobilePixelRatio : HERO_PARTICLE_CONFIG.desktopPixelRatio,
      );
      renderer?.setPixelRatio(pixelRatio);
      renderer?.setSize(width, height, false);
      camera.aspect = aspect;
      camera.fov = mobile ? 42 : 36;
      camera.position.z = mobile ? 9.35 : 8.3;
      camera.position.x = 0;
      camera.updateProjectionMatrix();
      mark.scale.setScalar(mobile ? 0.68 : 1.02);
      mark.position.x = mobile ? 0 : Math.min(aspect * 0.9, 1.7);
      markBaseY = mobile ? 1.05 : 0.08;

      particleMaterial.uniforms.uAspect!.value = aspect;
      particleMaterial.uniforms.uPixelRatio!.value = pixelRatio;

      const nextParticleCount = getHeroParticleCount(width, height);
      if (Math.abs(nextParticleCount - particleCount) >= HERO_PARTICLE_CONFIG.resizeRebuildThreshold) {
        const nextGeometry = createHeroParticleGeometry(THREE, nextParticleCount);
        heroParticles.geometry = nextGeometry;
        particleGeometry.dispose();
        particleGeometry = nextGeometry;
        particleCount = nextParticleCount;
      }
    };

    let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let documentVisible = !document.hidden;
    let inViewport = true;
    let previousFrameTime = 0;
    let elapsed = 0;
    let introProgress = getMotionState().heroIntro;
    let scrollProgress = getMotionState().scrollProgress;
    let currentPointerActive = getMotionState().pointerActive;
    const pointer = new THREE.Vector2(0, 0);

    const draw = (timestamp: number) => {
      if (disposed || !renderer) return;
      const delta = previousFrameTime === 0 ? 0 : Math.min((timestamp - previousFrameTime) / 1000, 0.05);
      previousFrameTime = timestamp;
      if (!reducedMotion) elapsed += delta;
      const state = getMotionState();
      const smoothing = reducedMotion ? 1 : 1 - Math.exp(-delta * 7.5);
      introProgress += (state.heroIntro - introProgress) * smoothing;
      scrollProgress += (state.scrollProgress - scrollProgress) * smoothing;
      currentPointerActive += (state.pointerActive - currentPointerActive) * smoothing;
      pointer.x += (state.pointerX - pointer.x) * smoothing;
      pointer.y += (state.pointerY - pointer.y) * smoothing;

      const assembly = 1 - introProgress;
      const breathing = reducedMotion ? 0 : Math.sin(elapsed * 0.62) * 0.012;
      parts.forEach(({ key, mesh }) => {
        if (key === "top") {
          mesh.position.y = assembly * 0.48 + breathing;
          mesh.rotation.z = -assembly * 0.045;
        } else if (key === "backFold") {
          mesh.position.y = -assembly * 0.3 - breathing * 0.5;
          mesh.rotation.z = assembly * 0.018;
        } else {
          mesh.position.y = -assembly * 0.42 - breathing * 0.35;
          mesh.position.x = assembly * 0.08;
          mesh.rotation.z = -assembly * 0.025;
        }
      });
      mark.rotation.y = -0.12 + Math.sin(elapsed * 0.14) * 0.018 + pointer.x * 0.075 * currentPointerActive + scrollProgress * 0.1;
      mark.rotation.x = -0.025 - pointer.y * 0.05 * currentPointerActive - scrollProgress * 0.07;
      mark.rotation.z = Math.sin(elapsed * 0.11) * 0.012;
      mark.position.y = markBaseY - scrollProgress * 0.13;
      mark.scale.setScalar((mobile ? 0.88 : 1.02) * (0.97 + introProgress * 0.03));
      orbitA.rotation.z = -0.32 + (reducedMotion ? 0 : elapsed * 0.018) + scrollProgress * 0.16;
      orbitB.rotation.z = 0.42 - (reducedMotion ? 0 : elapsed * 0.012) - scrollProgress * 0.12;
      heroParticles.rotation.z = reducedMotion ? 0 : Math.sin(elapsed * 0.08) * 0.004;
      particleMaterial.uniforms.uTime!.value = elapsed;
      particleMaterial.uniforms.uPointer!.value.copy(pointer);
      particleMaterial.uniforms.uPointerActive!.value = currentPointerActive;
      deformationUniforms.time.value = elapsed;
      deformationUniforms.pointer.value.lerp(pointer, 0.18);
      renderer.render(scene, camera);
    };

    const syncLoop = () => {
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

    const onVisibilityChange = () => { documentVisible = !document.hidden; syncLoop(); };
    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) setMotionState({ pointerX: 0, pointerY: 0, pointerActive: 0 });
      syncLoop();
    };
    const onContextLost = (event: Event) => {
      event.preventDefault();
      stage.dataset.webgl = "context-lost";
      renderer?.setAnimationLoop(null);
    };
    const onContextRestored = () => { stage.dataset.webgl = "ready"; syncLoop(); };
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    resize();
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);
    mobileQuery.addEventListener("change", resize);
    canvas.addEventListener("webglcontextlost", onContextLost, false);
    canvas.addEventListener("webglcontextrestored", onContextRestored, false);
    visibilityObserver = new IntersectionObserver((entries) => {
      inViewport = entries[0]?.isIntersecting ?? true;
      syncLoop();
    });
    visibilityObserver.observe(stage);

    stage.dataset.webgl = "ready";
    syncLoop();

    disposeScene = () => {
      disposed = true;
      resizeObserver?.disconnect();
      visibilityObserver?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("tarra-theme-change", onThemeChange);
      motionQuery.removeEventListener("change", onMotionChange);
      mobileQuery.removeEventListener("change", resize);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      renderer?.setAnimationLoop(null);
      parts.forEach(({ mesh, geometry, materials }) => {
        mark.remove(mesh);
        geometry.dispose();
        materials.forEach((material) => material.dispose());
      });
      orbitA.geometry.dispose();
      orbitB.geometry.dispose();
      orbitMaterialA.dispose();
      orbitMaterialB.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer?.dispose();
      stage.dataset.webgl = "disposed";
    };
  } catch {
    stage.dataset.webgl = "unavailable";
  }
}
</script>

<template>
  <div ref="stageRef" class="ribbon-stage hero-visual-scene" data-webgl="loading" aria-hidden="true">
    <svg class="ribbon-fallback" viewBox="220 210 590 405" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="tarra-stage-top" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#7900df" /><stop offset="1" stop-color="#087cff" />
        </linearGradient>
        <linearGradient id="tarra-stage-front" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stop-color="#6120d9" /><stop offset="1" stop-color="#087cff" />
        </linearGradient>
      </defs>
      <path fill="url(#tarra-stage-top)" d="M231 335 L278 253 C292 231 314 219 342 219 H802 L755 295 C741 322 722 335 692 335 Z" />
      <path fill="#4b08bc" d="M381 603 V433 C381 377 418 335 477 335 H644 C590 355 540 379 496 410 C420 463 386 527 381 603 Z" />
      <path fill="url(#tarra-stage-front)" d="M381 603 C384 551 403 506 430 468 C470 416 532 379 644 335 C610 335 589 351 581 386 L553 516 C546 543 529 559 502 568 Z" />
    </svg>
    <canvas ref="canvasRef" class="ribbon-canvas" />
  </div>
</template>
