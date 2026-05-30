"use client";

import { motion } from "framer-motion";
import { CONTACT, ENTITY } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import FogLayer from "./FogLayer";

const CHANNELS = [
  {
    label: "PRIMARY SIGNAL",
    name: "Email",
    valueKey: "email",
    href: (v) => `mailto:${v}`,
    glyph: "01"
  },
  {
    label: "PROFESSIONAL UPLINK",
    name: "LinkedIn",
    valueKey: "linkedin",
    href: (v) => v,
    glyph: "02"
  },
  {
    label: "PORTFOLIO BROADCAST",
    name: "Behance",
    valueKey: "behance",
    href: (v) => v,
    glyph: "03"
  },
  {
    label: "FIELD JOURNAL",
    name: "Instagram",
    valueKey: "instagram",
    href: (v) => v,
    glyph: "04"
  }
];

export default function InitiateContact() {
  return (
    <section
      id="contact"
      className="archive-section relative grain overflow-hidden px-6 py-32 md:px-10 lg:py-40"
    >
      <FogLayer rays={5} intensity={0.6} />

      <div className="archive-section-inner relative mx-auto max-w-5xl">
        <SectionHeader
          index="04"
          eyebrow="// OPEN TRANSMISSION"
          title={
            <>
              Initiate
              <br />
              <em className="font-display italic text-moss-100">Contact.</em>
            </>
          }
          subtitle="Send a signal. The entity replies in measured intervals."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
          {CHANNELS.map((c, i) => {
            const value = CONTACT[c.valueKey];
            const isExternal = !c.href(value).startsWith("mailto:");
            return (
              <motion.a
                key={c.name}
                href={c.href(value)}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="panel-archive clip-frame glass-edge group relative flex items-center justify-between gap-6 overflow-hidden p-6 transition-colors hover:bg-void-700/40"
              >
                <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                  <span className="absolute -inset-2 bg-[radial-gradient(circle_at_20%_30%,rgba(122,155,142,0.25),transparent_60%)]" />
                </span>
                <div className="relative min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-signal text-moss-200/55">
                    /// CHANNEL · {c.glyph} · {c.label}
                  </p>
                  <p className="font-display mt-3 text-2xl font-light text-signal-glow text-glow-soft">
                    {c.name}
                  </p>
                  <p className="mt-1 truncate font-mono text-[11px] text-moss-100/80">
                    {value.replace(/^https?:\/\//, "")}
                  </p>
                </div>
                <span className="relative shrink-0 font-mono text-xs uppercase tracking-signal text-moss-200/70 transition-colors group-hover:text-signal-glow">
                  TRANSMIT →
                </span>
              </motion.a>
            );
          })}
        </div>

        {/* signal block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="panel-archive clip-frame mt-10 grid grid-cols-2 gap-4 p-6 font-mono text-[10px] uppercase tracking-signal text-moss-200/65 md:grid-cols-4"
        >
          <Cell label="LATENCY" value="≈ 48H" />
          <Cell label="STATUS" value="OPEN TO BRIEFS" />
          <Cell label="REGION" value="COIMBATORE / REMOTE" />
          <Cell label="ENTITY" value={ENTITY.name.split(" ")[0]} />
        </motion.div>

        <p className="mt-10 text-center font-mono text-[10px] uppercase tracking-signal text-moss-200/45">
          Send only what is essential. The archive is listening.
        </p>
      </div>
    </section>
  );
}

function Cell({ label, value }) {
  return (
    <div>
      <p className="text-moss-200/45">{label}</p>
      <p className="mt-1 text-moss-100">{value}</p>
    </div>
  );
}
