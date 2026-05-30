"use client";

import { PROJECTS } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import ProjectCard from "./ProjectCard";
import FogLayer from "./FogLayer";
import SevillaViewport from "./sevilla/SevillaViewport";

export default function EarthArchives() {
  return (
    <section
      id="archives"
      className="relative grain overflow-hidden px-6 py-32 md:px-10 lg:py-40"
    >
      <FogLayer rays={4} intensity={0.45} />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          index="03"
          eyebrow="// EARTH ARCHIVES · RECOVERED STRUCTURES"
          title={
            <>
              Spatial
              <br />
              <em className="font-display italic text-moss-100">Records</em>
            </>
          }
          subtitle="Design fragments retrieved from the entity's working drives — each a small thesis on how a room can feel."
        />

        {/* Sevilla cinematic viewport — additive, scoped, self-contained */}
        <SevillaViewport />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-moss-300/15 pt-6 font-mono text-[10px] uppercase tracking-signal text-moss-200/45">
          <span>// ARCHIVE INTEGRITY · 98.4%</span>
          <span>{PROJECTS.length} FILES INDEXED</span>
        </div>
      </div>
    </section>
  );
}
