"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Minimal lore — three quiet beats, shown one at a time (silence > checklist).
const BEATS = [
  "accessing earth archives",
  "human emotion · synchronized",
  "entity profile · found"
];
const BEAT_MS = 820;
const TAIL_MS = 520;

export default function TransitionSequence({ active, onFinish }) {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const finishRef = useRef(onFinish);
  finishRef.current = onFinish;

  useEffect(() => {
    if (!active) {
      setStep(0);
      setProgress(0);
      return;
    }
    let cancelled = false;
    const total = BEATS.length * BEAT_MS;
    const start = performance.now();

    let rafId;
    const animate = (now) => {
      if (cancelled) return;
      setProgress(Math.min(100, ((now - start) / total) * 100));
      if (now - start < total) rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    const timers = BEATS.map((_, i) =>
      setTimeout(() => !cancelled && setStep(i), i * BEAT_MS)
    );
    const finishTimer = setTimeout(() => {
      if (!cancelled) finishRef.current?.();
    }, total + TAIL_MS);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      timers.forEach(clearTimeout);
      clearTimeout(finishTimer);
    };
  }, [active]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="transition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grain fixed inset-0 z-[80] flex items-center justify-center bg-void-900"
        >
          {/* continuity with the landing mood — warm breath, not a boot screen */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 animate-warm-breathe bg-[radial-gradient(ellipse_55%_45%_at_50%_45%,rgba(244,233,200,0.07),transparent_70%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_50%_at_50%_50%,rgba(122,155,142,0.08),transparent_70%)]" />
            <div className="scanline absolute inset-0 opacity-40" />
          </div>

          <div className="relative z-10 flex w-full max-w-md flex-col items-center px-6 text-center">
            {/* a single living point — same language as the rest of the site */}
            <span className="relative mb-12 flex h-2 w-2 items-center justify-center">
              <span className="absolute h-6 w-6 animate-pulse-signal rounded-full bg-signal-warm/40" />
              <span className="h-1.5 w-1.5 rounded-full bg-signal-warm/70" />
            </span>

            {/* one quiet beat at a time */}
            <div className="flex h-7 items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={step}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 0.75, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="font-mono text-[11px] uppercase tracking-[0.22em] text-moss-100/80"
                >
                  {BEATS[step]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* a single thin breath of progress — no numbers, no double readout */}
            <div className="mt-12 h-px w-48 overflow-hidden bg-moss-300/12">
              <motion.div
                className="h-full bg-gradient-to-r from-signal-warm/0 via-signal-warm/60 to-signal-warm/0"
                style={{ width: `${Math.max(8, progress)}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
