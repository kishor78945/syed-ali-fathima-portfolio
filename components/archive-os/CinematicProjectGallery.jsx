"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import usePersistentDeckIndex from "@/components/archive-os/usePersistentDeckIndex";

const EASE = [0.22, 1, 0.36, 1];

function buildReveal({ isActive, delay, shouldReduceMotion }) {
  if (shouldReduceMotion) {
    return { opacity: 1, y: 0, transition: { duration: 0 } };
  }
  return isActive
    ? {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, delay, ease: EASE }
      }
    : {
        opacity: 0.5,
        y: 6,
        transition: { duration: 0.45, ease: EASE }
      };
}

export default function CinematicProjectGallery({
  projects = [],
  sectorImage,
  sectorName = "Sector",
  storageKey
}) {
  const trackRef = useRef(null);
  const dragStateRef = useRef({
    pointerId: null,
    startX: 0,
    startScroll: 0,
    moved: false
  });
  const {
    activeIndex,
    isRestored,
    persistActiveIndex,
    setActiveIndex
  } = usePersistentDeckIndex(storageKey, projects.length);
  const activeIndexRef = useRef(0);
  const restoredScrollRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  // Keep ref in sync with state so keyboard navigation never reads
  // a stale activeIndex when the handler closure was captured at mount.
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const scrollToIndex = useCallback(
    (index, behavior) => {
      const track = trackRef.current;
      if (!track) return;
      const panels = track.querySelectorAll(".cinematic-project-panel");
      const target = panels[index];
      if (!target) return;
      const left =
        target.offsetLeft -
        (track.clientWidth - target.clientWidth) / 2;
      track.scrollTo({
        left,
        behavior: behavior ?? (shouldReduceMotion ? "auto" : "smooth")
      });
    },
    [shouldReduceMotion]
  );

  useEffect(() => {
    if (!isRestored || restoredScrollRef.current) return;
    restoredScrollRef.current = true;
    window.requestAnimationFrame(() => scrollToIndex(activeIndex, "auto"));
  }, [activeIndex, isRestored, scrollToIndex]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const center = track.scrollLeft + track.clientWidth / 2;
        const panels = track.querySelectorAll(".cinematic-project-panel");
        let closestIndex = 0;
        let closestDistance = Infinity;
        panels.forEach((panel, idx) => {
          const panelCenter = panel.offsetLeft + panel.clientWidth / 2;
          const distance = Math.abs(panelCenter - center);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = idx;
          }
        });
        setActiveIndex(closestIndex);
        ticking = false;
      });
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => track.removeEventListener("scroll", handleScroll);
  }, [setActiveIndex]);

  const handlePointerDown = (event) => {
    if (event.pointerType === "touch") return;
    // Never engage drag handling (especially pointer capture) when the
    // user has pressed on an interactive element — pointer capture on
    // the track suppresses the click that should fire on the link.
    if (event.target.closest?.("a, button")) return;
    const track = trackRef.current;
    if (!track) return;
    dragStateRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: track.scrollLeft,
      moved: false
    };
    track.setPointerCapture?.(event.pointerId);
    track.classList.add("cinematic-gallery-track--dragging");
  };

  const handlePointerMove = (event) => {
    const state = dragStateRef.current;
    if (state.pointerId !== event.pointerId) return;
    const track = trackRef.current;
    if (!track) return;
    const deltaX = event.clientX - state.startX;
    if (Math.abs(deltaX) > 4) state.moved = true;
    track.scrollLeft = state.startScroll - deltaX;
  };

  const endDrag = (event) => {
    const state = dragStateRef.current;
    if (state.pointerId !== event.pointerId) return;
    const track = trackRef.current;
    if (track) {
      track.releasePointerCapture?.(event.pointerId);
      track.classList.remove("cinematic-gallery-track--dragging");
      if (!shouldReduceMotion) {
        const center = track.scrollLeft + track.clientWidth / 2;
        const panels = track.querySelectorAll(".cinematic-project-panel");
        let closestIndex = 0;
        let closestDistance = Infinity;
        panels.forEach((panel, idx) => {
          const panelCenter = panel.offsetLeft + panel.clientWidth / 2;
          const distance = Math.abs(panelCenter - center);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = idx;
          }
        });
        const target = panels[closestIndex];
        if (target) {
          const left =
            target.offsetLeft -
            (track.clientWidth - target.clientWidth) / 2;
          track.scrollTo({ left, behavior: "smooth" });
        }
      }
    }
    dragStateRef.current = {
      pointerId: null,
      startX: 0,
      startScroll: 0,
      moved: false
    };
  };

  const handleClickCapture = (event) => {
    if (dragStateRef.current.moved) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const goPrev = useCallback(() => {
    const current = activeIndexRef.current;
    const next = Math.max(0, current - 1);
    if (next === current) return;
    activeIndexRef.current = next;
    setActiveIndex(next);
    scrollToIndex(next);
  }, [scrollToIndex, setActiveIndex]);

  const goNext = useCallback(() => {
    const current = activeIndexRef.current;
    const next = Math.min(projects.length - 1, current + 1);
    if (next === current) return;
    activeIndexRef.current = next;
    setActiveIndex(next);
    scrollToIndex(next);
  }, [projects.length, scrollToIndex, setActiveIndex]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable
      ) {
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev]);

  if (projects.length === 0) {
    return (
      <section className="sector-cinematic-gallery sector-cinematic-gallery--empty">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7F8D7B]">
          No records archived
        </p>
      </section>
    );
  }

  return (
    <motion.section
      aria-label={`${sectorName} cinematic gallery`}
      className="sector-cinematic-gallery"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.75,
        delay: shouldReduceMotion ? 0 : 0.18,
        ease: EASE
      }}
    >
      <div
        className="gallery-track"
        onClickCapture={handleClickCapture}
        onPointerCancel={endDrag}
        onPointerDown={handlePointerDown}
        onPointerLeave={endDrag}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        ref={trackRef}
      >
        {projects.map((project, index) => {
          const firstVisual = project.visuals?.[0];
          const image =
            project.cardImage ||
            (firstVisual && typeof firstVisual === "object"
              ? firstVisual.src
              : firstVisual) ||
            sectorImage;
          const description =
            project.previewSummary ?? project.summary ?? "";
          const isActive = index === activeIndex;
          const isLongTitle = (project.title?.length ?? 0) > 22;
          const isTraditionalResidence =
            project.slug === "traditional-residence-walkthrough";
          return (
            <article
              className={clsx(
                "cinematic-project-panel",
                project.slug,
                isActive ? "is-active" : "is-inactive"
              )}
              data-project-id={project.slug}
              key={project.id}
            >
              <div className="project-image-frame">
                {image ? (
                  <Image
                    alt=""
                    aria-hidden="true"
                    className="project-image"
                    draggable={false}
                    fill
                    priority={isActive}
                    sizes="(min-width: 1280px) 76vw, (min-width: 768px) 82vw, 92vw"
                    src={image}
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="project-image project-image--empty"
                  />
                )}
                <span aria-hidden="true" className="project-image-overlay" />
              </div>

              <span aria-hidden="true" className="project-corner corner-tl" />
              <span aria-hidden="true" className="project-corner corner-br" />

              <div className="project-plate" aria-hidden="true">
                <span className="project-plate-id">{project.id}</span>
                <span className="project-plate-rule" />
                <span className="project-plate-year">{project.year}</span>
              </div>

              <div
                className={clsx(
                  "project-content",
                  isLongTitle && "is-long-title"
                )}
              >
                <motion.div
                  className="project-meta"
                  initial={false}
                  animate={buildReveal({
                    isActive,
                    delay: 0.05,
                    shouldReduceMotion
                  })}
                >
                  <span>{project.id}</span>
                  <span className="project-meta-divider" aria-hidden="true" />
                  <span>{project.year}</span>
                </motion.div>
                <motion.div
                  className="project-category"
                  initial={false}
                  animate={buildReveal({
                    isActive,
                    delay: 0.08,
                    shouldReduceMotion
                  })}
                >
                  {project.classification}
                </motion.div>
                <motion.h2
                  className={clsx(
                    "project-title",
                    isLongTitle && "is-long-title"
                  )}
                  initial={false}
                  animate={buildReveal({
                    isActive,
                    delay: 0.12,
                    shouldReduceMotion
                  })}
                >
                  {isTraditionalResidence ? (
                    <>
                      <span>Traditional Residence</span>
                      <span>Walkthrough</span>
                    </>
                  ) : (
                    project.title
                  )}
                </motion.h2>
                {description ? (
                  <motion.p
                    className="project-description"
                    initial={false}
                    animate={buildReveal({
                      isActive,
                      delay: 0.2,
                      shouldReduceMotion
                    })}
                  >
                    {description}
                  </motion.p>
                ) : null}
                {project.tools?.length ? (
                  <motion.div
                    className="project-tools"
                    aria-label="Tools"
                    initial={false}
                    animate={buildReveal({
                      isActive,
                      delay: 0.26,
                      shouldReduceMotion
                    })}
                  >
                    {project.tools.map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </motion.div>
                ) : null}
                <motion.div
                  initial={false}
                  animate={buildReveal({
                    isActive,
                    delay: 0.32,
                    shouldReduceMotion
                  })}
                  className="project-cta-wrap"
                >
                  <Link
                    aria-label={`Open case file for ${project.title}`}
                    className="open-case-file"
                    href={`/projects/${project.slug}`}
                    onClick={(event) => {
                      persistActiveIndex(index);
                      event.stopPropagation();
                    }}
                  >
                    <span aria-hidden="true" className="open-case-file__rule" />
                    Open Case File
                    <span aria-hidden="true" className="open-case-file__arrow">
                      →
                    </span>
                  </Link>
                </motion.div>
              </div>
            </article>
          );
        })}
      </div>

      {projects.length > 1 ? (
        <div className="cinematic-gallery-controls">
          <button
            aria-label="Previous project"
            className="cinematic-gallery-arrow"
            disabled={activeIndex === 0}
            onClick={goPrev}
            type="button"
          >
            ←
          </button>

          <div className="cinematic-gallery-dots" role="tablist">
            {projects.map((project, idx) => (
              <button
                aria-label={`Go to ${project.title}`}
                aria-selected={idx === activeIndex}
                className={clsx(
                  "cinematic-gallery-dot",
                  idx === activeIndex && "cinematic-gallery-dot--active"
                )}
                key={project.id}
                onClick={() => scrollToIndex(idx)}
                role="tab"
                type="button"
              />
            ))}
          </div>

          <button
            aria-label="Next project"
            className="cinematic-gallery-arrow"
            disabled={activeIndex === projects.length - 1}
            onClick={goNext}
            type="button"
          >
            →
          </button>
        </div>
      ) : null}

      <p className="cinematic-gallery-hint">
        Drag or swipe to move through the dossier
      </p>
    </motion.section>
  );
}
