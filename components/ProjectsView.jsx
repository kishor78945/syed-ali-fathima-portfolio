"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import * as THREE from "three";
import { PROJECTS } from "@/lib/data";

const EASE = [0.16, 1, 0.3, 1];
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
const mix = (a, b, t) => a + (b - a) * t;

export default function VRProjectArchive({ onClose }) {
  const count = PROJECTS.length;
  const stageRef = useRef(null);
  const targetRef = useRef(0);
  const currentRef = useRef(0);
  const activeRef = useRef(0);
  const movedRef = useRef(false);

  const [active, setActive] = useState(0);
  const [detail, setDetail] = useState(null);
  const [layout, setLayout] = useState({
    width: 1280,
    height: 720,
    isMobile: false,
    isTablet: false
  });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => {
      const width = el.clientWidth || window.innerWidth;
      const height = el.clientHeight || window.innerHeight;
      setLayout({
        width,
        height,
        isMobile: width < 720,
        isTablet: width >= 720 && width < 1024
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const goTo = useCallback(
    (i) => {
      targetRef.current = clamp(i, 0, count - 1);
    },
    [count]
  );

  useEffect(() => {
    let accum = 0;
    let cooling = false;
    let resetTimer;
    const onWheel = (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      const delta =
        Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (cooling || delta === 0) return;
      accum += delta;
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        accum = 0;
      }, 170);
      if (Math.abs(accum) > 24) {
        const dir = accum > 0 ? 1 : -1;
        accum = 0;
        cooling = true;
        setTimeout(() => {
          cooling = false;
        }, 360);
        goTo(Math.round(targetRef.current) + dir);
      }
    };
    window.addEventListener("wheel", onWheel, {
      capture: true,
      passive: false
    });
    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      clearTimeout(resetTimer);
    };
  }, [goTo]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    let down = false;
    let startX = 0;
    let start = 0;
    const dragDistance = () => (layout.isMobile ? 180 : layout.width * 0.34);

    const pointerDown = (e) => {
      down = true;
      movedRef.current = false;
      startX = e.clientX;
      start = targetRef.current;
      el.classList.add("pdv-grabbing");
      el.setPointerCapture?.(e.pointerId);
    };
    const pointerMove = (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) movedRef.current = true;
      targetRef.current = clamp(start - dx / dragDistance(), 0, count - 1);
    };
    const pointerUp = () => {
      if (!down) return;
      down = false;
      el.classList.remove("pdv-grabbing");
      targetRef.current = clamp(Math.round(targetRef.current), 0, count - 1);
    };

    el.addEventListener("pointerdown", pointerDown);
    el.addEventListener("pointermove", pointerMove);
    el.addEventListener("pointerup", pointerUp);
    el.addEventListener("pointercancel", pointerUp);
    return () => {
      el.removeEventListener("pointerdown", pointerDown);
      el.removeEventListener("pointermove", pointerMove);
      el.removeEventListener("pointerup", pointerUp);
      el.removeEventListener("pointercancel", pointerUp);
    };
  }, [count, layout.isMobile, layout.width]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (detail !== null) setDetail(null);
        else onClose?.();
      }
      if (e.key === "ArrowRight") goTo(Math.round(targetRef.current) + 1);
      if (e.key === "ArrowLeft") goTo(Math.round(targetRef.current) - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [detail, goTo, onClose]);

  const selectCard = useCallback(
    (index) => {
      if (movedRef.current) return;
      if (index === activeRef.current) setDetail(index);
      else goTo(index);
    },
    [goTo]
  );

  return (
    <motion.div
      key="projects"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="fixed inset-0 z-[60]"
    >
      <section className="project-display-vr relative h-full w-full overflow-hidden bg-black">
        <video
          className="absolute inset-0 z-0 h-full w-full object-cover opacity-[0.38]"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/ali.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.08),rgba(0,0,0,0.48)),linear-gradient(to_bottom,rgba(0,0,0,0.15),rgba(0,0,0,0.62))]" />

        <div
          ref={stageRef}
          className="pdv-stage pdv-grab absolute inset-0 z-[2] select-none"
        >
          <Canvas
            className="pdv-canvas"
            dpr={[1, 1.65]}
            camera={{
              fov: layout.isMobile ? 44 : 40,
              position: [0, 0, 8],
              near: 0.1,
              far: 40
            }}
            gl={{ alpha: true, antialias: true }}
            onCreated={({ gl, scene }) => {
              gl.setClearColor(0x000000, 0);
              scene.background = null;
            }}
          >
            <SpatialArchiveScene
              activeRef={activeRef}
              currentRef={currentRef}
              layout={layout}
              onActiveChange={setActive}
              onCardSelect={selectCard}
              targetRef={targetRef}
            />
          </Canvas>
        </div>

        <div className="pointer-events-none absolute inset-0 z-[5]">
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-9">
            <div className="flex items-end gap-2.5">
              {PROJECTS.map((_, i) => {
                const on = i === active;
                return (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    aria-label={`Go to record ${i + 1}`}
                    aria-current={on ? "page" : undefined}
                    className="pdv-mini-button pointer-events-auto flex h-5 items-end"
                  >
                    <span
                      className="pdv-mini-dot block transition-all duration-500 ease-out"
                      style={{
                        height: on ? 17 : 7,
                        width: on ? 3 : 1,
                        background: on
                          ? "var(--project-line-gold)"
                          : "rgba(112,128,119,0.42)",
                        boxShadow: on
                          ? "0 0 16px rgba(139,118,80,0.55)"
                          : "none"
                      }}
                    />
                  </button>
                );
              })}
            </div>
            <span className="pdv-index">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(count).padStart(2, "0")}
            </span>
          </div>

          <p className="pdv-help">
            {"Drag \u2022 Scroll \u2022 Arrows to Traverse"}
          </p>
        </div>

        <AnimatePresence>
          {detail !== null && (
            <ProjectDetailModal
              project={PROJECTS[detail]}
              onClose={() => setDetail(null)}
            />
          )}
        </AnimatePresence>
      </section>
    </motion.div>
  );
}

function SpatialArchiveScene({
  activeRef,
  currentRef,
  layout,
  onActiveChange,
  onCardSelect,
  targetRef
}) {
  const activeFrameRef = useRef(0);

  useFrame((state, delta) => {
    const speed = layout.isMobile ? 5.8 : 4.2;
    currentRef.current = THREE.MathUtils.damp(
      currentRef.current,
      targetRef.current,
      speed,
      delta
    );
    if (Math.abs(currentRef.current - targetRef.current) < 0.001) {
      currentRef.current = targetRef.current;
    }
    const next = clamp(Math.round(currentRef.current), 0, PROJECTS.length - 1);
    if (next !== activeFrameRef.current) {
      activeFrameRef.current = next;
      activeRef.current = next;
      onActiveChange(next);
    }
    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      (targetRef.current - currentRef.current) * -0.28,
      3,
      delta
    );
    state.camera.lookAt(0, 0, -1.4);
  });

  return (
    <>
      <fog attach="fog" args={["#030607", 5, 16]} />
      <ambientLight intensity={0.58} />
      <directionalLight position={[0, 4, 7]} intensity={1.4} color="#dfeae0" />
      <pointLight position={[-5, 1.8, 1.2]} intensity={2.2} color="#8b7650" />
      <pointLight position={[5, -0.8, -6]} intensity={1.2} color="#708077" />

      <ArchiveParticles />
      <ArchiveFloor layout={layout} />
      <group position={[0, 0.05, 0]}>
        {PROJECTS.map((project, index) => (
          <SpatialProjectCard
            key={project.id}
            currentRef={currentRef}
            index={index}
            layout={layout}
            onSelect={onCardSelect}
            project={project}
          />
        ))}
      </group>
    </>
  );
}

function SpatialProjectCard({ currentRef, index, layout, onSelect, project }) {
  const group = useRef(null);
  const glass = useRef(null);
  const halo = useRef(null);
  const html = useRef(null);
  const cta = useRef(null);
  const cardW = layout.isMobile ? 2.7 : layout.isTablet ? 3.05 : 3.35;
  const cardH = layout.isMobile ? 3.72 : layout.isTablet ? 4.16 : 4.55;

  const geometry = useMemo(() => makeCardGeometry(cardW, cardH), [cardW, cardH]);
  const border = useMemo(() => makeCardBorder(cardW, cardH), [cardW, cardH]);
  const traceA = useMemo(
    () => [
      [-cardW * 0.38, cardH * 0.34, 0.035],
      [cardW * 0.22, -cardH * 0.18, 0.035]
    ],
    [cardH, cardW]
  );
  const traceB = useMemo(
    () => [
      [cardW * 0.1, cardH * 0.42, 0.035],
      [cardW * 0.42, -cardH * 0.38, 0.035]
    ],
    [cardH, cardW]
  );

  useFrame((_, delta) => {
    const off = index - currentRef.current;
    const pose = getCardPose(off, layout);
    group.current.position.lerp(pose.position, 1 - Math.exp(-5.2 * delta));
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      pose.rotationY,
      5,
      delta
    );
    const s = THREE.MathUtils.damp(group.current.scale.x, pose.scale, 5, delta);
    group.current.scale.setScalar(s);

    glass.current.opacity = THREE.MathUtils.damp(
      glass.current.opacity,
      pose.opacity * 0.86,
      5,
      delta
    );
    halo.current.opacity = THREE.MathUtils.damp(
      halo.current.opacity,
      pose.opacity * 0.18,
      5,
      delta
    );
    if (html.current) {
      const isActive = Math.abs(off) < 0.64;
      html.current.style.opacity = String(Math.max(pose.opacity, 0.1));
      html.current.style.filter = `brightness(${mix(0.65, 1.08, pose.opacity)})`;
      html.current.style.pointerEvents = isActive ? "auto" : "none";
      html.current.dataset.active = isActive ? "true" : "false";
      if (cta.current) {
        cta.current.disabled = !isActive;
        cta.current.tabIndex = isActive ? 0 : -1;
      }
    }
    group.current.visible = pose.opacity > 0.025;
  });

  return (
    <group ref={group} onClick={(e) => {
      e.stopPropagation();
      onSelect(index);
    }}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          ref={glass}
          color="#24352f"
          emissive="#263d34"
          emissiveIntensity={0.18}
          metalness={0.05}
          opacity={0.72}
          roughness={0.55}
          side={THREE.DoubleSide}
          transparent
          transmission={0.18}
        />
      </mesh>
      <mesh position={[0, 0, -0.018]} scale={[1.04, 1.035, 1]}>
        <planeGeometry args={[cardW, cardH]} />
        <meshBasicMaterial
          ref={halo}
          color="#8b7650"
          opacity={0.12}
          transparent
          depthWrite={false}
        />
      </mesh>
      <Line
        points={border}
        color="#8b7650"
        lineWidth={1}
        opacity={0.46}
        transparent
      />
      <Line
        points={traceA}
        color="#8b7650"
        lineWidth={1}
        opacity={0.2}
        transparent
      />
      <Line
        points={traceB}
        color="#708077"
        lineWidth={1}
        opacity={0.18}
        transparent
      />
      <Html
        center
        transform
        position={[0, 0, 0.055]}
        scale={cardW / 8.1}
        zIndexRange={[20, 0]}
      >
        <div
          ref={html}
          className="r3f-project-card-html"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(index);
          }}
        >
          <div className="r3f-card-grid" />
          <div className="r3f-card-top">
            <span>{project.id}</span>
            <span>{project.year}</span>
          </div>
          <div className="r3f-card-body">
            <p className="r3f-card-classification">{project.classification}</p>
            <h3>{project.title}</h3>
            <p className="r3f-card-emotion">{project.emotion}</p>
            <div className="r3f-card-tags">
              {project.tools.slice(0, 3).map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
            <button
              ref={cta}
              type="button"
              className="r3f-card-open-case"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(index);
              }}
            >
              Open Case File
            </button>
          </div>
        </div>
      </Html>
    </group>
  );
}

function ArchiveParticles() {
  const points = useMemo(() => {
    const count = 520;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 2] = -Math.random() * 16 + 2;
    }
    return positions;
  }, []);

  const ref = useRef(null);
  useFrame((state) => {
    ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.08) * 0.05;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.18) * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={points}
          count={points.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#dfeae0"
        opacity={0.24}
        size={0.018}
        sizeAttenuation
        transparent
      />
    </points>
  );
}

function ArchiveFloor({ layout }) {
  const lines = useMemo(() => {
    const result = [];
    const width = layout.isMobile ? 8 : 18;
    const zStart = -1.8;
    const zEnd = layout.isMobile ? -12 : -16;
    for (let x = -width; x <= width; x += 1.2) {
      result.push([
        [x, -2.85, zStart],
        [x, -2.85, zEnd]
      ]);
    }
    for (let z = zStart; z >= zEnd; z -= 1.1) {
      result.push([
        [-width, -2.85, z],
        [width, -2.85, z]
      ]);
    }
    return result;
  }, [layout.isMobile]);

  return (
    <group>
      {lines.map((points, i) => (
        <Line
          key={i}
          points={points}
          color={i % 3 === 0 ? "#8b7650" : "#31433b"}
          lineWidth={1}
          opacity={i % 3 === 0 ? 0.18 : 0.13}
          transparent
        />
      ))}
      <mesh position={[0, -2.88, -8.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[layout.isMobile ? 9 : 20, 16]} />
        <meshBasicMaterial
          color="#08100d"
          opacity={0.38}
          transparent
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function ProjectDetailModal({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="absolute inset-0 z-40 flex items-center justify-center p-5"
      style={{
        background: "rgba(3,6,7,0.78)",
        backdropFilter: "blur(10px)"
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 22, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 16, opacity: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[86vh] w-full max-w-3xl overflow-y-auto"
        style={{
          background:
            "linear-gradient(160deg, var(--project-card-mid) 0%, var(--project-deep-black) 100%)",
          border: "1px solid rgba(139,118,80,0.35)",
          color: "var(--project-text-main)"
        }}
      >
        <div className="p-7 md:p-10">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p
                className="font-mono text-[10px] uppercase"
                style={{
                  color: "var(--project-line-gold)",
                  letterSpacing: "0.24em"
                }}
              >
                {project.classification} {"\u00b7"} {project.year}
              </p>
              <h3
                className="font-display mt-3 text-3xl font-light md:text-5xl"
                style={{ color: "var(--project-text-main)" }}
              >
                {project.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="shrink-0 font-mono text-[10px] uppercase"
              style={{
                color: "var(--project-text-muted)",
                letterSpacing: "0.24em"
              }}
              aria-label="Close record"
            >
              Close
            </button>
          </div>

          <p
            className="font-display mt-5 text-lg italic"
            style={{ color: "var(--project-text-muted)" }}
          >
            {project.emotion}
          </p>
          <p
            className="mt-5 leading-relaxed"
            style={{ color: "var(--project-text-main)" }}
          >
            {project.summary}
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="px-2.5 py-1 font-mono text-[10px] uppercase"
                style={{
                  color: "var(--project-text-main)",
                  border: "1px solid rgba(112,128,119,0.4)",
                  letterSpacing: "0.16em"
                }}
              >
                {tool}
              </span>
            ))}
          </div>

          <div
            className="mt-8 space-y-4 pl-5"
            style={{ borderLeft: "1px solid rgba(139,118,80,0.4)" }}
          >
            {project.case.map((note, i) => (
              <p
                key={i}
                className="text-sm leading-relaxed md:text-base"
                style={{ color: "var(--project-text-muted)" }}
              >
                <span
                  className="font-mono text-[10px]"
                  style={{ color: "var(--project-line-gold)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>{" "}
                {note}
              </p>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function getCardPose(offset, layout) {
  const sign = Math.sign(offset);
  const amount = Math.abs(offset);
  const mobile = layout.isMobile;
  const tablet = layout.isTablet;
  const near = mobile
    ? { x: 2.95, y: -0.08, z: -3.6, r: 0.22, s: 0.7, o: 0.18 }
    : tablet
      ? { x: 3.75, y: -0.12, z: -4.8, r: 0.34, s: 0.72, o: 0.28 }
      : { x: 4.8, y: -0.15, z: -5.5, r: 0.45, s: 0.72, o: 0.35 };
  const far = mobile
    ? { x: 4.7, y: -0.2, z: -7.1, r: 0.38, s: 0.48, o: 0.04 }
    : tablet
      ? { x: 6.2, y: -0.26, z: -8.4, r: 0.58, s: 0.5, o: 0.08 }
      : { x: 8, y: -0.3, z: -10, r: 0.75, s: 0.5, o: 0.12 };

  if (amount < 1) {
    return {
      position: new THREE.Vector3(
        sign * mix(0, near.x, amount),
        mix(0, near.y, amount),
        mix(0, near.z, amount)
      ),
      rotationY: -sign * mix(0, near.r, amount),
      scale: mix(1, near.s, amount),
      opacity: mix(1, near.o, amount)
    };
  }

  const t = clamp(amount - 1, 0, 1);
  const extra = Math.max(amount - 2, 0);
  return {
    position: new THREE.Vector3(
      sign * (mix(near.x, far.x, t) + extra * 1.1),
      mix(near.y, far.y, t) - extra * 0.08,
      mix(near.z, far.z, t) - extra * 1.7
    ),
    rotationY: -sign * mix(near.r, far.r, t),
    scale: Math.max(mix(near.s, far.s, t) - extra * 0.05, 0.34),
    opacity: Math.max(mix(near.o, far.o, t) - extra * 0.03, 0.025)
  };
}

function makeCardGeometry(width, height) {
  const cut = width * 0.07;
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, -height / 2 + cut);
  shape.lineTo(-width / 2 + cut, -height / 2);
  shape.lineTo(width / 2, -height / 2);
  shape.lineTo(width / 2, height / 2 - cut);
  shape.lineTo(width / 2 - cut, height / 2);
  shape.lineTo(-width / 2, height / 2);
  shape.lineTo(-width / 2, -height / 2 + cut);
  const geometry = new THREE.ShapeGeometry(shape);
  geometry.computeVertexNormals();
  return geometry;
}

function makeCardBorder(width, height) {
  const cut = width * 0.07;
  return [
    [-width / 2, -height / 2 + cut, 0.045],
    [-width / 2 + cut, -height / 2, 0.045],
    [width / 2, -height / 2, 0.045],
    [width / 2, height / 2 - cut, 0.045],
    [width / 2 - cut, height / 2, 0.045],
    [-width / 2, height / 2, 0.045],
    [-width / 2, -height / 2 + cut, 0.045]
  ];
}
