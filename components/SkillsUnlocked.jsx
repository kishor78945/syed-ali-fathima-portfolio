"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { motion } from "framer-motion";
import { SKILLS } from "@/lib/data";

const EASE = [0.22, 1, 0.36, 1];

const NODE_LAYOUT = {
  "01": { x: "5%", y: "56%", line: [5, 56], align: "left" },
  "02": { x: "34%", y: "12%", line: [34, 12], align: "center" },
  "03": { x: "54%", y: "31%", line: [54, 31], align: "left" },
  "04": { x: "4%", y: "83%", line: [4, 83], align: "left", offset: true },
  "05": { x: "52%", y: "86%", line: [52, 86], align: "center" },
  "06": { x: "100%", y: "72%", line: [100, 72], align: "right", offset: true }
};

const CONNECTIONS = [
  ["01", "02"],
  ["02", "03"],
  ["01", "04"],
  ["02", "05"],
  ["03", "06"],
  ["04", "05"],
  ["05", "06"],
  ["03", "05"]
];

export default function SkillsUnlocked() {
  const [activeGlyph, setActiveGlyph] = useState(null);

  const activeSkill = useMemo(
    () => SKILLS.find((skill) => skill.glyph === activeGlyph),
    [activeGlyph]
  );

  return (
    <section
      id="skills"
      className="archive-section skills-resonance-section relative overflow-hidden bg-gradient-to-b from-transparent via-moss-900/18 to-transparent px-6 py-16 md:px-10 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #7a9b8e 1px, transparent 1px), linear-gradient(to bottom, #7a9b8e 1px, transparent 1px)",
          backgroundSize: "clamp(52px, 7vw, 92px) clamp(52px, 7vw, 92px)"
        }}
      />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_42%_at_44%_46%,rgba(122,155,142,0.14),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[min(36vw,420px)] bg-gradient-to-l from-void-900/70 via-void-900/22 to-transparent" />

      <div className="archive-section-inner skills-resonance-inner relative mx-auto">
        <div className="skills-resonance-header">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-moss-200/55">
              // ABILITIES INDEX
            </p>
            <h2 className="font-display mt-2 text-3xl font-light leading-none tracking-archive text-signal-glow text-glow-soft md:text-4xl">
              SPATIAL INSTRUMENTS
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-moss-100/68 md:text-base">
            Tools calibrated for atmosphere, memory, and immersive spatial
            translation.
          </p>
        </div>

        <div
          className="capability-map"
          onMouseLeave={() => setActiveGlyph(null)}
        >
          <div className="capability-safe-zone" aria-hidden="true">
            <span />
          </div>

          <motion.div
            className="capability-node-field"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <svg
              aria-hidden="true"
              className="capability-web"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {CONNECTIONS.map(([from, to]) => {
                const start = NODE_LAYOUT[from].line;
                const end = NODE_LAYOUT[to].line;
                const connected =
                  activeGlyph && (from === activeGlyph || to === activeGlyph);

                return (
                  <line
                    key={`${from}-${to}`}
                    x1={start[0]}
                    y1={start[1]}
                    x2={end[0]}
                    y2={end[1]}
                    className={clsx(
                      "capability-connection",
                      connected && "is-active"
                    )}
                  />
                );
              })}
            </svg>

            {SKILLS.map((skill, index) => {
              const layout = NODE_LAYOUT[skill.glyph];

              return (
                <CapabilityNode
                  key={skill.tool}
                  skill={skill}
                  index={index}
                  layout={layout}
                  active={activeGlyph === skill.glyph}
                  onActivate={() => setActiveGlyph(skill.glyph)}
                  onRelease={() => setActiveGlyph(null)}
                />
              );
            })}
          </motion.div>
        </div>

        <div className="skills-resonance-status">
          <span>
            {activeSkill
              ? `${activeSkill.glyph} CALIBRATED / ${activeSkill.tool}`
              : "SCAN FIELD / HOVER NODE TO CALIBRATE"}
          </span>
          <span>06 ENTRIES / RIGHT RAIL SAFE ZONE LOCKED</span>
        </div>
      </div>
    </section>
  );
}

function CapabilityNode({
  skill,
  index,
  layout,
  active,
  onActivate,
  onRelease
}) {
  return (
    <button
      type="button"
      className={clsx(
        "capability-record skill-node",
        active && "is-active",
        layout.offset && "is-offset"
      )}
      data-align={layout.align}
      style={{
        "--node-x": layout.x,
        "--node-y": layout.y,
        "--node-delay": `${index * 70}ms`
      }}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onBlur={onRelease}
      onClick={onActivate}
      aria-label={`${skill.glyph}. ${skill.tool}. ${skill.ability}. ${skill.function}`}
    >
      <span className="capability-node-beacon" aria-hidden="true" />
      <span className="capability-record-body">
        <span
          className="capability-bracket capability-bracket-tl"
          aria-hidden="true"
        />
        <span
          className="capability-bracket capability-bracket-tr"
          aria-hidden="true"
        />
        <span
          className="capability-bracket capability-bracket-bl"
          aria-hidden="true"
        />
        <span
          className="capability-bracket capability-bracket-br"
          aria-hidden="true"
        />
        <span className="capability-icon-shell" aria-hidden="true">
          <Image
            alt=""
            className="skill-icon"
            height={96}
            loading="lazy"
            src={skill.icon}
            width={96}
          />
        </span>
        <span className="capability-copy">
          <span className="capability-record-meta">
            <span className="capability-record-index">{skill.glyph}</span>
            <span className="capability-record-tool">{skill.tool}</span>
          </span>
          <span className="capability-record-name">{skill.ability}</span>
          <span className="capability-record-function">{skill.function}</span>
          <span className="capability-used">CALIBRATED</span>
        </span>
      </span>
    </button>
  );
}
