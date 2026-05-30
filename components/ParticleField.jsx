"use client";

import { useEffect, useRef } from "react";

export default function ParticleField({
  density = 0.00012,
  speed = 0.18,
  color = "rgba(207, 229, 214, 0.55)",
  className = ""
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Skip entirely when the user prefers reduced motion — paint nothing.
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const ctx = canvas.getContext("2d");

    let particles = [];
    let raf = 0;
    let running = true;
    let width = 0;
    let height = 0;
    // Cap DPR at 1.5: dust-style particles don't visibly benefit beyond that.
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);

    const baseColor = color.replace(/[\d.]+\)$/g, "ALPHA)");

    const spawn = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.4 + Math.random() * 1.6,
      vx: (Math.random() - 0.5) * speed,
      vy: -0.05 - Math.random() * speed,
      a: 0.15 + Math.random() * 0.55,
      twinkle: Math.random() * Math.PI * 2
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(120, Math.max(20, Math.floor(width * height * density)));
      particles = new Array(count).fill(0).map(() => spawn());
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.twinkle += 0.02;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const alpha = p.a * (0.7 + Math.sin(p.twinkle) * 0.3);
        ctx.beginPath();
        ctx.fillStyle = baseColor.replace("ALPHA", alpha.toFixed(3));
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      if (!running) return;
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    raf = requestAnimationFrame(tick);

    const onResize = () => resize();
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      cancelAnimationFrame(raf);
    };
  }, [density, speed, color]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
