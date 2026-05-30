"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import PostLandingDock from "@/components/archive-os/PostLandingDock";
import ProjectPreviewCard from "@/components/archive-os/ProjectPreviewCard";

function reveal(shouldReduceMotion, delay = 0) {
  if (shouldReduceMotion) {
    return { animate: { opacity: 1 }, initial: false };
  }

  return {
    animate: { opacity: 1, y: 0 },
    initial: { opacity: 0, y: 18 },
    transition: { delay, duration: 0.65, ease: [0.22, 1, 0.36, 1] }
  };
}

export default function HomeExperience({ archiveSectors, featuredProjects }) {
  const shouldReduceMotion = useReducedMotion();
  const [heroProject, ...supportingProjects] = featuredProjects;

  return (
    <motion.main
      animate={{ opacity: 1 }}
      className="home-archive relative min-h-[100dvh] overflow-x-hidden bg-[#050807] text-[#F3EBDD] md:h-[100dvh] md:overflow-hidden"
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
    >
      {/* Background grid lines intentionally omitted on /home for a cleaner,
          smoother backdrop. Fog, grain, and vignette atmosphere are kept. */}
      <div className="home-archive-fog pointer-events-none absolute inset-0" />
      <div className="home-archive-grain pointer-events-none absolute inset-0" />
      <div className="home-archive-vignette pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(0,0,0,0.64)_100%)]" />
      {/* Match the /archives mood: the Archives depth backdrop lays an extra
          darkening vignette over the green fog, making it darker and less
          glowy. Replicated here statically (no WebGL field, no grid) so /home
          and /archives feel consistent when switching between them. */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(5,8,7,0.6) 82%, rgba(4,6,5,0.85) 100%)"
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1520px] flex-col gap-5 px-[clamp(1.25rem,3vw,2.75rem)] pb-28 pt-[clamp(5.75rem,7vw,6.5rem)] md:h-[100dvh]">
        <header className="flex shrink-0 flex-col gap-4 border-b border-[rgba(216,226,203,0.16)] pb-4 md:flex-row md:items-end md:justify-between">
          <motion.div {...reveal(shouldReduceMotion, 0.08)}>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#d4b87a]">
              Curated work index
            </p>
            <h1
              className="mt-2 font-serif text-[clamp(2.35rem,4.2vw,4.25rem)] font-light leading-[0.88] text-[#F3EBDD]"
              id="featured-spatial-records"
            >
              Featured Spatial Records
            </h1>
          </motion.div>

          <motion.p
            {...reveal(shouldReduceMotion, 0.14)}
            className="max-w-[26rem] font-serif text-[clamp(1.15rem,2vw,1.7rem)] italic leading-tight text-[#B9B09D] md:text-right"
          >
            Translating emotion into spatial form.
          </motion.p>
        </header>

        <div className="grid min-h-0 flex-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(17rem,21rem)] xl:gap-7">
          <section
            aria-labelledby="featured-spatial-records"
            className="flex min-h-0 flex-col gap-4 md:gap-5"
          >
            <motion.p
              {...reveal(shouldReduceMotion, 0.2)}
              className="max-w-sm text-[15px] leading-relaxed text-[#B9B09D]"
            >
              Selected project files opened for immediate review.
            </motion.p>

            {heroProject ? (
              <div className="grid min-h-0 gap-4 md:min-h-[clamp(22rem,52vh,30rem)] md:flex-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(17rem,0.75fr)] xl:gap-5">
                <ProjectPreviewCard
                  fit
                  index={0}
                  priority
                  project={heroProject}
                  size="hero"
                />
                <div
                  className={`grid min-h-0 gap-4 ${
                    supportingProjects.length > 1
                      ? "md:grid-rows-2"
                      : "md:grid-rows-1"
                  }`}
                >
                  {supportingProjects.map((project, index) => (
                    <ProjectPreviewCard
                      compact
                      fit
                      index={index + 1}
                      key={project.id}
                      project={project}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <motion.div
                {...reveal(shouldReduceMotion, 0.28)}
                className="grid min-h-[18rem] flex-1 place-items-center border border-[rgba(216,226,203,0.18)] bg-[rgba(19,36,29,0.44)]"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7F8D7B]">
                  No featured records
                </p>
              </motion.div>
            )}
          </section>

          <motion.aside
            {...reveal(shouldReduceMotion, 0.34)}
            aria-label="Archive sectors"
            className="hidden min-h-0 lg:block"
          >
            <ArchiveSectorsParchment sectors={archiveSectors} />
          </motion.aside>
        </div>
      </div>

      <PostLandingDock />
    </motion.main>
  );
}

// Archive sectors panel — switched to a parchment "guild directory" card.
// Warm ivory background with ink text, brass divider rule, brass index
// numerals, brass hover underline. Contrast against the dark moss page.
function ArchiveSectorsParchment({ sectors }) {
  return (
    <section className="guild-card-parchment flex h-full min-h-0 flex-col p-5">
      <span aria-hidden="true" className="guild-ornament guild-ornament--tl guild-ornament--on-parchment" />
      <span aria-hidden="true" className="guild-ornament guild-ornament--tr guild-ornament--on-parchment" />
      <span aria-hidden="true" className="guild-ornament guild-ornament--bl guild-ornament--on-parchment" />
      <span aria-hidden="true" className="guild-ornament guild-ornament--br guild-ornament--on-parchment" />

      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="guild-eyebrow guild-eyebrow--ink">Archive sectors</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a6f4c]">
          {String(sectors.length).padStart(2, "0")} fields
        </p>
      </div>
      <div className="guild-divider-brass mb-3">
        <span className="guild-divider-brass__pip" />
      </div>
      <ul className="grid gap-1.5">
        {sectors.map((sector, index) => (
          <li key={sector.label}>
            <Link
              className="group flex items-center justify-between gap-3 border-b border-[rgba(138,111,76,0.18)] py-2.5 text-[#5c4d35] transition-colors hover:text-[#2a2014] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8a6f4c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ede0c8] motion-reduce:transition-none"
              href={sector.href}
            >
              <span className="flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a6f4c]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-serif text-base leading-tight">{sector.label}</span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8a6f4c] transition-colors group-hover:text-[#5c4d35]">
                {sector.count} rec
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
