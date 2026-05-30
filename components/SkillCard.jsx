"use client";

import { motion } from "framer-motion";

export default function SkillCard({ skill, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{ y: -6 }}
      className="group relative"
    >
      <div className="panel-archive clip-frame glass-edge relative h-full overflow-hidden p-6 transition-colors duration-500 group-hover:bg-void-700/40">
        {/* glow on hover */}
        <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
          <span className="absolute -inset-1 bg-[radial-gradient(circle_at_30%_20%,rgba(122,155,142,0.25),transparent_60%)]" />
          <span className="absolute inset-0 bg-gradient-to-br from-moss-500/10 via-transparent to-transparent" />
        </span>

        {/* index glyph */}
        <div className="flex items-start justify-between">
          <span className="font-mono text-[10px] uppercase tracking-signal text-moss-200/55">
            // ABILITY · {skill.glyph}
          </span>
          <span className="inline-block h-1.5 w-1.5 bg-moss-300/40 transition-colors group-hover:bg-signal-glow group-hover:shadow-[0_0_10px_rgba(223,234,224,0.7)]" />
        </div>

        {/* ability name */}
        <h3 className="font-display relative mt-8 text-2xl font-light leading-tight text-signal-glow text-glow-soft md:text-3xl">
          {skill.ability}
        </h3>

        {/* tool tag */}
        <div className="mt-4 inline-flex items-center gap-2 border border-moss-300/25 px-3 py-1 font-mono text-[10px] uppercase tracking-signal text-moss-100/85">
          <span className="inline-block h-1 w-1 bg-signal-glow shadow-[0_0_6px_rgba(223,234,224,0.7)]" />
          {skill.tool}
        </div>

        {/* intent */}
        <p className="mt-6 text-sm leading-relaxed text-moss-100/70">
          {skill.intent}
        </p>

        {/* footer line */}
        <div className="mt-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-signal text-moss-200/40">
          <span className="h-px flex-1 bg-moss-300/20" />
          <span className="transition-colors group-hover:text-signal-glow">CALIBRATED</span>
        </div>
      </div>
    </motion.article>
  );
}
