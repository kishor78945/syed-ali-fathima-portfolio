"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

/* ------------------------------------------------------------------ */
/*  ArchiveDepthBackground                                             */
/*  Lightweight raw-three.js spatial depth field for the Archives page */
/*  only: low-density ivory dust, faint                                */
/*  brass wireframes, gentle mouse parallax. No postprocessing, no     */
/*  shadows, no textures. Static CSS fallback on mobile / reduced      */
/*  motion / no-WebGL.                                                 */
/* ------------------------------------------------------------------ */

const STATIC_FALLBACK =
  "radial-gradient(ellipse at 50% 30%, rgba(143,175,145,0.10), transparent 55%)," +
  "radial-gradient(ellipse at 80% 80%, rgba(192,166,106,0.06), transparent 50%)," +
  "linear-gradient(180deg, #050807 0%, #04060500 60%)";

export default function ArchiveDepthBackground() {
  const reduceMotion = useReducedMotion();
  const mountRef = useRef(null);
  const [useStatic, setUseStatic] = useState(true);

  useEffect(() => {
    const isMobile =
      typeof window !== "undefined" && window.innerWidth < 768;
    if (reduceMotion || isMobile) {
      setUseStatic(true);
      return undefined;
    }

    let disposed = false;
    let cleanup = () => {};

    // Lazy-load three only on the Archives route (route-split chunk).
    import("three")
      .then((THREE) => {
        if (disposed) return;
        const mount = mountRef.current;
        if (!mount) return;

        let renderer;
        try {
          renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: false,
            powerPreference: "low-power"
          });
        } catch (err) {
          setUseStatic(true);
          return;
        }

        const width = mount.clientWidth || window.innerWidth;
        const height = mount.clientHeight || window.innerHeight;

        // Cap DPR tightly — dust + grid look the same at 1.25 as at 1.5
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
        renderer.setSize(width, height);
        renderer.setClearColor(0x000000, 0);
        renderer.domElement.style.pointerEvents = "none";
        mount.appendChild(renderer.domElement);
        setUseStatic(false);

        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x050807, 0.05);

        const camera = new THREE.PerspectiveCamera(
          55,
          width / height,
          0.1,
          120
        );
        const baseCam = { x: 0, y: 1.5, z: 7.5 };
        camera.position.set(baseCam.x, baseCam.y, baseCam.z);
        camera.lookAt(0, 0.4, -6);

        // Receding moss grid floor intentionally removed — the perspective
        // floor lines read as a visible grid at the bottom of the page. The
        // dust, brass wireframes, fog, and glow keep the atmospheric depth.

        // ---- low-density ivory dust (further reduced for FPS budget)
        const COUNT = 90;
        const positions = new Float32Array(COUNT * 3);
        for (let i = 0; i < COUNT; i += 1) {
          positions[i * 3] = (Math.random() - 0.5) * 30;
          positions[i * 3 + 1] = Math.random() * 11 - 2;
          positions[i * 3 + 2] = Math.random() * -28 + 4;
        }
        const dustGeo = new THREE.BufferGeometry();
        dustGeo.setAttribute(
          "position",
          new THREE.BufferAttribute(positions, 3)
        );
        const dustMat = new THREE.PointsMaterial({
          color: 0xf3ebdd,
          size: 0.045,
          transparent: true,
          opacity: 0.35,
          sizeAttenuation: true,
          depthWrite: false
        });
        const dust = new THREE.Points(dustGeo, dustMat);
        scene.add(dust);

        // ---- faint brass architectural wireframes
        const wireMat = new THREE.LineBasicMaterial({
          color: 0xc0a66a,
          transparent: true,
          opacity: 0.18,
          depthWrite: false
        });
        const boxGeo = new THREE.BoxGeometry(4, 3, 4);
        const edgeGeo = new THREE.EdgesGeometry(boxGeo);
        const frames = [];
        const framePlacement = [
          { x: -8, y: 0.5, z: -14 },
          { x: 8, y: 1.0, z: -19 }
        ];
        framePlacement.forEach((p) => {
          const frame = new THREE.LineSegments(edgeGeo, wireMat);
          frame.position.set(p.x, p.y, p.z);
          frame.rotation.y = Math.random() * Math.PI;
          scene.add(frame);
          frames.push(frame);
        });

        // ---- interaction + loop (rAF-throttled pointer so we don't read
        // pointermove at native rate — that flooded the main thread on
        // high-Hz mice/trackpads)
        const mouse = { x: 0, y: 0 };
        let pointerScheduled = false;
        let pendingX = 0;
        let pendingY = 0;
        const onPointer = (event) => {
          pendingX = (event.clientX / window.innerWidth) * 2 - 1;
          pendingY = (event.clientY / window.innerHeight) * 2 - 1;
          if (pointerScheduled) return;
          pointerScheduled = true;
          requestAnimationFrame(() => {
            mouse.x = pendingX;
            mouse.y = pendingY;
            pointerScheduled = false;
          });
        };
        window.addEventListener("pointermove", onPointer, { passive: true });

        const onResize = () => {
          const w = mount.clientWidth || window.innerWidth;
          const h = mount.clientHeight || window.innerHeight;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener("resize", onResize);

        let raf = 0;
        let last = performance.now();
        let elapsed = 0;
        let running = true;

        const renderFrame = () => {
          renderer.render(scene, camera);
        };

        // Update the dust buffer at ~30Hz instead of every frame — visually
        // identical for slow-moving particles, half the GPU upload cost.
        let dustAccum = 0;
        const DUST_INTERVAL = 1 / 30;

        const tick = () => {
          if (!running) return;
          const now = performance.now();
          const dt = Math.min((now - last) / 1000, 0.05);
          last = now;
          elapsed += dt;

          // dust slow rise + gentle rotation
          dust.rotation.y += dt * 0.02;
          dustAccum += dt;
          if (dustAccum >= DUST_INTERVAL) {
            const arr = dustGeo.attributes.position.array;
            const step = dustAccum * 0.12;
            for (let i = 1; i < arr.length; i += 3) {
              arr[i] += step;
              if (arr[i] > 9) arr[i] = -2;
            }
            dustGeo.attributes.position.needsUpdate = true;
            dustAccum = 0;
          }

          for (let i = 0; i < frames.length; i += 1) {
            frames[i].rotation.y += dt * (0.04 + i * 0.012);
          }

          // mouse parallax with lerp + slow ambient sway
          const targetX = baseCam.x + mouse.x * 1.1 + Math.sin(elapsed * 0.1) * 0.3;
          const targetY = baseCam.y - mouse.y * 0.5;
          camera.position.x += (targetX - camera.position.x) * 0.04;
          camera.position.y += (targetY - camera.position.y) * 0.04;
          camera.lookAt(0, 0.4, -6);

          renderFrame();
          raf = window.requestAnimationFrame(tick);
        };
        raf = window.requestAnimationFrame(tick);

        const onVisibility = () => {
          if (document.hidden) {
            running = false;
            window.cancelAnimationFrame(raf);
          } else if (!running) {
            running = true;
            last = performance.now();
            raf = window.requestAnimationFrame(tick);
          }
        };
        document.addEventListener("visibilitychange", onVisibility);

        cleanup = () => {
          running = false;
          window.cancelAnimationFrame(raf);
          window.removeEventListener("pointermove", onPointer);
          window.removeEventListener("resize", onResize);
          document.removeEventListener("visibilitychange", onVisibility);
          scene.remove(dust, ...frames);
          dustGeo.dispose();
          dustMat.dispose();
          boxGeo.dispose();
          edgeGeo.dispose();
          wireMat.dispose();
          renderer.dispose();
          if (renderer.domElement.parentNode === mount) {
            mount.removeChild(renderer.domElement);
          }
        };
      })
      .catch(() => setUseStatic(true));

    return () => {
      disposed = true;
      cleanup();
    };
  }, [reduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        ref={mountRef}
        className="absolute inset-0"
        style={useStatic ? { background: STATIC_FALLBACK } : undefined}
      />
      {/* soft vignette so the field never competes with card text */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(5,8,7,0.6) 82%, rgba(4,6,5,0.85) 100%)"
        }}
      />
    </div>
  );
}
