"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { PROJECTS } from "@/lib/data";

// 3D scene is client-only and code-split so it never touches SSR or the
// initial bundle of the rest of the site.
const WireframeScene = dynamic(() => import("./WireframeScene"), {
  ssr: false,
  loading: () => null
});

const EASE = [0.22, 1, 0.36, 1]; // ease-out cubic, no spring

export default function SevillaViewport({
  count,
  active: controlledActive,
  onSeek,
  inFlow = true,
  fill = false
}) {
  const ticks = count ?? PROJECTS.length;
  const controlled = controlledActive != null;
  const [autoActive, setAutoActive] = useState(0);
  const active = controlled ? controlledActive : autoActive;

  useEffect(() => {
    if (controlled) return; // parent (gallery scroll) drives the scrubber
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;
    const id = setInterval(
      () => setAutoActive((a) => (a + 1) % ticks),
      2800
    );
    return () => clearInterval(id);
  }, [ticks, controlled]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.1, ease: EASE }}
      className={`sevilla relative w-full ${fill ? "h-full" : ""} ${
        inFlow ? "mt-14" : ""
      }`}
    >
      <div
        className={`relative w-full overflow-hidden ${
          fill
            ? "h-full"
            : "aspect-[16/9] sm:aspect-[16/7] lg:aspect-[16/6]"
        }`}
        style={{
          background:
            "radial-gradient(120% 130% at 50% 18%, var(--sv-bg-soft) 0%, var(--sv-bg) 60%)"
        }}
      >
        {/* ambient 3D viewport */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
          className="absolute inset-0"
        >
          <WireframeScene />
        </motion.div>

        {/* faint starfield noise, very low opacity */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "radial-gradient(1px 1px at 20% 30%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 70% 60%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 45% 80%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 85% 25%, #fff 50%, transparent 51%)",
            backgroundSize: "240px 240px, 320px 320px, 200px 200px, 280px 280px"
          }}
        />

        {/* 1px hairline edge */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ border: "1px solid var(--sv-line-dim)" }}
        />

        {/* corner brackets (L-marks, hairline only) */}
        {[
          "left-0 top-0 border-l border-t",
          "right-0 top-0 border-r border-t",
          "left-0 bottom-0 border-l border-b",
          "right-0 bottom-0 border-r border-b"
        ].map((pos) => (
          <span
            key={pos}
            aria-hidden="true"
            className={`pointer-events-none absolute h-7 w-7 ${pos}`}
            style={{ borderColor: "var(--sv-line)" }}
          />
        ))}

        {/* section number + category label, Sevilla style */}
        <div className="pointer-events-none absolute left-5 top-5 flex items-start gap-4 md:left-8 md:top-8">
          <span
            className="font-mono text-5xl font-normal leading-none tabular-nums md:text-7xl"
            style={{ color: "var(--sv-text)", opacity: 0.28 }}
          >
            03
          </span>
          <div className="pt-1">
            <p
              className="font-mono text-[11px] uppercase md:text-xs"
              style={{ color: "var(--sv-text)", letterSpacing: "0.22em" }}
            >
              Spatial Records
            </p>
            <p
              className="mt-1.5 font-mono text-[9px] uppercase"
              style={{
                color: "var(--sv-text-dim)",
                letterSpacing: "0.22em"
              }}
            >
              Recovered structures
            </p>
          </div>
        </div>

        {/* right caption */}
        <p
          className="pointer-events-none absolute right-5 top-6 font-mono text-[9px] uppercase md:right-8"
          style={{ color: "var(--sv-text-dim)", letterSpacing: "0.22em" }}
        >
          Low poly survey
        </p>

        {/* tick-mark scrubber */}
        <div className="absolute inset-x-5 bottom-5 md:inset-x-8 md:bottom-7">
          <div
            className="mb-3 h-px w-full"
            style={{ background: "var(--sv-line-dim)" }}
          />
          <div className="flex items-end justify-between">
            <div className="flex items-end gap-2.5">
              {Array.from({ length: ticks }).map((_, i) => {
                const on = i === active;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={onSeek ? () => onSeek(i) : undefined}
                    aria-label={onSeek ? `Go to record ${i + 1}` : undefined}
                    className={`relative flex h-5 items-end ${
                      onSeek ? "cursor-pointer" : "pointer-events-none"
                    }`}
                  >
                    <span
                      className="relative block w-px transition-all duration-700 ease-out"
                      style={{
                        height: on ? "14px" : "7px",
                        background: on
                          ? "var(--sv-amber)"
                          : "var(--sv-line)"
                      }}
                    >
                      {on && (
                        <span
                          className="absolute -top-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full"
                          style={{
                            background: "var(--sv-amber)",
                            boxShadow: "0 0 8px 1px rgba(232,165,58,0.5)"
                          }}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
            <span
              className="font-mono text-[9px] uppercase tabular-nums"
              style={{
                color: "var(--sv-text-dim)",
                letterSpacing: "0.22em"
              }}
            >
              {String(active + 1).padStart(2, "0")} / {String(ticks).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
