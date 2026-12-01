"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { createTarraRibbonGeometries } from "@/creative/geometries/tarra-ribbon";
import { getMotionState, setMotionState, subscribeToMotion } from "@/creative/engine/motion-bus";

const ribbonUniforms = {
  time: { value: 0 },
  pointer: { value: new THREE.Vector2(0, 0) },
};

function addGradientColors(geometry: THREE.BufferGeometry, startHex: number, endHex: number): void {
  geometry.computeBoundingBox();
  const bounds = geometry.boundingBox;
  const positions = geometry.getAttribute("position");
  if (!bounds || !positions) return;

  const rangeX = Math.max(bounds.max.x - bounds.min.x, 0.0001);
  const rangeY = Math.max(bounds.max.y - bounds.min.y, 0.0001);
  const start = new THREE.Color(startHex);
  const end = new THREE.Color(endHex);
  const color = new THREE.Color();
  const colors = new Float32Array(positions.count * 3);

  for (let index = 0; index < positions.count; index += 1) {
    const x = (positions.getX(index) - bounds.min.x) / rangeX;
    const y = (positions.getY(index) - bounds.min.y) / rangeY;
    color.lerpColors(start, end, THREE.MathUtils.smoothstep(x, 0, 1));
    color.multiplyScalar(0.9 + y * 0.13);
    colors[index * 3] = color.r;
    colors[index * 3 + 1] = color.g;
    colors[index * 3 + 2] = color.b;
  }

  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
}

function createRibbonMaterials(
  geometry: THREE.BufferGeometry,
  startHex: number,
  endHex: number,
  sideHex: number,
): [THREE.MeshStandardMaterial, THREE.MeshPhysicalMaterial] {
  addGradientColors(geometry, startHex, endHex);

  const side = new THREE.MeshStandardMaterial({
    color: sideHex,
    roughness: 0.34,
    metalness: 0.18,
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
    side: THREE.DoubleSide,
  });

  face.onBeforeCompile = (shader) => {
    shader.uniforms.uTarraTime = ribbonUniforms.time;
    shader.uniforms.uTarraPointer = ribbonUniforms.pointer;
    shader.vertexShader = shader.vertexShader.replace(
      "#include <common>",
      "#include <common>\nuniform float uTarraTime;\nuniform vec2 uTarraPointer;",
    );
    shader.vertexShader = shader.vertexShader.replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
        float ribbonWave = sin(position.x * 1.8 + uTarraTime * 0.34) * 0.012;
        transformed.z += ribbonWave;
        transformed.z += uTarraPointer.x * sin(position.y * 1.3) * 0.025;
        transformed.y += uTarraPointer.y * sin(position.x * 1.45) * 0.014;`,
    );
  };
  face.customProgramCacheKey = () => "tarra-folded-ribbon-v1";

  return [side, face];
}

function createParticles(count: number): THREE.Points {
  const positions = new Float32Array(count * 3);
  for (let index = 0; index < count; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 2.8 + Math.random() * 2.1;
    positions[index * 3] = Math.cos(angle) * radius;
    positions[index * 3 + 1] = (Math.random() - 0.5) * 5.4;
    positions[index * 3 + 2] = (Math.random() - 0.5) * 2.4;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color: 0x9b8cff,
    size: 0.015,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  return new THREE.Points(geometry, material);
}

export default function RibbonCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: window.devicePixelRatio < 1.5,
        powerPreference: "high-performance",
      });
    } catch {
      stage.dataset.webgl = "unavailable";
      return;
    }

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
    const partDefinitions = [
      { key: "backFold" as const, start: 0x3a06a5, end: 0x581bc1, side: 0x260078, z: -0.08 },
      { key: "frontFold" as const, start: 0x6420d8, end: 0x087cff, side: 0x28109a, z: 0.025 },
      { key: "top" as const, start: 0x7900df, end: 0x087cff, side: 0x31009d, z: 0.14 },
    ];

    const parts = partDefinitions.map((definition) => {
      const geometry = geometries[definition.key];
      const materials = createRibbonMaterials(geometry, definition.start, definition.end, definition.side);
      const mesh = new THREE.Mesh(geometry, materials);
      mesh.position.z = definition.z;
      mark.add(mesh);
      return { key: definition.key, mesh, materials };
    });

    const orbitMaterialA = new THREE.MeshBasicMaterial({
      color: 0x7657ff, transparent: true, opacity: 0.2, depthWrite: false,
    });
    const orbitMaterialB = new THREE.MeshBasicMaterial({
      color: 0x1686ff, transparent: true, opacity: 0.14, depthWrite: false,
    });
    const orbitA = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.006, 3, 200), orbitMaterialA);
    const orbitB = new THREE.Mesh(new THREE.TorusGeometry(4.0, 0.004, 3, 200), orbitMaterialB);
    orbitA.rotation.set(0.92, 0.2, -0.32);
    orbitA.scale.set(1.16, 0.72, 1);
    orbitB.rotation.set(0.55, -0.28, 0.42);
    orbitB.scale.set(0.94, 0.58, 1);
    scene.add(orbitA, orbitB);

    const particles = createParticles(window.matchMedia("(max-width: 760px)").matches ? 72 : 156);
    scene.add(particles);

    let mobile = false;
    const resize = () => {
      const width = Math.max(stage.clientWidth, 1);
      const height = Math.max(stage.clientHeight, 1);
      mobile = window.matchMedia("(max-width: 760px)").matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.08 : 1.42));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.fov = mobile ? 42 : 36;
      camera.position.z = mobile ? 9.35 : 8.3;
      camera.position.x = mobile ? 0 : 0.1;
      camera.updateProjectionMatrix();
      mark.scale.setScalar(mobile ? 0.88 : 1.02);
    };

    let targetPointerX = 0;
    let targetPointerY = 0;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onPointerMove = (event: PointerEvent) => {
      if (!finePointer) return;
      const bounds = stage.getBoundingClientRect();
      const inside =
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom;

      targetPointerX = inside ? ((event.clientX - bounds.left) / bounds.width - 0.5) * 2 : 0;
      targetPointerY = inside ? -((event.clientY - bounds.top) / bounds.height - 0.5) * 2 : 0;
      setMotionState({
        pointerX: targetPointerX,
        pointerY: targetPointerY,
        pointerActive: inside ? 1 : 0,
      });
    };

    let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let documentVisible = !document.hidden;
    let inViewport = true;
    let disposed = false;
    let previousFrameTime = 0;
    let elapsed = 0;
    let introProgress = getMotionState().heroIntro;
    let scrollProgress = getMotionState().scrollProgress;
    let currentPointerActive = getMotionState().pointerActive;
    const pointer = new THREE.Vector2(0, 0);

    const draw = (timestamp: number) => {
      if (disposed) return;
      const delta = previousFrameTime === 0 ? 0 : Math.min((timestamp - previousFrameTime) / 1000, 0.05);
      previousFrameTime = timestamp;
      if (!reducedMotion) elapsed += delta;

      const state = getMotionState();
      const smoothing = reducedMotion ? 1 : 1 - Math.exp(-delta * 7.5);
      introProgress += (state.heroIntro - introProgress) * smoothing;
      scrollProgress += (state.scrollProgress - scrollProgress) * smoothing;
      currentPointerActive += (state.pointerActive - currentPointerActive) * smoothing;
      pointer.x += (targetPointerX - pointer.x) * smoothing;
      pointer.y += (targetPointerY - pointer.y) * smoothing;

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
      mark.position.y = -scrollProgress * 0.13;
      mark.scale.setScalar((mobile ? 0.88 : 1.02) * (0.97 + introProgress * 0.03));
      orbitA.rotation.z = -0.32 + (reducedMotion ? 0 : elapsed * 0.018) + scrollProgress * 0.16;
      orbitB.rotation.z = 0.42 - (reducedMotion ? 0 : elapsed * 0.012) - scrollProgress * 0.12;
      particles.rotation.y = reducedMotion ? 0 : elapsed * 0.012;
      particles.rotation.z = reducedMotion ? 0 : Math.sin(elapsed * 0.08) * 0.025;
      ribbonUniforms.time.value = elapsed;
      ribbonUniforms.pointer.value.lerp(pointer, 0.18);
      renderer.render(scene, camera);
    };

    const syncAnimationLoop = () => {
      if (disposed) return;
      if (reducedMotion || !documentVisible || !inViewport) {
        renderer.setAnimationLoop(null);
        previousFrameTime = 0;
        draw(performance.now());
      } else {
        previousFrameTime = 0;
        renderer.setAnimationLoop(draw);
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    resize();
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onVisibilityChange = () => {
      documentVisible = !document.hidden;
      syncAnimationLoop();
    };
    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      syncAnimationLoop();
    };
    const onContextLost = (event: Event) => {
      event.preventDefault();
      stage.dataset.webgl = "context-lost";
      renderer.setAnimationLoop(null);
    };
    const onContextRestored = () => {
      stage.dataset.webgl = "ready";
      syncAnimationLoop();
    };

    const visibilityObserver = new IntersectionObserver((entries) => {
      inViewport = entries[0]?.isIntersecting ?? true;
      syncAnimationLoop();
    });
    visibilityObserver.observe(stage);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    motionQuery.addEventListener("change", onMotionPreferenceChange);
    document.addEventListener("visibilitychange", onVisibilityChange);
    canvas.addEventListener("webglcontextlost", onContextLost, false);
    canvas.addEventListener("webglcontextrestored", onContextRestored, false);

    const unsubscribeMotion = subscribeToMotion(() => {
      if (reducedMotion) draw(performance.now());
    });

    stage.dataset.webgl = "ready";
    syncAnimationLoop();

    return () => {
      disposed = true;
      unsubscribeMotion();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      motionQuery.removeEventListener("change", onMotionPreferenceChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      renderer.setAnimationLoop(null);

      parts.forEach(({ mesh, materials }) => {
        mesh.geometry.dispose();
        materials.forEach((material) => material.dispose());
      });
      orbitA.geometry.dispose();
      orbitB.geometry.dispose();
      orbitMaterialA.dispose();
      orbitMaterialB.dispose();
      particles.geometry.dispose();
      (particles.material as THREE.Material).dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={stageRef} className="ribbon-stage" data-webgl="loading" aria-hidden="true">
      <svg className="ribbon-fallback" viewBox="220 210 590 405" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="tarra-stage-top" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#7900df" />
            <stop offset="1" stopColor="#087cff" />
          </linearGradient>
          <linearGradient id="tarra-stage-front" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#6120d9" />
            <stop offset="1" stopColor="#087cff" />
          </linearGradient>
        </defs>
        <path fill="url(#tarra-stage-top)" d="M231 335 L278 253 C292 231 314 219 342 219 H802 L755 295 C741 322 722 335 692 335 Z" />
        <path fill="#4b08bc" d="M381 603 V433 C381 377 418 335 477 335 H644 C590 355 540 379 496 410 C420 463 386 527 381 603 Z" />
        <path fill="url(#tarra-stage-front)" d="M381 603 C384 551 403 506 430 468 C470 416 532 379 644 335 C610 335 589 351 581 386 L553 516 C546 543 529 559 502 568 Z" />
      </svg>
      <canvas ref={canvasRef} className="ribbon-canvas" />
    </div>
  );
}
