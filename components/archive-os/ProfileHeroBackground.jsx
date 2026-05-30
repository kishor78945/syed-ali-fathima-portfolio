"use client";

import { useEffect, useRef, useState } from "react";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  WebGLRenderer
} from "three";

const PARTICLE_COUNT = 56;
const FRAME_MS = 33;
const RESIZE_DEBOUNCE_MS = 150;
const MOBILE_BREAKPOINT = 768;

const X_RANGE = 12;
const Y_RANGE = 8;
const Z_MIN = -5;
const Z_MAX = 5;
const WOBBLE_AMPLITUDE = 0.3;

const COLOR_GOLD = new Color("#c9a86a");
const COLOR_CREAM = new Color("#e8dcc4");

function makeCircleTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.45, "rgba(255,255,255,0.5)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

export default function ProfileHeroBackground() {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (window.innerWidth < MOBILE_BREAKPOINT) {
      setIsMobile(true);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = container.clientWidth;
    let height = container.clientHeight;
    if (width === 0 || height === 0) return;

    const scene = new Scene();
    const camera = new PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 10;

    const renderer = new WebGLRenderer({ alpha: true, antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    const canvasEl = renderer.domElement;
    canvasEl.style.width = "100%";
    canvasEl.style.height = "100%";
    canvasEl.style.display = "block";
    canvasEl.style.pointerEvents = "none";
    container.appendChild(canvasEl);

    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const opacities = new Float32Array(PARTICLE_COUNT);

    const baseX = new Float32Array(PARTICLE_COUNT);
    const wobblePhase = new Float32Array(PARTICLE_COUNT);
    const wobbleSpeed = new Float32Array(PARTICLE_COUNT);
    const driftSpeed = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const x = (Math.random() - 0.5) * X_RANGE * 2;
      const y = (Math.random() - 0.5) * Y_RANGE * 2;
      const z = Z_MIN + Math.random() * (Z_MAX - Z_MIN);

      baseX[i] = x;
      positions[3 * i] = x;
      positions[3 * i + 1] = y;
      positions[3 * i + 2] = z;

      const depthFactor = 0.55 + 0.45 * ((z - Z_MIN) / (Z_MAX - Z_MIN));
      const col = Math.random() < 0.6 ? COLOR_GOLD : COLOR_CREAM;
      colors[3 * i] = col.r * depthFactor;
      colors[3 * i + 1] = col.g * depthFactor;
      colors[3 * i + 2] = col.b * depthFactor;

      sizes[i] = (1 + Math.random() * 2) * depthFactor;
      opacities[i] = 0.15 + Math.random() * 0.2;

      wobblePhase[i] = Math.random() * Math.PI * 2;
      const period = 6 + Math.random() * 4;
      wobbleSpeed[i] = (Math.PI * 2) / period;
      driftSpeed[i] = 0.02 + Math.random() * 0.03;
    }

    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(positions, 3));
    geometry.setAttribute("aColor", new BufferAttribute(colors, 3));
    geometry.setAttribute("aSize", new BufferAttribute(sizes, 1));
    geometry.setAttribute("aOpacity", new BufferAttribute(opacities, 1));

    const texture = makeCircleTexture();

    const material = new ShaderMaterial({
      uniforms: {
        uMap: { value: texture },
        uPixelRatio: { value: renderer.getPixelRatio() }
      },
      vertexShader: `
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aOpacity;
        varying vec3 vColor;
        varying float vOpacity;
        uniform float uPixelRatio;
        void main() {
          vColor = aColor;
          vOpacity = aOpacity;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = aSize * uPixelRatio * (300.0 / -mvPosition.z);
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        varying vec3 vColor;
        varying float vOpacity;
        void main() {
          vec4 tex = texture2D(uMap, gl_PointCoord);
          gl_FragColor = vec4(vColor, tex.a * vOpacity);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending
    });

    const points = new Points(geometry, material);
    scene.add(points);

    const posAttr = geometry.attributes.position;

    let rafId = null;
    let visible = true;
    let pageActive = !document.hidden;
    let lastTime = performance.now();
    let elapsed = 0;

    const drawOnce = () => renderer.render(scene, camera);

    const shouldAnimate = () => visible && pageActive && !prefersReduced;

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId !== null || !shouldAnimate()) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const tick = (now) => {
      rafId = null;
      if (!shouldAnimate()) return;
      const delta = now - lastTime;
      if (delta < FRAME_MS) {
        startLoop();
        return;
      }
      lastTime = now - (delta % FRAME_MS);
      const dt = delta / 1000;
      elapsed += dt;

      const arr = posAttr.array;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const xIdx = 3 * i;
        const yIdx = xIdx + 1;
        arr[yIdx] += driftSpeed[i] * dt * 60;
        arr[xIdx] =
          baseX[i] +
          Math.sin(elapsed * wobbleSpeed[i] + wobblePhase[i]) *
            WOBBLE_AMPLITUDE;
        if (arr[yIdx] > Y_RANGE) {
          arr[yIdx] = -Y_RANGE;
          baseX[i] = (Math.random() - 0.5) * X_RANGE * 2;
        }
      }
      posAttr.needsUpdate = true;
      renderer.render(scene, camera);
      startLoop();
    };

    if (prefersReduced) {
      drawOnce();
    } else {
      startLoop();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          visible = e.isIntersecting;
        }
        if (visible) startLoop();
        else stopLoop();
      },
      { rootMargin: "100px" }
    );
    observer.observe(container);

    const onVisibility = () => {
      pageActive = !document.hidden;
      if (pageActive) startLoop();
      else stopLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    let resizeTimer = null;
    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!container) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (w === 0 || h === 0) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (prefersReduced) drawOnce();
      }, RESIZE_DEBOUNCE_MS);
    };
    window.addEventListener("resize", onResize);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      observer.disconnect();
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        zIndex: 0,
        ...(isMobile && {
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(232,220,196,0.08) 0%, rgba(232,220,196,0.03) 35%, transparent 70%)"
        })
      }}
    />
  );
}
