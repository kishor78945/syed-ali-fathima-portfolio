"use client";

import { motion } from "framer-motion";

export default function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  align = "left"
}) {
  return (
    <div className={`mb-16 ${align === "center" ? "text-center" : ""}`}>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-4"
      >
        <span className="font-mono text-[11px] uppercase tracking-signal text-moss-200/55">
          /// {index}
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-moss-300/40 to-transparent" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="eyebrow mt-6"
      >
        {eyebrow}
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="font-display mt-3 text-4xl font-light leading-[1.05] tracking-archive text-signal-glow text-glow-soft md:text-6xl lg:text-7xl"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-display mt-6 max-w-2xl text-lg italic text-moss-100/80 md:text-xl"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
