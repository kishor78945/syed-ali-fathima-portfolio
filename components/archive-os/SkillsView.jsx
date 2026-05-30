"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import clsx from "clsx";
import { motion, useReducedMotion } from "motion/react";
import AdaptivePillNav from "@/components/AdaptivePillNav";

const SkillsAvatarScene = dynamic(
  () => import("@/components/skills/SkillsAvatarScene"),
  {
    ssr: false,
    loading: () => (
      <div className="grid h-full min-h-[360px] place-items-center bg-[#0B1410]/55 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#B9B09D]">
          Loading avatar record
        </p>
      </div>
    )
  }
);

const ACTUAL_ICON_PATHS = {
  AutoCAD: {
    className: "",
    src: "/actual-icons/cad actual icon.svg"
  },
  SketchUp: {
    className: "",
    src: "/actual-icons/sketchup actual icon.svg"
  },
  Blender: {
    className: "",
    src: "/actual-icons/blender actual icon.svg"
  },
  "D5 Render": {
    className: "",
    src: "/actual-icons/d5 actual icon.png"
  },
  Enscape: {
    className: "",
    size: 44,
    src: "/actual-icons/Enscape actual icon.svg"
  },
  "Unreal Engine": {
    className: "",
    src: "/actual-icons/unreal actual icon.svg"
  },
  Photoshop: {
    className: "",
    src: "/actual-icons/Photoshop.png"
  },
  "3ds Max": {
    className: "",
    src: "/actual-icons/3d%20max.jpg"
  },
  Revit: {
    className: "",
    src: "/actual-icons/revit.webp"
  },
  Canva: {
    className: "",
    src: "/actual-icons/canva.webp"
  }
};

const LOADOUT_DETAILS = {
  AutoCAD: {
    role: "Measured base layer",
    description:
      "A drafting instrument for accurate plans, sections, technical alignments, and measured interior decisions before the atmosphere is built.",
    stats: [
      ["Precision Mapping", 96],
      ["Technical Drafting", 92],
      ["Spatial Planning", 88]
    ]
  },
  SketchUp: {
    role: "Spatial blocking instrument",
    description:
      "Used to shape early massing, interior proportions, furniture placement, and readable spatial volumes.",
    stats: [
      ["Spatial Synthesis", 94],
      ["Concept Form", 90],
      ["Interior Blocking", 89]
    ]
  },
  Blender: {
    role: "Form and material instrument",
    description:
      "Used for organic form exploration, modeling, surface studies, and visual experiments beyond rigid drafting.",
    stats: [
      ["Organic Form", 91],
      ["Modeling", 88],
      ["Material Study", 86]
    ]
  },
  "D5 Render": {
    role: "Atmosphere rendering instrument",
    description:
      "Used to translate light, mood, material, and emotional ambience into cinematic interior visuals.",
    stats: [
      ["Lighting", 94],
      ["Mood Rendering", 92],
      ["Atmosphere", 95]
    ]
  },
  Enscape: {
    role: "Walkthrough preview instrument",
    description:
      "Used for real-time spatial previews, environmental visualization, and quick immersive design checking.",
    stats: [
      ["Walkthrough Preview", 90],
      ["Environmental Visualization", 88],
      ["Presentation Flow", 86]
    ]
  },
  "Unreal Engine": {
    role: "Immersive simulation instrument",
    description:
      "Used for real-time environments, first-person walkthroughs, spatial interaction, and cinematic navigation.",
    stats: [
      ["Real-time Navigation", 89],
      ["Spatial Experience", 92],
      ["Immersive Simulation", 90]
    ]
  },
  Photoshop: {
    role: "Post-production and presentation refinement",
    description:
      "Used for mood boards, texture correction, presentation graphics, and final visual polish.",
    stats: [
      ["Visual Editing", 90],
      ["Presentation Design", 88],
      ["Composition Control", 86]
    ]
  },
  "3ds Max": {
    role: "Complex interior and furniture modeling",
    description:
      "Used for detailed spatial forms, furniture assets, refined geometry, and advanced interior visualization workflows.",
    stats: [
      ["Modeling Precision", 88],
      ["Asset Detailing", 86],
      ["Scene Building", 84]
    ]
  },
  Revit: {
    role: "Structured design documentation",
    description:
      "Used for BIM-based plans, coordinated building information, technical documentation, and organized design development.",
    stats: [
      ["BIM Workflow", 86],
      ["Documentation", 88],
      ["Spatial Coordination", 84]
    ]
  },
  Canva: {
    role: "Portfolio and visual communication",
    description:
      "Used for clean layouts, design boards, social presentation assets, and quick visual storytelling.",
    stats: [
      ["Layout Design", 88],
      ["Visual Storytelling", 86],
      ["Presentation Clarity", 90]
    ]
  }
};

// Derive rarity tier from the highest stat. Used only to choose the
// card-level border/glow accent (.skills-equipment-slot--{tier}); the
// visible LEGENDARY / RARE / UNCOMMON badge has been removed.
function getRarityTier(stats) {
  const peak = stats.reduce((max, [, v]) => (v > max ? v : max), 0);
  if (peak >= 95) return "legendary";
  if (peak >= 90) return "rare";
  return "uncommon";
}

export default function SkillsView({ skills }) {
  const shouldReduceMotion = useReducedMotion();
  const enrichedSkills = useMemo(
    () =>
      skills.map((skill) => ({
        ...skill,
        actualIcon:
          ACTUAL_ICON_PATHS[skill.tool] ?? {
            className: "",
            src: skill.icon
          }
      })),
    [skills]
  );
  const [selectedTool, setSelectedTool] = useState(
    enrichedSkills[0]?.tool ?? "AutoCAD"
  );

  const selectedSkill = useMemo(
    () =>
      enrichedSkills.find((skill) => skill.tool === selectedTool) ??
      enrichedSkills[0],
    [selectedTool, enrichedSkills]
  );

  const selectedDetails =
    LOADOUT_DETAILS[selectedSkill?.tool] ?? LOADOUT_DETAILS.AutoCAD;
  const selectedIconSize = selectedSkill?.actualIcon.size ?? 36;

  // touch / pointer detection — gates tooltips, key hints, keyboard nav
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(pointer: coarse)");
    setIsCoarsePointer(mq.matches);
    const handler = (e) => setIsCoarsePointer(e.matches);
    if (mq.addEventListener) {
      mq.addEventListener("change", handler);
      return () => mq.removeEventListener("change", handler);
    }
    mq.addListener(handler);
    return () => mq.removeListener(handler);
  }, []);

  // CHANGE 5: typewriter for the description in the right panel
  const [typedDescription, setTypedDescription] = useState(
    selectedDetails.description
  );
  useEffect(() => {
    const full = selectedDetails.description;
    if (shouldReduceMotion) {
      setTypedDescription(full);
      return undefined;
    }
    setTypedDescription("");
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setTypedDescription(full.slice(0, i));
      if (i >= full.length) {
        window.clearInterval(id);
      }
    }, 25);
    return () => window.clearInterval(id);
  }, [selectedTool, selectedDetails.description, shouldReduceMotion]);

  // CHANGE 7: trigger a one-shot avatar snap rotation on tool switch
  const avatarWrapperRef = useRef(null);
  const isFirstSelection = useRef(true);
  useEffect(() => {
    if (isFirstSelection.current) {
      isFirstSelection.current = false;
      return undefined;
    }
    if (shouldReduceMotion) return undefined;
    const el = avatarWrapperRef.current;
    if (!el) return undefined;
    el.classList.remove("is-snapping");
    // force reflow so the next add restarts the keyframe animation
    // eslint-disable-next-line no-unused-expressions
    el.offsetWidth;
    el.classList.add("is-snapping");
    const t = window.setTimeout(() => {
      el.classList.remove("is-snapping");
    }, 650);
    return () => window.clearTimeout(t);
  }, [selectedTool, shouldReduceMotion]);

  // CHANGE 8: keyboard navigation — 1-6 select, arrows cycle, scroll into view
  const slotRefs = useRef([]);
  useEffect(() => {
    if (isCoarsePointer) return undefined;
    const handler = (e) => {
      const t = e.target;
      if (
        t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.tagName === "SELECT" ||
          t.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const currentIndex = enrichedSkills.findIndex(
        (s) => s.tool === selectedTool
      );

      if (/^[0-9]$/.test(e.key)) {
        // "1"–"9" pick slots 1–9 (indices 0–8); "0" picks slot 10 (index 9).
        const idx = e.key === "0" ? 9 : parseInt(e.key, 10) - 1;
        if (enrichedSkills[idx]) {
          e.preventDefault();
          setSelectedTool(enrichedSkills[idx].tool);
          slotRefs.current[idx]?.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: shouldReduceMotion ? "auto" : "smooth"
          });
        }
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        const next = (currentIndex + 1) % enrichedSkills.length;
        setSelectedTool(enrichedSkills[next].tool);
        slotRefs.current[next]?.scrollIntoView({
          block: "nearest",
          inline: "nearest",
          behavior: shouldReduceMotion ? "auto" : "smooth"
        });
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        const prev =
          (currentIndex - 1 + enrichedSkills.length) % enrichedSkills.length;
        setSelectedTool(enrichedSkills[prev].tool);
        slotRefs.current[prev]?.scrollIntoView({
          block: "nearest",
          inline: "nearest",
          behavior: shouldReduceMotion ? "auto" : "smooth"
        });
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [enrichedSkills, selectedTool, shouldReduceMotion, isCoarsePointer]);

  return (
    <motion.main
      animate={{ opacity: 1 }}
      className="skills-page-root home-archive relative min-h-[100dvh] overflow-x-hidden bg-[#050807] px-[clamp(1rem,3vw,2.75rem)] pb-28 pt-[clamp(5.75rem,8vw,7rem)] text-[#F3EBDD] md:pb-10"
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.42 }}
    >
      <div className="home-archive-grid pointer-events-none absolute inset-0" />
      <div className="home-archive-fog pointer-events-none absolute inset-0" />
      <div className="home-archive-grain pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(0,0,0,0.7)_100%)]" />

      <AdaptivePillNav />

      <div className="relative z-10 mx-auto flex w-full max-w-[1480px] flex-col gap-[clamp(1.25rem,2.5vw,2rem)]">
        <header className="grid gap-7 border-b border-[rgba(216,226,203,0.13)] pb-[clamp(1rem,2vw,1.35rem)] lg:grid-cols-1 lg:items-end">
          <div className="lg:max-w-[48rem] lg:justify-self-end lg:text-right">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#d4b87a]">
              ABILITIES INDEX / DESIGN LOADOUT
            </p>
            <h1 className="mt-3 pb-2 font-serif text-[clamp(3.35rem,6.2vw,6.8rem)] font-light leading-[0.93] text-[#F3EBDD]">
              Spatial Instruments
            </h1>
            <p className="ml-auto max-w-2xl text-[15px] leading-relaxed text-[#B9B09D] md:text-base">
              Tools calibrated for atmosphere, memory, and immersive spatial
              translation.
            </p>
          </div>
        </header>

        <section className="relative overflow-hidden bg-[#0B1410]/90 p-[clamp(0.8rem,1.6vw,1.25rem)] shadow-[0_28px_80px_rgba(0,0,0,0.28)]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_58%_35%,rgba(143,175,145,0.14),transparent_48%),radial-gradient(ellipse_at_20%_78%,rgba(192,166,106,0.07),transparent_42%)]" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.045] [background-image:repeating-linear-gradient(0deg,rgba(243,235,221,0.24)_0_1px,transparent_1px_4px)]" />
          <div className="pointer-events-none absolute left-4 top-4 h-5 w-5 border-l border-t border-[#C0A66A]/45" />
          <div className="pointer-events-none absolute right-4 top-4 h-5 w-5 border-r border-t border-[#C0A66A]/30" />
          <div className="pointer-events-none absolute bottom-4 left-4 h-5 w-5 border-b border-l border-[#C0A66A]/30" />
          <div className="pointer-events-none absolute bottom-4 right-4 h-5 w-5 border-b border-r border-[#C0A66A]/45" />

          <div className="relative grid gap-5 lg:h-[clamp(37rem,calc(100dvh-18.5rem),48rem)] lg:grid-cols-[minmax(15rem,0.68fr)_minmax(27rem,1.18fr)_minmax(20rem,0.86fr)] lg:items-stretch">
            <aside className="order-2 flex min-w-0 flex-col lg:order-1 lg:min-h-0">
              <div className="mb-4 hidden items-center justify-between border-b border-[rgba(216,226,203,0.1)] pb-3 lg:flex">
                <p className="skills-section-label">Equipment slots</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7F8D7B]">
                  10 loaded
                </p>
              </div>

              <div className="skills-equipment-grid flex gap-3 overflow-x-auto pb-2 lg:grid lg:min-h-0 lg:flex-1 lg:auto-rows-[clamp(170px,17vh,200px)] lg:grid-cols-2 lg:gap-3 lg:overflow-y-auto lg:overflow-x-hidden lg:pb-0 lg:pr-1.5">
                {enrichedSkills.map((skill, index) => {
                  const active = selectedSkill?.tool === skill.tool;
                  const slotDetails =
                    LOADOUT_DETAILS[skill.tool] ?? LOADOUT_DETAILS.AutoCAD;
                  const cardRarityClass = `skills-equipment-slot--${getRarityTier(slotDetails.stats)}`;
                  // Locked to 34 across every card so the icon plate row
                  // reads identically (Enscape's prior 42 override made D5
                  // and its neighbours look mismatched).
                  const iconSize = 34;

                  return (
                    <motion.button
                      animate={{ opacity: 1, y: 0 }}
                      aria-pressed={active}
                      className={clsx(
                        "skills-equipment-slot group relative min-h-[7.8rem] min-w-[10.2rem] overflow-visible border bg-[#13241D]/38 p-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C0A66A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050807] lg:min-h-0 lg:min-w-0",
                        cardRarityClass,
                        active
                          ? "skills-equipment-slot--active border-[rgba(184,150,110,0.6)] text-[#F3EBDD]"
                          : "border-[rgba(216,226,203,0.11)] text-[#B9B09D] hover:border-[rgba(184,150,110,0.6)]"
                      )}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: 14 }
                      }
                      key={skill.tool}
                      onClick={() => setSelectedTool(skill.tool)}
                      ref={(el) => {
                        slotRefs.current[index] = el;
                      }}
                      transition={{
                        delay: shouldReduceMotion ? 0 : index * 0.04,
                        duration: shouldReduceMotion ? 0 : 0.32
                      }}
                      type="button"
                      whileHover={
                        shouldReduceMotion
                          ? undefined
                          : { y: -5, scale: 1.006 }
                      }
                      whileTap={
                        shouldReduceMotion ? undefined : { scale: 0.99 }
                      }
                    >
                      <span className="pointer-events-none absolute left-2 top-2 z-[2] h-3 w-3 border-l border-t border-[#F3EBDD]/30" />
                      <span className="pointer-events-none absolute right-2 top-2 z-[2] h-3 w-3 border-r border-t border-[#F3EBDD]/16" />
                      <span className="pointer-events-none absolute bottom-2 left-2 z-[2] h-3 w-3 border-b border-l border-[#F3EBDD]/16" />
                      <span className="pointer-events-none absolute bottom-2 right-2 z-[2] h-3 w-3 border-b border-r border-[#F3EBDD]/30" />
                      <span
                        className={clsx(
                          "pointer-events-none absolute inset-x-4 top-0 z-[2] h-px",
                          active ? "bg-[#C0A66A]" : "bg-[#8FAF91]/20"
                        )}
                      />
                      <span
                        aria-hidden="true"
                        className="skills-equipment-slot__number"
                      >
                        {skill.glyph}
                      </span>
                      <span className="relative z-[3] flex h-full flex-col justify-between gap-3">
                        <span className="flex items-start justify-between gap-3">
                          <span className="equipmentIcon relative grid h-16 w-16 shrink-0 place-items-center rounded-sm border border-[rgba(198,168,105,0.28)] bg-[rgba(5,12,9,0.72)] shadow-[inset_0_1px_10px_rgba(0,0,0,0.32)]">
                            <span className="iconPlate">
                              <Image
                                alt=""
                                className={clsx(
                                  "relative z-[4] block object-contain opacity-100 mix-blend-normal transition-transform duration-300 motion-reduce:transition-none",
                                  skill.actualIcon.className,
                                  !active && "group-hover:scale-105"
                                )}
                                height={72}
                                src={skill.actualIcon.src}
                                style={{
                                  filter: "none",
                                  height: iconSize,
                                  mixBlendMode: "normal",
                                  objectFit: "contain",
                                  opacity: 1,
                                  width: iconSize
                                }}
                                width={72}
                              />
                            </span>
                          </span>
                        </span>
                        <span className="skills-equipment-slot__text">
                          <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-[#8FAF91]">
                            {skill.tool}
                          </span>
                          <span className="skills-equipment-slot__title mt-1 block font-serif font-light text-[#F3EBDD]">
                            {skill.ability}
                          </span>
                        </span>
                      </span>

                      {/* CHANGE 4: hover tooltip, desktop only via CSS */}
                      <span
                        className="skills-tooltip"
                        role="tooltip"
                        aria-hidden="true"
                      >
                        <span className="skills-tooltip__name">
                          {skill.tool}
                        </span>
                        <span className="skills-tooltip__desc">
                          {slotDetails.role}
                        </span>
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </aside>

            <div className="order-1 min-h-[390px] overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(143,175,145,0.12),transparent_55%),linear-gradient(180deg,rgba(5,8,7,0.02),rgba(5,8,7,0.6))] lg:order-2 lg:min-h-0">
              <div className="relative h-full min-h-[390px] lg:min-h-0">
                <div className="pointer-events-none absolute inset-x-[15%] bottom-[7%] h-20 rounded-full bg-[#8FAF91]/12 blur-2xl" />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(216,226,203,0.035)_1px,transparent_1px),linear-gradient(0deg,rgba(216,226,203,0.03)_1px,transparent_1px)] bg-[size:64px_64px] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
                <div className="absolute left-4 top-4 z-10 font-mono text-[9px] uppercase tracking-[0.24em] text-[#7F8D7B]">
                  Avatar calibration / orbit enabled
                </div>
                <div className="absolute bottom-4 left-4 z-10 font-mono text-[9px] uppercase tracking-[0.22em] text-[#d4b87a]">
                  Spatial instrument host
                </div>
                {/* CHANGE 7: wrapper that receives the snap-rotate animation */}
                <div ref={avatarWrapperRef} className="skills-avatar-wrapper">
                  <SkillsAvatarScene />
                </div>
              </div>
            </div>

            <aside className="skills-instrument-panel order-3 min-h-0 bg-[#13241D]/42 p-[clamp(1rem,1.5vw,1.35rem)] lg:overflow-y-auto">
              <motion.div
                animate={{ opacity: 1, x: 0, y: 0 }}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, x: 18, y: 6 }
                }
                key={selectedSkill?.tool}
                transition={{ duration: shouldReduceMotion ? 0 : 0.28 }}
              >
                  <div className="flex items-start justify-between gap-4 border-b border-[rgba(216,226,203,0.11)] pb-5">
                    <div className="min-w-0 flex-1">
                      <p className="skills-section-label">
                        Selected instrument
                      </p>
                      {/* FIX 3: clamped title, single line with ellipsis */}
                      <h2 className="skills-instrument-title mt-3 font-serif font-light text-[#F3EBDD]">
                        {selectedSkill?.tool}
                      </h2>
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8FAF91]">
                        {selectedSkill?.ability}
                      </p>
                    </div>
                    {selectedSkill ? (
                      <span className="skillIcon relative grid h-14 w-14 shrink-0 place-items-center rounded-sm border border-[rgba(198,168,105,0.28)] bg-[rgba(5,12,9,0.72)] shadow-[inset_0_1px_10px_rgba(0,0,0,0.32)]">
                        <span className="iconPlate">
                          <Image
                            alt=""
                            className={clsx(
                              "relative z-[4] object-contain opacity-100 mix-blend-normal",
                              selectedSkill.actualIcon.className
                            )}
                            height={80}
                            src={selectedSkill.actualIcon.src}
                            style={{
                              filter: "none",
                              height: selectedIconSize,
                              mixBlendMode: "normal",
                              objectFit: "contain",
                              opacity: 1,
                              width: selectedIconSize
                            }}
                            width={80}
                          />
                        </span>
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-5">
                    <p className="skills-section-label">Role in workflow</p>
                    <p className="mt-2 font-serif text-xl font-light leading-tight text-[#F3EBDD]">
                      {selectedDetails.role}
                    </p>
                    {/* CHANGE 5: typewriter description — fixed-height container
                        avoids reflow jitter as characters are revealed */}
                    <p
                      aria-label={selectedDetails.description}
                      className="mt-3 min-h-[4.5rem] text-[15px] leading-relaxed text-[#B9B09D]"
                    >
                      {typedDescription}
                    </p>
                  </div>

                  {/* FIX 4: brass divider before stat bars */}
                  <hr className="skills-instrument-divider" aria-hidden="true" />

                  {/* CHANGE 1 / FIX 1: stat-bar fill (value% wide, scaleX 0→1)
                      with staggered start and ⌐ ¬ corner brackets */}
                  <div className="space-y-4">
                    {selectedDetails.stats.map(([label, value], idx) => (
                      <div key={label}>
                        <div className="mb-2 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em]">
                          <span className="text-[#B9B09D]">{label}</span>
                          <span className="text-[#d4b87a]">{value}</span>
                        </div>
                        <div className="skills-statbar-row">
                          <span
                            className="skills-statbar-bracket"
                            aria-hidden="true"
                          >
                            ⌐
                          </span>
                          <div className="skills-statbar-track">
                            <div
                              className="skills-statbar-fill"
                              style={{
                                width: `${value}%`,
                                animationDelay: shouldReduceMotion
                                  ? "0ms"
                                  : `${idx * 100}ms`
                              }}
                            />
                          </div>
                          <span
                            className="skills-statbar-bracket"
                            aria-hidden="true"
                          >
                            ¬
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 border-t border-[rgba(216,226,203,0.11)] pt-4">
                    <p className="skills-section-label">Function line</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#B9B09D]">
                      {selectedSkill?.function}
                    </p>
                  </div>
              </motion.div>
            </aside>
          </div>
        </section>
      </div>
    </motion.main>
  );
}
