"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertexShader = `
uniform float uTime;
uniform float uScroll;
uniform vec2 uPointer;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 p = position;
  p.z += sin(p.x * 1.25 + uTime * 0.42 + p.y * 0.6) * 0.16;
  p.z += sin(p.y * 2.4 - uTime * 0.22) * 0.08;
  p.y += sin(p.x * 0.72 + uTime * 0.24) * 0.10;
  p.x += uPointer.x * sin(uv.x * 3.14159) * 0.13;
  p.y += uPointer.y * sin(uv.y * 3.14159) * 0.10;
  p.z += uScroll * 0.24 * sin(uv.x * 3.14159);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`;

const fragmentShader = `
uniform float uTime;
varying vec2 vUv;
void main() {
  vec3 violet = vec3(0.40, 0.015, 0.88);
  vec3 indigo = vec3(0.20, 0.10, 0.92);
  vec3 blue = vec3(0.015, 0.36, 1.0);
  float gradient = smoothstep(0.02, 0.98, vUv.x + sin(vUv.y * 5.0 + uTime * 0.12) * 0.08);
  vec3 color = mix(violet, indigo, smoothstep(0.0, 0.55, gradient));
  color = mix(color, blue, smoothstep(0.35, 1.0, gradient));
  float edge = pow(1.0 - abs(vUv.y - 0.5) * 2.0, 0.5);
  color += vec3(0.12, 0.18, 0.36) * edge * 0.18;
  color *= 0.88 + 0.12 * sin(vUv.x * 11.0 + uTime * 0.35);
  gl_FragColor = vec4(color, 0.98);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

function createRibbonGeometry() {
  const segments = 220, across = 36;
  const positions: number[] = [], uvs: number[] = [], indices: number[] = [];
  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments, angle = t * Math.PI * 2;
    const cx = (t - 0.5) * 6.1;
    const cy = Math.sin(angle) * 0.84 + Math.sin(angle * 2) * 0.12;
    const cz = Math.cos(angle) * 0.48;
    const ty = Math.cos(angle) * 0.84 + Math.cos(angle * 2) * 0.24;
    const tx = 6.1 / (Math.PI * 2);
    const normalLength = Math.hypot(tx, ty);
    const nx = -ty / normalLength, ny = tx / normalLength;
    const width = 0.48 + Math.sin(t * Math.PI) * 0.12;
    for (let j = 0; j <= across; j += 1) {
      const v = (j / across - 0.5) * 2;
      positions.push(cx + nx * v * width, cy + ny * v * width, cz + Math.sin(angle + v * 0.85) * 0.14);
      uvs.push(t, j / across);
    }
  }
  for (let i = 0; i < segments; i += 1) {
    for (let j = 0; j < across; j += 1) {
      const a = i * (across + 1) + j, b = a + across + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export default function RibbonCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      canvas.dataset.webgl = "unavailable";
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0.15, 0, 9.2);
    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };
    const geometry = createRibbonGeometry();
    const material = new THREE.ShaderMaterial({
      uniforms, vertexShader, fragmentShader, side: THREE.DoubleSide,
      transparent: true, depthWrite: false,
    });
    const ribbon = new THREE.Mesh(geometry, material);
    ribbon.rotation.set(-0.12, -0.18, -0.06);
    ribbon.scale.set(1.08, 1, 1);
    scene.add(ribbon);

    const orbit = new THREE.Mesh(
      new THREE.TorusGeometry(3.05, 0.006, 4, 180),
      new THREE.MeshBasicMaterial({ color: 0x6751ff, transparent: true, opacity: 0.22 }),
    );
    orbit.rotation.set(0.8, 0.24, -0.3);
    scene.add(orbit);

    const dustGeometry = new THREE.BufferGeometry();
    const dustPositions = new Float32Array(150 * 3);
    for (let i = 0; i < 150; i += 1) {
      const radius = 2.3 + Math.random() * 3.1;
      const angle = Math.random() * Math.PI * 2;
      dustPositions[i * 3] = Math.cos(angle) * radius;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 5.2;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 2.4;
    }
    dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dust = new THREE.Points(dustGeometry, new THREE.PointsMaterial({
      color: 0x8d83ff, size: 0.012, transparent: true, opacity: 0.65,
    }));
    scene.add(dust);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const width = Math.max(parent.clientWidth, 1);
      const height = Math.max(parent.clientHeight, 1);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 700 ? 1.25 : 1.65));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.x = width < 700 ? 0 : 0.35;
      camera.updateProjectionMatrix();
    };
    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      uniforms.uPointer.value.set(
        ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
        -((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
      );
    };
    const onScroll = (event: Event) => {
      const detail = (event as CustomEvent<{ progress: number }>).detail;
      if (detail && typeof detail.progress === "number") uniforms.uScroll.value = detail.progress;
    };
    resize();
    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) observer.observe(canvas.parentElement);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("tarra:scroll", onScroll);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();
    const render = () => {
      const elapsed = clock.getElapsedTime();
      uniforms.uTime.value = reducedMotion ? 0 : elapsed;
      ribbon.rotation.y = -0.18 + (reducedMotion ? 0 : Math.sin(elapsed * 0.14) * 0.12);
      ribbon.rotation.z = -0.06 + (reducedMotion ? 0 : Math.sin(elapsed * 0.11) * 0.035);
      orbit.rotation.z = reducedMotion ? -0.3 : -0.3 + Math.sin(elapsed * 0.08) * 0.12;
      dust.rotation.y = reducedMotion ? 0 : elapsed * 0.012;
      renderer.render(scene, camera);
    };
    renderer.setAnimationLoop(reducedMotion ? null : render);
    if (reducedMotion) render();

    const onVisibility = () => {
      if (document.hidden || reducedMotion) renderer.setAnimationLoop(null);
      else { clock.start(); renderer.setAnimationLoop(render); }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("tarra:scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      observer.disconnect();
      renderer.setAnimationLoop(null);
      geometry.dispose(); material.dispose();
      orbit.geometry.dispose(); (orbit.material as THREE.Material).dispose();
      dustGeometry.dispose(); (dust.material as THREE.Material).dispose();
      renderer.dispose();
    };
  }, []);
  return <canvas ref={canvasRef} className="ribbon-canvas" aria-hidden="true" />;
}
