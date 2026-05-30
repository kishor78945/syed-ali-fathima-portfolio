"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { normalizeText } from "@/lib/archive";

/**
 * Spatial archive gallery — a 3D constellation of compact project records
 * rendered through R3F + Drei <Html transform>. Adapted to the dark moss /
 * antique brass archive aesthetic of the site (no starfield, no bright
 * galaxy visuals).
 *
 * Why R3F here (different from before):
 *   - Cards live at different X/Y/Z in real 3D space, not on a flat
 *     carousel. Drei <Html transform> gives each card real perspective
 *     scaling so receding records actually look smaller.
 *   - OrbitControls (rotate-only, no zoom, no pan) gives the user a
 *     "look around the archive chamber" interaction.
 *
 * Interaction:
 *   - Drag anywhere in the empty space to rotate the view.
 *   - Mouse wheel is ignored (zoom disabled).
 *   - DOM card content (Open Case File link) is fully clickable.
 *   - Click a card to focus it (subtle brass glow + brighter border).
 *
 * Mobile (max-width: 767px OR coarse pointer):
 *   - Skip the R3F canvas entirely.
 *   - Render the real records as a horizontal scroll-snap strip.
 *
 * Props:
 *   projects:    Array of project records.
 *   sectorImage: String. Sector-level cover image used as fallback
 *                when a project has no individual visuals[].
 *   sectorName:  String. Used for the carousel aria-label only.
 */

const TOTAL_SLOTS = 6;

// Each slot has a 3D position + slight rotation so cards feel scattered
// in the chamber rather than gridded. Real records take the first N
// slots (front of the camera); ghost cards fill the remaining slots
// further back for atmospheric depth.
const CARD_SLOTS = [
  { position: [-2.3, 0.4, 0], rotation: [0, 0.14, -0.04] },
  { position: [2.4, -0.15, -1.0], rotation: [-0.04, -0.16, 0.04] },
  { position: [-1.4, 1.55, -2.3], rotation: [0.05, 0.1, 0.02] },
  { position: [1.6, 1.35, -2.85], rotation: [-0.03, -0.14, -0.02] },
  { position: [0.05, -1.6, -1.9], rotation: [0.06, 0.0, -0.04] },
  { position: [-3.15, -0.9, -3.1], rotation: [-0.04, 0.16, 0.03] }
];

const RESIDENTIAL_TOTAL_SLOTS = 6;
const RESIDENTIAL_DISTANCE_FACTOR = 1.55;
const RESIDENTIAL_PARTICLE_COUNT = 200;
const RESIDENTIAL_MOBILE_PARTICLE_COUNT = 56;

// First 2 slots = real project cards (foreground).
// Remaining 4 slots = subtle ghost cards (background only, z << 0).
const RESIDENTIAL_CARD_SLOTS = [
  { position: [-1.65, 0.12, 0], rotation: [0, 0.16, -0.035], scale: 1 },
  { position: [1.65, -0.02, -0.25], rotation: [0, -0.16, 0.035], scale: 0.96 },
  { position: [-3.2, 1.1, -1.8], rotation: [0, 0.25, -0.04], scale: 0.68 },
  { position: [3.2, 1.0, -2.0], rotation: [0, -0.25, 0.04], scale: 0.68 },
  { position: [0, 1.35, -2.4], rotation: [0, 0.05, 0], scale: 0.58 },
  { position: [-0.4, -1.15, -2.2], rotation: [0, -0.08, 0.02], scale: 0.55 }
];

const GHOST_LABELS = [
  "Visual record pending",
  "Archive slot",
  "Record encrypted",
  "Intake queue",
  "Sealed dossier"
];

const PREVIEW_TRANSITION = {
  duration: 0.58,
  ease: [0.22, 1, 0.36, 1]
};

function createSeededRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

function useMobileFallback() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const query = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);
  return isMobile;
}

/* --------- DOM card components rendered via Drei <Html> --------- */

function ProjectRecord({
  project,
  sectorImage,
  selected,
  onSelect,
  showTools = false,
  interactive = true,
  layoutId,
  previewState
}) {
  const firstVisual = project.visuals?.[0];
  const previewImage =
    (firstVisual && typeof firstVisual === "object"
      ? firstVisual.src
      : firstVisual) ?? sectorImage;
  const ctaLabel = interactive ? "Open Case File" : "Preview Record";
  const ctaContent = (
    <>
      <span className="archive-spatial-record__cta-rule" />
      {ctaLabel}
      <span aria-hidden="true" className="archive-spatial-record__cta-arrow">
        →
      </span>
    </>
  );

  return (
    <motion.article
      layoutId={layoutId}
      transition={PREVIEW_TRANSITION}
      className={clsx(
        "archive-spatial-record",
        selected && "archive-spatial-record--selected",
        !interactive && "archive-spatial-record--visual-only",
        previewState === "active" && "archive-spatial-record--preview-active",
        previewState === "dimmed" && "archive-spatial-record--preview-dimmed"
      )}
      onPointerDown={
        interactive ? (event) => event.stopPropagation() : undefined
      }
      onClick={
        interactive
          ? (event) => {
              event.stopPropagation();
              onSelect?.(project.id);
            }
          : undefined
      }
    >
      <div className="archive-spatial-record__cover">
        {previewImage ? (
          <Image
            alt=""
            aria-hidden="true"
            className="archive-spatial-record__cover-img"
            draggable={false}
            fill
            sizes="(max-width: 767px) 82vw, 260px"
            src={previewImage}
          />
        ) : (
          <div className="archive-spatial-record__blueprint" aria-hidden="true" />
        )}
        <div
          aria-hidden="true"
          className="archive-spatial-record__cover-overlay"
        />
        <span
          aria-hidden="true"
          className="archive-spatial-record__bracket archive-spatial-record__bracket--tl"
        />
        <span
          aria-hidden="true"
          className="archive-spatial-record__bracket archive-spatial-record__bracket--tr"
        />
        <span
          aria-hidden="true"
          className="archive-spatial-record__bracket archive-spatial-record__bracket--bl"
        />
        <span
          aria-hidden="true"
          className="archive-spatial-record__bracket archive-spatial-record__bracket--br"
        />
      </div>

      <div className="archive-spatial-record__body">
        <div className="archive-spatial-record__meta">
          <span>{project.id}</span>
          <span>{project.year}</span>
        </div>

        <h3 className="archive-spatial-record__title">{project.title}</h3>

        <p className="archive-spatial-record__classification">
          {normalizeText(project.classification)}
        </p>

        {showTools && project.tools?.length ? (
          <div className="archive-spatial-record__tools" aria-label="Tools">
            {project.tools.slice(0, 3).map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        ) : null}

        {interactive ? (
          <Link
            aria-label={`Open case file for ${project.title}`}
            className="archive-spatial-record__cta"
            href={`/projects/${project.slug}`}
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => event.stopPropagation()}
          >
            {ctaContent}
          </Link>
        ) : (
          <span
            aria-hidden="true"
            className="archive-spatial-record__cta archive-spatial-record__cta--visual"
          >
            {ctaContent}
          </span>
        )}
      </div>
    </motion.article>
  );
}

function GhostRecord({ label, residential = false }) {
  return (
    <article
      aria-hidden="true"
      className="archive-spatial-record archive-spatial-record--ghost"
    >
      <div className="archive-spatial-record__cover">
        <div className="archive-spatial-record__blueprint" />
      </div>
      <div className="archive-spatial-record__body">
        <div className="archive-spatial-record__meta">
          <span>{residential ? "Archive slot" : "·· ··"}</span>
          <span>{residential ? "Pending" : "—"}</span>
        </div>
        <h3 className="archive-spatial-record__title archive-spatial-record__title--ghost">
          {residential ? "Archive slot" : label}
        </h3>
        <p className="archive-spatial-record__classification">
          {residential ? "Visual record pending" : "Awaiting transmission"}
        </p>
      </div>
    </article>
  );
}

function ResidentialCardHitbox({ project, slot, onPreview }) {
  const pointerStartRef = useRef(null);

  const rememberPointerStart = (event) => {
    event.stopPropagation();
    pointerStartRef.current = {
      x: event.clientX,
      y: event.clientY
    };
  };

  const isIntentionalClick = (event) => {
    const start = pointerStartRef.current;
    if (!start) return true;
    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    return Math.hypot(deltaX, deltaY) < 6;
  };

  const handleCardClick = (event) => {
    event.stopPropagation();
    if (!isIntentionalClick(event)) return;
    onPreview?.();
  };

  return (
    <Html
      center
      occlude={false}
      position={slot.position}
      style={{ pointerEvents: "auto" }}
      zIndexRange={[100, 50]}
    >
      <div
        aria-label={`Focus ${project.title}`}
        className="archive-spatial-hitbox"
        onClick={handleCardClick}
        onPointerDown={rememberPointerStart}
        role="button"
        style={{ "--hitbox-rotate": `${slot.rotation[2]}rad` }}
        tabIndex={-1}
      >
        <span aria-hidden="true" className="archive-spatial-hitbox__cta" />
      </div>
    </Html>
  );
}

function ArchiveProjectPreviewModal({
  projects,
  sectorImage,
  selectedIndex,
  onClose,
  onNext,
  onPrev
}) {
  const project = projects[selectedIndex];
  const firstVisual = project?.visuals?.[0];
  const previewImage =
    (firstVisual && typeof firstVisual === "object"
      ? firstVisual.src
      : firstVisual) ?? sectorImage;
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
      if (event.key === "ArrowRight") {
        onNext?.();
      }
      if (event.key === "ArrowLeft") {
        onPrev?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onNext, onPrev, project]);

  useEffect(() => {
    if (!project) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [project]);

  if (!project) return null;

  const description =
    project.previewSummary ?? project.summary ?? project.designIntent ?? "";

  return (
    <motion.div
      aria-modal="true"
      className="archive-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
      role="dialog"
      transition={{ duration: shouldReduceMotion ? 0 : 0.28 }}
    >
      <motion.article
        className="archive-preview-modal"
        layoutId={`archive-card-${project.id}`}
        transition={shouldReduceMotion ? { duration: 0 } : PREVIEW_TRANSITION}
      >
        <button
          aria-label="Close preview"
          className="archive-modal-close"
          onClick={onClose}
          type="button"
        >
          X
        </button>

        {projects.length > 1 ? (
          <>
            <button
              aria-label="Previous project"
              className="archive-modal-arrow archive-modal-arrow--prev"
              onClick={onPrev}
              type="button"
            >
              &lt;
            </button>
            <button
              aria-label="Next project"
              className="archive-modal-arrow archive-modal-arrow--next"
              onClick={onNext}
              type="button"
            >
              &gt;
            </button>
          </>
        ) : null}

        <div className="archive-modal-preview">
          {previewImage ? (
            <Image
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 767px) 90vw, 360px"
              src={previewImage}
            />
          ) : (
            <div aria-hidden="true" className="archive-modal-preview__empty" />
          )}
        </div>

        <motion.div
          className="archive-preview-content"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.28,
            delay: shouldReduceMotion ? 0 : 0.12
          }}
        >
          <div className="archive-modal-meta">
            <span>{project.id}</span>
            <span>{project.year}</span>
          </div>

          <h2 className="archive-modal-title">{project.title}</h2>

          <p className="archive-modal-type">
            {normalizeText(project.classification)}
          </p>

          {description ? (
            <p className="archive-modal-description">{description}</p>
          ) : null}

          {project.tools?.length ? (
            <div className="archive-modal-tools" aria-label="Tools">
              {project.tools.map((tool) => (
                <span className="archive-modal-tool" key={tool}>
                  {tool}
                </span>
              ))}
            </div>
          ) : null}

          <Link
            aria-label={`Open case file for ${project.title}`}
            className="archive-modal-open"
            href={`/projects/${project.slug}`}
          >
            Open Case File <span aria-hidden="true">→</span>
          </Link>
        </motion.div>
      </motion.article>
    </motion.div>
  );
}

/* --------- R3F scene primitives --------- */

function ArchiveChamber() {
  return (
    <group>
      {/* Faint moss-green floor grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.6, -1]}>
        <planeGeometry args={[28, 28, 22, 22]} />
        <meshBasicMaterial
          color="#1f3a32"
          transparent
          opacity={0.16}
          wireframe
        />
      </mesh>

      {/* Back wall grid — thin moss network behind the cards */}
      <mesh position={[0, 0, -4.6]}>
        <planeGeometry args={[24, 14, 18, 12]} />
        <meshBasicMaterial
          color="#142822"
          transparent
          opacity={0.18}
          wireframe
        />
      </mesh>

      {/* Brass horizon line — single emissive plane sliver */}
      <mesh position={[0, -2.55, -2]}>
        <planeGeometry args={[16, 0.012]} />
        <meshBasicMaterial color="#c0a66a" transparent opacity={0.34} />
      </mesh>
    </group>
  );
}

function ArchiveDust({ count = 48 }) {
  // Quiet ivory dust — not a galaxy, not stars. Just slow archival
  // particulate so the volume reads as occupied space.
  const positions = useMemo(() => {
    const pts = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      pts[i * 3] = (Math.random() - 0.5) * 14;
      pts[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pts[i * 3 + 2] = (Math.random() - 0.5) * 9 - 1.5;
    }
    return pts;
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#cfdcc3"
        size={0.022}
        opacity={0.32}
        sizeAttenuation
        transparent
      />
    </points>
  );
}

function ArchiveParticles({ count = RESIDENTIAL_PARTICLE_COUNT }) {
  const particleData = useMemo(() => {
    const random = createSeededRandom(7291);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#d4af5a"),
      new THREE.Color("#b4cdaa"),
      new THREE.Color("#eee8d2"),
      new THREE.Color("#526d55")
    ];

    for (let i = 0; i < count; i += 1) {
      const base = i * 3;
      const paletteIndex = Math.floor(random() * palette.length);
      const color = palette[paletteIndex].clone();
      const depth = random();
      const tintStrength = 0.52 + random() * 0.32;

      positions[base] = (random() - 0.5) * 12;
      positions[base + 1] = (random() - 0.5) * 6;
      positions[base + 2] = -4 + depth * 6;

      color.multiplyScalar(tintStrength);
      colors[base] = color.r;
      colors[base + 1] = color.g;
      colors[base + 2] = color.b;
    }

    return { positions, colors };
  }, [count]);

  return (
    <points renderOrder={-3}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particleData.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={particleData.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        depthWrite={false}
        opacity={0.32}
        size={0.018}
        sizeAttenuation
        transparent
        vertexColors
      />
    </points>
  );
}

function ResidentialArchiveField() {
  const networkPositions = useMemo(() => {
    const pairs = 36;
    const pts = new Float32Array(pairs * 6);

    for (let i = 0; i < pairs; i += 1) {
      const base = i * 6;
      const x = (Math.random() - 0.5) * 8.6;
      const y = (Math.random() - 0.5) * 5.2;
      const z = -0.4 - Math.random() * 4.2;
      const span = 0.34 + Math.random() * 0.72;

      pts[base] = x;
      pts[base + 1] = y;
      pts[base + 2] = z;
      pts[base + 3] = x + (Math.random() - 0.5) * span;
      pts[base + 4] = y + (Math.random() - 0.5) * span;
      pts[base + 5] = z - Math.random() * 0.58;
    }

    return pts;
  }, []);

  return (
    <group>
      <lineSegments renderOrder={-1}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={networkPositions.length / 3}
            array={networkPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#4f7b6a"
          transparent
          opacity={0.18}
          depthWrite={false}
        />
      </lineSegments>

      <mesh position={[0, 0.15, -4.2]} renderOrder={-2}>
        <planeGeometry args={[10.8, 6.9]} />
        <meshBasicMaterial
          color="#10261f"
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function ConstellationCards({
  projects,
  sectorImage,
  activeIndex,
  onActiveIndexChange,
  onProjectPreview,
  previewIndex,
  residential = false
}) {
  const slots = residential ? RESIDENTIAL_CARD_SLOTS : CARD_SLOTS;
  const totalSlots = residential ? RESIDENTIAL_TOTAL_SLOTS : TOTAL_SLOTS;
  const distanceFactor = residential ? RESIDENTIAL_DISTANCE_FACTOR : 5.4;
  const realCount = Math.min(projects.length, totalSlots);
  const ghostCount = Math.max(0, totalSlots - realCount);

  return (
    <>
      {projects.slice(0, realCount).map((project, idx) => {
        const slot = slots[idx];
        const isActive = idx === activeIndex;
        const previewState =
          residential && previewIndex !== null
            ? idx === previewIndex
              ? "active"
              : "dimmed"
            : undefined;
        return (
          <Html
            key={project.id}
            position={slot.position}
            rotation={slot.rotation}
            transform
            occlude={false}
            distanceFactor={distanceFactor}
            scale={residential ? slot.scale : undefined}
            zIndexRange={residential ? [40, 0] : [20, 0]}
          >
            <ProjectRecord
              project={project}
              sectorImage={sectorImage}
              selected={isActive}
              onSelect={() => onActiveIndexChange?.(idx)}
              showTools={residential}
              interactive={!residential}
              layoutId={residential ? `archive-card-${project.id}` : undefined}
              previewState={previewState}
            />
          </Html>
        );
      })}

      {Array.from({ length: ghostCount }).map((_, idx) => {
        const slot = slots[realCount + idx];
        if (!slot) return null;
        return (
          <Html
            key={`ghost-${idx}`}
            position={slot.position}
            rotation={slot.rotation}
            transform
            occlude={false}
            distanceFactor={distanceFactor}
            scale={residential ? slot.scale : undefined}
            zIndexRange={residential ? [16, 0] : [10, 0]}
          >
            <GhostRecord
              label={GHOST_LABELS[idx % GHOST_LABELS.length]}
              residential={residential}
            />
          </Html>
        );
      })}

      {residential
        ? projects.slice(0, realCount).map((project, idx) => (
            <ResidentialCardHitbox
              key={`hitbox-${project.id}`}
              project={project}
              slot={slots[idx]}
              onPreview={() => onProjectPreview?.(idx)}
            />
          ))
        : null}
    </>
  );
}

/* --------- Mobile fallback: simple horizontal scroll-snap strip --------- */

function MobileRecordStrip({ projects, sectorImage }) {
  return (
    <section
      aria-label="Archive records"
      className="archive-spatial-gallery archive-spatial-gallery--mobile"
    >
      <div aria-hidden="true" className="archive-spatial-gallery__moss" />
      <div aria-hidden="true" className="archive-spatial-gallery__grid" />

      <div className="archive-spatial-gallery__strip">
        {projects.map((project) => (
          <ProjectRecord
            key={project.id}
            project={project}
            sectorImage={sectorImage}
          />
        ))}
      </div>

      <p className="archive-spatial-gallery__hint">
        Swipe to browse · Tap a record to open
      </p>
    </section>
  );
}

/* --------- Main export --------- */

export default function ArchiveSectorSpatialGallery({
  projects = [],
  sectorImage,
  sectorName = "Sector"
}) {
  const isMobile = useMobileFallback();
  const shouldReduceMotion = useReducedMotion();
  const isResidential = sectorName === "Residential Sector";
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(null);
  const previewOpenTimerRef = useRef(null);
  const previewProjects = useMemo(
    () => projects.slice(0, RESIDENTIAL_TOTAL_SLOTS),
    [projects]
  );
  const residentialParticleCount =
    isMobile || shouldReduceMotion
      ? RESIDENTIAL_MOBILE_PARTICLE_COUNT
      : RESIDENTIAL_PARTICLE_COUNT;

  useEffect(() => {
    setActiveIndex((currentIndex) =>
      Math.min(currentIndex, Math.max(projects.length - 1, 0))
    );
  }, [projects.length]);

  useEffect(() => {
    if (
      selectedProjectIndex !== null &&
      selectedProjectIndex >= previewProjects.length
    ) {
      setSelectedProjectIndex(null);
    }
  }, [previewProjects.length, selectedProjectIndex]);

  useEffect(() => {
    return () => {
      if (previewOpenTimerRef.current) {
        window.clearTimeout(previewOpenTimerRef.current);
      }
    };
  }, []);

  const openProjectPreview = (index) => {
    if (previewOpenTimerRef.current) {
      window.clearTimeout(previewOpenTimerRef.current);
    }
    setActiveIndex(index);
    setSelectedProjectIndex(null);
    previewOpenTimerRef.current = window.setTimeout(() => {
      setSelectedProjectIndex(index);
      previewOpenTimerRef.current = null;
    }, 140);
  };

  const closeProjectPreview = () => {
    if (previewOpenTimerRef.current) {
      window.clearTimeout(previewOpenTimerRef.current);
      previewOpenTimerRef.current = null;
    }
    setSelectedProjectIndex(null);
  };

  const showNextPreview = () => {
    if (previewProjects.length === 0) return;
    const nextIndex =
      selectedProjectIndex === null
        ? 0
        : (selectedProjectIndex + 1) % previewProjects.length;
    setActiveIndex(nextIndex);
    setSelectedProjectIndex(nextIndex);
  };

  const showPreviousPreview = () => {
    if (previewProjects.length === 0) return;
    const previousIndex =
      selectedProjectIndex === null
        ? previewProjects.length - 1
        : (selectedProjectIndex - 1 + previewProjects.length) %
          previewProjects.length;
    setActiveIndex(previousIndex);
    setSelectedProjectIndex(previousIndex);
  };

  if (projects.length === 0) {
    return (
      <section className="archive-spatial-gallery archive-spatial-gallery--empty">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7F8D7B]">
          No records archived
        </p>
      </section>
    );
  }

  if (isMobile && !isResidential) {
    return <MobileRecordStrip projects={projects} sectorImage={sectorImage} />;
  }

  return (
    <LayoutGroup id="archive-sector-preview">
      <section
        aria-label={`${sectorName} spatial archive`}
        className={clsx(
          "archive-spatial-gallery",
          isResidential && "archive-spatial-gallery--residential",
          isResidential &&
            selectedProjectIndex !== null &&
            "archive-spatial-gallery--preview-open"
        )}
      >
      <div aria-hidden="true" className="archive-spatial-gallery__moss" />
      <div aria-hidden="true" className="archive-spatial-gallery__grid" />
      <div aria-hidden="true" className="archive-spatial-gallery__vignette" />

      <div className="archive-spatial-gallery__canvas-host">
        <Canvas
          camera={
            isResidential
              ? { position: [0, 0.05, 5.2], fov: 50, near: 0.1, far: 100 }
              : { position: [0, 0.45, 8], fov: 38, near: 0.1, far: 60 }
          }
          dpr={isResidential ? [1, 1.25] : [1, 1.5]}
          frameloop="demand"
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            alpha: true
          }}
          onCreated={({ gl, invalidate }) => {
            gl.outputColorSpace = THREE.SRGBColorSpace;
            gl.toneMapping = THREE.NoToneMapping;
            invalidate();
          }}
        >
          <Suspense fallback={null}>
            {isResidential ? <ResidentialArchiveField /> : <ArchiveChamber />}
            {isResidential ? (
              <ArchiveParticles count={residentialParticleCount} />
            ) : (
              <ArchiveDust count={48} />
            )}
            <ConstellationCards
              projects={projects}
              sectorImage={sectorImage}
              activeIndex={activeIndex}
              onActiveIndexChange={setActiveIndex}
              onProjectPreview={openProjectPreview}
              previewIndex={selectedProjectIndex}
              residential={isResidential}
            />
          </Suspense>

          <OrbitControls
            enablePan={false}
            enableZoom={false}
            enableRotate
            rotateSpeed={isResidential ? 0.22 : 0.35}
            dampingFactor={0.08}
            enableDamping
            minPolarAngle={isResidential ? Math.PI / 2.6 : Math.PI * 0.34}
            maxPolarAngle={isResidential ? Math.PI / 2.15 : Math.PI * 0.66}
            minAzimuthAngle={-Math.PI * 0.32}
            maxAzimuthAngle={Math.PI * 0.32}
          />
        </Canvas>
      </div>

      <p className="archive-spatial-gallery__hint">
        {isResidential
          ? "Drag or swipe through the floating archive · Click a record to preview"
          : "Drag to look around the chamber · Click a record to focus"}
      </p>

      <AnimatePresence>
        {isResidential && selectedProjectIndex !== null ? (
          <ArchiveProjectPreviewModal
            projects={previewProjects}
            sectorImage={sectorImage}
            selectedIndex={selectedProjectIndex}
            onClose={closeProjectPreview}
            onNext={showNextPreview}
            onPrev={showPreviousPreview}
          />
        ) : null}
      </AnimatePresence>
      </section>
    </LayoutGroup>
  );
}
