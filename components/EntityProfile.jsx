"use client";

import { motion } from "framer-motion";
import { ENTITY } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import FogLayer from "./FogLayer";

const PROFILE_DETAILS = [
  { label: "Discipline", value: "B.Design Interior Designing" },
  { label: "Institution", value: "Karpagam Academy of Higher Education" },
  { label: "Academic Stage", value: "Third Year" },
  {
    label: "Design Language",
    value: "Atmospheric · Emotional · Cinematic · Human-Centered"
  },
  {
    label: "Tools",
    value: "AutoCAD · SketchUp · Blender · D5 Render · Enscape · Unreal Engine",
    wide: true
  }
];

export default function EntityProfile() {
  return (
    <section
      id="profile"
      className="archive-section relative grain overflow-hidden px-6 py-32 md:px-10 lg:py-40"
    >
      <FogLayer rays={3} intensity={0.5} />

      <div className="archive-section-inner relative mx-auto max-w-7xl">
        <SectionHeader
          index="01"
          eyebrow="// ENTITY PROFILE"
          title={
            <>
              Design
              <br />
              <em className="font-display italic text-moss-100">Dossier</em>
            </>
          }
          subtitle="Recovered fragments of a designer who treats every room as a held breath."
        />

        <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="panel-archive clip-frame glass-edge relative aspect-[3/4] w-full overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-moss-800 via-void-700 to-void-900" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(122,155,142,0.35),transparent_60%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_80%,rgba(64,99,86,0.4),transparent_55%)]" />
              <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-void-900 via-void-800/70 to-transparent" />
              <div className="absolute bottom-12 left-1/2 h-48 w-32 -translate-x-1/2 rounded-t-full bg-gradient-to-b from-moss-700/40 to-void-900 blur-md" />
              <div className="absolute bottom-12 left-1/2 h-72 w-2 -translate-x-1/2 bg-gradient-to-t from-signal-glow/60 to-transparent blur-sm" />

              <div className="absolute inset-0 flex flex-col justify-between p-6 font-mono text-[10px] uppercase tracking-[0.18em] text-moss-200/65">
                <div className="flex items-center justify-between">
                  <span>PROFILE STUDY</span>
                  <span className="flex items-center gap-2">
                    <span className="inline-block h-1.5 w-1.5 animate-flicker rounded-full bg-signal-glow" />
                    ACTIVE
                  </span>
                </div>
                <div className="space-y-1">
                  <p>ENTITY RECORD / PROFILE</p>
                  <p className="text-moss-200/40">INTERIOR DESIGN DOSSIER</p>
                </div>
              </div>
              <div className="scanline absolute inset-0" />
            </div>

            <div className="mt-6 border-l border-moss-300/20 pl-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-moss-200/45">
                ENTITY RECORD / PROFILE
              </p>
              <p className="font-display mt-2 text-xl font-light text-moss-50">
                Interior Design Student
              </p>
            </div>
          </motion.div>

          <div className="lg:col-span-7 lg:pl-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 1, delay: 0.15 }}
              className="panel-archive clip-frame glass-edge relative overflow-hidden p-7 md:p-9"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_0%,rgba(122,155,142,0.12),transparent_58%)]" />
              <div className="relative">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-moss-200/50">
                  ENTITY RECORD / PROFILE
                </p>
                <h3 className="font-display mt-5 text-4xl font-light leading-none text-signal-glow text-glow-soft md:text-5xl">
                  Syed Ali Fathima
                </h3>
                <div className="mt-4 space-y-1 text-moss-100/78">
                  <p className="font-display text-xl leading-snug">
                    Interior Design Student
                  </p>
                  <p className="text-base leading-relaxed">
                    Karpagam Academy of Higher Education · Third Year
                  </p>
                </div>
                <p className="mt-7 max-w-2xl text-balance text-lg leading-relaxed text-moss-50/82 md:text-xl">
                  An emerging interior designer exploring spaces through
                  atmosphere, memory, light, and human emotion. Her work
                  approaches interiors not only as functional environments, but
                  as quiet spatial experiences shaped by material, stillness,
                  and feeling.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: 0.24 }}
              className="panel-archive clip-frame mt-5 p-6"
            >
              <div className="grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2">
                {PROFILE_DETAILS.map((item) => (
                  <div
                    key={item.label}
                    className={item.wide ? "md:col-span-2" : undefined}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-moss-200/45">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-base leading-relaxed text-moss-50/82">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="mt-10 space-y-7">
              {ENTITY.manifesto.map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.1 }}
                  className="text-balance text-base leading-relaxed text-moss-100/85 md:text-lg"
                >
                  {para}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="hud-tick mt-12 h-px w-full opacity-60"
            />

            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.4 }}
              className="font-display mt-10 max-w-xl text-2xl font-light italic leading-snug text-signal-glow text-glow-soft md:text-3xl"
            >
              “{ENTITY.thesis}”
            </motion.blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
