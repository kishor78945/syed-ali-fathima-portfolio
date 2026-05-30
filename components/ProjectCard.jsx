"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false);
  const gradient = buildGradient(project.palette);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{
          duration: 0.9,
          delay: (index % 3) * 0.08,
          ease: [0.22, 1, 0.36, 1]
        }}
        className="group relative"
      >
        <button
          onClick={() => setOpen(true)}
          className="block w-full text-left"
          aria-label={`Open case file: ${project.title}`}
        >
          {/* image / cinematic preview */}
          <div className="panel-archive clip-frame glass-edge relative aspect-[4/5] overflow-hidden">
            <div
              className="absolute inset-0 transition-transform duration-[1800ms] ease-out group-hover:scale-105"
              style={{ background: gradient }}
            />
            {/* moss/atmospheric overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(122,155,142,0.35),transparent_55%)]" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-900 via-void-900/30 to-transparent" />

            {/* form silhouette suggestion (CSS only) */}
            <div className="absolute inset-x-0 bottom-0 h-1/2 opacity-70">
              <span
                className="absolute bottom-0 left-[15%] h-2/3 w-2 bg-gradient-to-t from-moss-200/60 to-transparent blur-[1px]"
                style={{ transform: `skewX(${(index * 5) % 12 - 6}deg)` }}
              />
              <span
                className="absolute bottom-0 left-[35%] h-3/4 w-1.5 bg-gradient-to-t from-moss-100/50 to-transparent blur-[1px]"
                style={{ transform: `skewX(${(index * 7) % 16 - 8}deg)` }}
              />
              <span
                className="absolute bottom-0 left-[60%] h-1/2 w-2 bg-gradient-to-t from-signal-glow/60 to-transparent blur-[1px]"
              />
              <span
                className="absolute bottom-0 left-[78%] h-2/3 w-1.5 bg-gradient-to-t from-moss-200/50 to-transparent blur-[1px]"
                style={{ transform: `skewX(${(index * 9) % 12 - 6}deg)` }}
              />
            </div>

            <div className="scanline absolute inset-0 opacity-50" />

            {/* top HUD */}
            <div className="absolute left-0 right-0 top-0 flex items-center justify-between p-4 font-mono text-[10px] uppercase tracking-signal text-moss-200/75">
              <span>FILE · {project.id}</span>
              <span className="flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 animate-flicker rounded-full bg-signal-glow" />
                ARCHIVED
              </span>
            </div>

            {/* bottom content */}
            <div className="absolute left-0 right-0 bottom-0 p-5">
              <p className="font-mono text-[10px] uppercase tracking-signal text-moss-200/70">
                {project.classification}
              </p>
              <h3 className="font-display mt-2 text-2xl font-light leading-tight text-signal-glow text-glow-soft md:text-3xl">
                {project.title}
              </h3>
              <p className="font-display mt-2 max-w-xs text-sm italic text-moss-100/80">
                {project.emotion}
              </p>

              <div className="mt-4 flex items-center justify-between">
                <span className="flex flex-wrap gap-1.5">
                  {project.tools.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="border border-moss-300/30 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-signal text-moss-200/80"
                    >
                      {t}
                    </span>
                  ))}
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-signal text-signal-glow opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  OPEN FILE →
                </span>
              </div>
            </div>

            {/* hover glow ring */}
            <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
              <span className="absolute inset-0 ring-1 ring-inset ring-signal-glow/30" />
              <span className="absolute inset-0 bg-gradient-to-t from-moss-500/10 via-transparent to-transparent" />
            </span>
          </div>
        </button>
      </motion.article>

      <AnimatePresence>
        {open && (
          <CaseFileModal
            project={project}
            gradient={gradient}
            onClose={() => setOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function CaseFileModal({ project, gradient, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-void-900/92 px-4 py-8 backdrop-blur-sm md:px-10"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="panel-archive clip-frame relative max-h-[90vh] w-full max-w-5xl overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* header strip */}
        <div className="flex items-center justify-between border-b border-moss-300/15 px-6 py-4 font-mono text-[10px] uppercase tracking-signal text-moss-200/70 md:px-8">
          <span className="flex items-center gap-3">
            <span className="inline-block h-1.5 w-1.5 animate-flicker rounded-full bg-signal-glow" />
            CASE FILE · {project.id}
          </span>
          <button
            onClick={onClose}
            className="text-moss-200/70 transition hover:text-signal-glow"
          >
            × CLOSE
          </button>
        </div>

        <div className="grid grid-cols-1 gap-0 md:grid-cols-5">
          {/* preview */}
          <div className="relative aspect-[4/5] md:col-span-2 md:aspect-auto">
            <div className="absolute inset-0" style={{ background: gradient }} />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(122,155,142,0.4),transparent_55%)]" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-900 via-transparent to-transparent" />
            <div className="scanline absolute inset-0 opacity-40" />
            <div className="absolute bottom-4 left-4 right-4 font-mono text-[10px] uppercase tracking-signal text-moss-200/75">
              <p>RECONSTRUCTED · {project.year}</p>
            </div>
          </div>

          {/* body */}
          <div className="p-6 md:col-span-3 md:p-10">
            <p className="eyebrow">{project.classification} · {project.year}</p>
            <h3 className="font-display mt-3 text-3xl font-light leading-tight text-signal-glow text-glow-soft md:text-5xl">
              {project.title}
            </h3>
            <p className="font-display mt-4 max-w-xl text-lg italic text-moss-100/80">
              {project.emotion}
            </p>

            <p className="mt-6 text-balance text-base leading-relaxed text-moss-100/85">
              {project.summary}
            </p>

            <div className="mt-8">
              <p className="eyebrow mb-3">// INSTRUMENTS</p>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((t) => (
                  <span
                    key={t}
                    className="border border-moss-300/25 px-2.5 py-1 font-mono text-[10px] uppercase tracking-signal text-moss-100/90"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10 space-y-5 border-l border-moss-300/20 pl-6">
              <p className="eyebrow">// CASE NOTES</p>
              {project.case.map((c, i) => (
                <p key={i} className="text-sm leading-relaxed text-moss-100/75 md:text-base">
                  <span className="font-mono text-[10px] uppercase tracking-signal text-moss-200/55">
                    {String(i + 1).padStart(2, "0")} ·
                  </span>{" "}
                  {c}
                </p>
              ))}
            </div>

            <div className="hud-tick mt-10 h-px opacity-60" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function buildGradient(palette = []) {
  const p = palette.length ? palette : ["#0d1310", "#406356", "#cfe5d6"];
  return `
    radial-gradient(ellipse at 30% 20%, ${p[2]}33 0%, transparent 55%),
    radial-gradient(ellipse at 70% 75%, ${p[1]}55 0%, transparent 60%),
    linear-gradient(160deg, ${p[0]} 0%, ${p[1]} 70%, ${p[0]} 100%)
  `;
}
