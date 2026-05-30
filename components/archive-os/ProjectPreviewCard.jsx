"use client";

import Link from "next/link";
import clsx from "clsx";
import { motion, useReducedMotion } from "motion/react";
import { normalizeText } from "@/lib/archive";
import VisualRecord from "@/components/archive-os/VisualRecord";

export default function ProjectPreviewCard({
  className,
  compact = false,
  fit = false,
  index = 0,
  priority = false,
  project,
  size = "regular"
}) {
  const shouldReduceMotion = useReducedMotion();
  const isHero = size === "hero";
  // The whole card is already a clickable Link. This specific featured card
  // hides the visible "Open Case File" label while staying fully clickable.
  const hideOpenCaseFile =
    project.slug === "lifestyle-design-commercial-interior";

  return (
    <motion.article
      animate={{ opacity: 1, y: 0 }}
      className={clsx("min-h-0", className)}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      transition={{ delay: shouldReduceMotion ? 0 : 0.08 * index, duration: 0.55 }}
      whileHover={shouldReduceMotion ? undefined : { y: isHero ? -7 : -4 }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className={clsx(
          "home-project-card group flex h-full flex-col overflow-hidden p-3 outline-none md:p-4",
          isHero ? "min-h-[26rem]" : "min-h-[18rem]",
          compact && "min-h-[15rem]",
          fit && "md:min-h-0"
        )}
        aria-label={`Open case file for ${project.title}`}
      >
        <VisualRecord
          className={clsx(
            isHero ? "min-h-[7rem] flex-1" : "min-h-[6.75rem]",
            compact && "min-h-[5.5rem]"
          )}
          image={
            project.cardImage
              ? { src: project.cardImage, alt: project.title }
              : project.visuals?.[0]
          }
          priority={priority}
        />

        <div className="flex flex-col gap-3 px-1 pb-3 pt-4 md:pb-4">
          <div className="flex items-start justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.2em] text-[rgba(205,184,105,0.88)]">
            <span>{project.id}</span>
            <span>{project.year}</span>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[rgba(205,184,105,0.88)]">
              {normalizeText(project.classification)}
            </p>
            <h2
              className={clsx(
                "font-serif font-light leading-[0.95] text-[rgba(243,238,218,0.94)]",
                isHero
                  ? "text-[clamp(2rem,3.6vw,3.2rem)]"
                  : "text-[clamp(1.65rem,3vw,2.45rem)]"
              )}
            >
              {project.title}
            </h2>
          </div>

          <p
            className={clsx(
              "home-card-summary text-sm leading-relaxed text-[rgba(222,216,195,0.78)]",
              isHero && "max-w-2xl md:text-base"
            )}
          >
            {normalizeText(project.featuredSummary ?? project.summary)}
          </p>

          {hideOpenCaseFile ? null : (
            <div className="flex items-center gap-3 pt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[rgba(238,224,168,0.92)]">
              <span className="h-px w-10 bg-[#C0A66A]" />
              Open Case File
            </div>
          )}
        </div>
      </Link>
    </motion.article>
  );
}
