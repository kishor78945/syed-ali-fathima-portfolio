"use client";

import { motion, useReducedMotion } from "motion/react";
import PostLandingDock from "@/components/archive-os/PostLandingDock";

export default function PostLandingShell({
  backdrop,
  children,
  eyebrow,
  // When true, the page-wide background grid lines are omitted (cleaner,
  // smoother backdrop). Other atmosphere layers (fog/grain/vignette) stay.
  hideGrid = false,
  intro,
  meta,
  profileTone = false,
  title
}) {
  const shouldReduceMotion = useReducedMotion();
  const metaItems = Array.isArray(meta) ? meta.filter(Boolean) : [];
  const hasMeta = metaItems.length > 0;

  return (
    <motion.main
      animate={{ opacity: 1 }}
      className={`home-archive relative min-h-[100dvh] overflow-x-hidden bg-[#050807] px-[clamp(1.25rem,3vw,2.75rem)] pb-28 pt-[clamp(5.75rem,7vw,6.75rem)] text-[#F3EBDD] md:pb-14${profileTone ? " profile-shell" : ""}`}
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
    >
      {hideGrid ? null : (
        <div className="home-archive-grid pointer-events-none absolute inset-0" />
      )}
      <div className="home-archive-fog pointer-events-none absolute inset-0" />
      <div className="home-archive-grain pointer-events-none absolute inset-0" />
      <div className="home-archive-vignette pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(0,0,0,0.64)_100%)]" />

      {backdrop ? (
        <div className="pointer-events-none absolute inset-0 z-[1]">
          {backdrop}
        </div>
      ) : null}

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-8">
        {hasMeta ? (
          <header className="project-hero border-b border-[rgba(216,226,203,0.16)]">
            <div className="project-hero-meta">
              {metaItems.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="project-hero-title-wrap">
              {title ? (
                <h1 className="project-hero-title font-serif font-light">
                  {title}
                </h1>
              ) : null}
              {intro ? (
                <p className="project-hero-subtitle">{intro}</p>
              ) : null}
            </div>
          </header>
        ) : (
          <header className="flex flex-col gap-5 border-b border-[rgba(216,226,203,0.16)] pb-5 md:flex-row md:items-end md:justify-end">
            <div className="max-w-2xl md:text-right">
              {eyebrow ? (
                <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#d4b87a]">
                  {eyebrow}
                </p>
              ) : null}
              {title ? (
                <h1 className="mt-2 pb-1 font-serif text-[clamp(2.5rem,5vw,5.6rem)] font-light leading-[0.95] text-[#F3EBDD]">
                  {title}
                </h1>
              ) : null}
              {intro ? (
                <p className="ml-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[#B9B09D] md:text-base">
                  {intro}
                </p>
              ) : null}
            </div>
          </header>
        )}

        {children}
      </div>

      <PostLandingDock />
    </motion.main>
  );
}
