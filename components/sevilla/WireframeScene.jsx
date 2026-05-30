"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Ambient low-poly scene, isolated to the Sevilla layer.
 * One renderer, low geometry, paused when offscreen or tab hidden,
 * static single frame under prefers-reduced-motion. Disposes fully.
 *
 * Geometry budget: 48x48 wireframe plane (~2.4k verts, recomputed per
 * frame with cheap trig) plus a ~2.5k point gold form. Targets 60fps
 * on mid laptops; DPR is capped at 2.
 */
export default function WireframeScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const BG = 0x070709;
    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(BG, 0.082);

    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 200);
    camera.position.set(0, 1.25, 7.2);
    camera.lookAt(0, -0.35, 0);

    // ---- wireframe terrain (cool blue-grey) ----
    // Reduced from 48² (2.4k verts × 3 trig calls/frame) to 32² (~1.1k verts)
    // — the wireframe still reads as dense at low fog opacity but per-frame
    // CPU cost drops by ~55%.
    const SEG = 32;
    const SIZE = 64;
    const terrainGeo = new THREE.PlaneGeometry(SIZE, SIZE, SEG, SEG);
    terrainGeo.rotateX(-Math.PI / 2);
    const basePos = terrainGeo.attributes.position.array.slice();
    const terrain = new THREE.Mesh(
      terrainGeo,
      new THREE.MeshBasicMaterial({
        color: 0x3a4750,
        wireframe: true,
        transparent: true,
        opacity: 0.5,
        fog: true
      })
    );
    terrain.position.y = -3.1;
    scene.add(terrain);

    // ---- gold abstract form (the only non-neutral element) ----
    const group = new THREE.Group();
    const formGeo = new THREE.IcosahedronGeometry(1.55, 4);
    const points = new THREE.Points(
      formGeo,
      new THREE.PointsMaterial({
        color: 0xe8a53a,
        size: 0.034,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.58, 1),
      new THREE.MeshBasicMaterial({
        color: 0xf5c56b,
        wireframe: true,
        transparent: true,
        opacity: 0.12
      })
    );
    group.add(points, shell);
    group.position.y = -0.15;
    scene.add(group);

    // ---- sizing ----
    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // ---- ambient animation (slow, ease-out feel, no spring) ----
    const pos = terrainGeo.attributes.position;
    const drawTerrain = (t) => {
      for (let i = 0; i < pos.count; i++) {
        const x = basePos[i * 3];
        const z = basePos[i * 3 + 2];
        const h =
          Math.sin(x * 0.28 + t) * 1.15 +
          Math.cos(z * 0.22 - t * 0.8) * 0.95 +
          Math.sin((x + z) * 0.14 + t * 0.5) * 0.55;
        pos.array[i * 3 + 1] = h;
      }
      pos.needsUpdate = true;
    };

    const clock = new THREE.Clock();
    let raf = 0;
    let running = false;

    const renderFrame = () => {
      const t = clock.getElapsedTime();
      drawTerrain(t * 0.32);
      group.rotation.y = t * 0.16;
      group.rotation.x = Math.sin(t * 0.12) * 0.18;
      camera.position.x = Math.sin(t * 0.06) * 0.5;
      camera.lookAt(0, -0.35, 0);
      renderer.render(scene, camera);
    };

    const loop = () => {
      renderFrame();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduced) return;
      running = true;
      clock.start();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    // first paint (also the only paint under reduced motion)
    drawTerrain(0);
    renderer.render(scene, camera);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) start();
        else stop();
      },
      { threshold: 0.05 }
    );
    io.observe(mount);

    const onVis = () => {
      if (document.hidden) stop();
      else io.takeRecords(), start();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) o.material.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 h-full w-full" />;
}
