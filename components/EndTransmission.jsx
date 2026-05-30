"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function EndTransmission() {
  const [signal, setSignal] = useState(98.4);

  useEffect(() => {
    let raf;
    let last = performance.now();
    const tick = (now) => {
      if (now - last > 1200) {
        last = now;
        setSignal((s) => {
          const drift = (Math.random() - 0.5) * 0.6;
          return Math.max(95.5, Math.min(99.2, s + drift));
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="archive-section relative grain vignette overflow-hidden px-6 py-32 md:px-10 md:py-40">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(122,155,142,0.15),transparent_60%)]" />
        <div className="scanline absolute inset-0" />
      </div>

      <div className="archive-section-inner relative mx-auto max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="font-mono text-[10px] uppercase tracking-signal text-moss-200/55"
        >
          /// FINAL FRAME · TRANSMISSION CLOSING
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mt-8 text-5xl font-light leading-[1.05] tracking-archive text-signal-glow text-glow md:text-7xl"
        >
          End of
          <br />
          <em className="font-display italic text-moss-100">Transmission.</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display mx-auto mt-10 max-w-xl text-lg italic text-moss-100/75"
        >
          Thank you for listening. The archive will continue to grow.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mx-auto mt-12 flex max-w-md items-center justify-between gap-4 border-t border-moss-300/15 pt-6 font-mono text-[10px] uppercase tracking-signal text-moss-200/55"
        >
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 animate-flicker rounded-full bg-signal-glow" />
            SIGNAL · {signal.toFixed(1)}%
          </span>
          <span>NODE · X-17 · CLOSING</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.9 }}
          className="mt-10 font-mono text-[10px] uppercase tracking-signal text-moss-200/35"
        >
          © {new Date().getFullYear()} · SYED ALI FATHIMA · ARCHIVED FOR EARTH
        </motion.p>
      </div>
    </section>
  );
}
