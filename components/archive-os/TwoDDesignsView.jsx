"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import PostLandingShell from "@/components/archive-os/PostLandingShell";
import usePersistentDeckIndex from "@/components/archive-os/usePersistentDeckIndex";

const EASE = [0.22, 1, 0.36, 1];

export default function TwoDDesignsView({ categories = [] }) {
  const shouldReduceMotion = useReducedMotion();
  const { persistActiveIndex, setActiveIndex } = usePersistentDeckIndex(
    "archive-2d-designs-active-index",
    categories.length
  );

  return (
    <PostLandingShell
      eyebrow="Spatial records"
      title="2D Designs"
      intro="Drawing records, planning sheets, layouts, and technical design documentation."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {categories.map((category, index) => {
          const count = category.count ?? 0;
          return (
            <motion.div
              key={category.key}
              initial={
                shouldReduceMotion ? false : { opacity: 0, y: 26 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.6,
                delay: shouldReduceMotion ? 0 : 0.12 + index * 0.08,
                ease: EASE
              }}
            >
              <Link
                aria-label={`Open ${category.label} drawings`}
                href={category.href}
                onClick={() => persistActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                className="group relative flex h-full min-h-[18rem] flex-col justify-between overflow-hidden rounded-[18px] border border-[rgba(216,226,203,0.16)] bg-[rgba(11,20,16,0.62)] p-7 text-[#F3EBDD] shadow-[0_22px_50px_-30px_rgba(0,0,0,0.7)] outline-none transition-colors duration-300 hover:border-[rgba(192,166,106,0.45)] hover:bg-[rgba(19,36,29,0.62)] focus-visible:ring-1 focus-visible:ring-[#C0A66A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050807] motion-reduce:transition-none sm:p-8"
              >
                {/* cinematic cover image — sits behind the moss/charcoal
                    overlay so the card keeps its dark archival panel feel */}
                {category.cover ? (
                  <>
                    <Image
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-[0.7] transition-opacity duration-300 group-hover:opacity-[0.8] motion-reduce:transition-none"
                      draggable={false}
                      fill
                      priority={index === 0}
                      sizes="(min-width: 768px) 45vw, 92vw"
                      src={category.cover}
                      style={{ filter: "brightness(1.28) contrast(1.08)" }}
                    />
                    {/* left-dark → right-reveal gradient + bottom anchor so the
                        text on the left stays readable */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-[1]"
                      style={{
                        backgroundImage:
                          "linear-gradient(90deg, rgba(8,14,10,0.86) 0%, rgba(10,18,14,0.64) 34%, rgba(10,18,14,0.32) 66%, rgba(10,18,14,0.14) 100%), linear-gradient(0deg, rgba(5,11,7,0.58) 0%, transparent 58%)"
                      }}
                    />
                  </>
                ) : null}

                {/* faint drafting grid */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[2] opacity-60"
                  style={{
                    backgroundImage:
                      "linear-gradient(0deg,rgba(216,226,203,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(216,226,203,0.05) 1px,transparent 1px)",
                    backgroundSize: "32px 32px"
                  }}
                />

                <div className="relative z-10 flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.26em]">
                  <span className="border border-[rgba(192,166,106,0.45)] bg-[rgba(8,14,10,0.66)] px-2.5 py-1 text-[#C0A66A]">
                    {String(index + 1).padStart(2, "0")} / Category
                  </span>
                  <span className="border border-[rgba(192,166,106,0.4)] bg-[rgba(8,14,10,0.66)] px-2.5 py-1 text-[#C0A66A]">
                    {count} record{count === 1 ? "" : "s"}
                  </span>
                </div>

                <div className="relative z-10 mt-8">
                  <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-light leading-[0.96] text-[#F3EBDD]">
                    {category.label}
                  </h2>
                  <p className="mt-3 max-w-[46ch] text-[0.9rem] leading-relaxed text-[#C7BEAC] sm:text-[0.95rem]">
                    {category.description}
                  </p>

                  <span className="mt-6 inline-flex min-h-[44px] items-center gap-3 rounded-md border border-[#C0A66A] bg-[#1d3327] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.28em] text-[#F3EBDD] transition-colors duration-200 group-hover:bg-[#27442f] motion-reduce:transition-none">
                    Open category
                    <span
                      aria-hidden="true"
                      className="text-[#C0A66A] transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </PostLandingShell>
  );
}
