import Image from "next/image";
import PostLandingShell from "@/components/archive-os/PostLandingShell";

// TEMPORARY profile-only perf-debug flag. When true, the .profile-perf-debug
// class on the root strips every expensive visual effect on Profile (and only
// Profile) so we can confirm whether lag is paint-driven. Flip to false once
// the culprit is identified and permanently stripped.
const PROFILE_PERF_DEBUG = true;

const FIELDS = [
  ["Name", "Syed Ali Fathima"],
  ["Role", "Interior Designer"],
  ["Academic identity", "Interior Design Student"],
  ["Institution", "Karpagam Academy of Higher Education"],
  ["Stage", "Final Year"],
  ["Design language", "Atmospheric · Emotional · Cinematic · Human-Centered"]
];

const DESIGN_STATS = [
  ["Spatial Sensitivity", 92],
  ["Material Understanding", 88],
  ["Light Composition", 90],
  ["Concept Development", 86],
  ["Technical Drafting", 89]
];

const EQUIPMENT = [
  {
    tool: "AutoCAD",
    role: "Measured base layer",
    src: "/actual-icons/cad actual icon.svg"
  },
  {
    tool: "SketchUp",
    role: "Spatial blocking",
    src: "/actual-icons/sketchup actual icon.svg"
  },
  {
    tool: "Blender",
    role: "Form & material",
    src: "/actual-icons/blender actual icon.svg"
  },
  {
    tool: "D5 Render",
    role: "Atmosphere render",
    src: "/actual-icons/d5 actual icon.png"
  },
  {
    tool: "Enscape",
    role: "Walkthrough preview",
    size: 44,
    src: "/actual-icons/Enscape actual icon.svg"
  },
  {
    tool: "Unreal Engine",
    role: "Immersive simulation",
    src: "/actual-icons/unreal actual icon.svg"
  },
  {
    tool: "Photoshop",
    role: "Visual composition",
    src: "/actual-icons/Photoshop.png"
  },
  {
    tool: "3ds Max",
    role: "Detailed modeling",
    src: "/actual-icons/3d%20max.jpg"
  },
  {
    tool: "Revit",
    role: "BIM documentation",
    src: "/actual-icons/revit.webp"
  },
  {
    tool: "Canva",
    role: "Presentation design",
    src: "/actual-icons/canva.webp"
  }
];

export default function ProfileView({ entity }) {
  return (
    <PostLandingShell
      eyebrow="Entity dossier"
      intro="A measured record of the designer behind the spatial archives."
      profileTone
    >
      <div
        className={`profile-page-root flex flex-col gap-6 md:gap-8${
          PROFILE_PERF_DEBUG ? " profile-perf-debug" : ""
        }`}
      >
        {/* TOP ROW — hero identity card + personal infos */}
        <div>
          <p className="profile-section-eyebrow mb-4 font-mono text-[10px] uppercase tracking-[0.26em] text-[#d4b87a]">
            [ 01 ] // Dossier
          </p>
          <section className="profile-hero-stage relative isolate grid gap-5 overflow-hidden md:gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-start">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 z-0 select-none font-serif font-light uppercase leading-none text-[#F3EBDD] opacity-[0.09]"
              style={{ fontSize: "clamp(7rem, 14vw, 14rem)" }}
            >
              Profile
            </span>
          {/* ===== TIER 1 · HERO IDENTITY CARD ===== */}
          <article
            aria-label="Entity identity card"
            className="profile-hero-frame relative z-10 h-full"
          >
            <div className="profile-hero-card h-full">
              <span
                aria-hidden="true"
                className="profile-hero-bracket profile-hero-bracket--tl"
              />
              <span
                aria-hidden="true"
                className="profile-hero-bracket profile-hero-bracket--br"
              />

              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#d4b87a]">
                  // ENTITY · 001
                </p>
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#8FAF91]">
                  Dossier · Active
                </p>
              </div>

              <div className="relative mt-5">
                <div className="profile-hero-portrait relative aspect-[3/4] w-full max-h-[420px]">
                  <Image
                    alt="Syed Ali Fathima — portrait"
                    src="/Profile%20Photo/New%20SAF.png"
                    fill
                    decoding="async"
                    quality={72}
                    sizes="(max-width: 1024px) 92vw, 420px"
                    className="object-cover object-top opacity-95"
                    priority
                  />
                </div>

                <div className="profile-lv-seal" aria-label="Level twenty-one">
                  <div>
                    <span className="profile-lv-seal__label">LV</span>
                    <span className="profile-lv-seal__value">21</span>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#d4b87a]">
                  Designation
                </p>
                <h2 className="mt-2 font-serif text-[clamp(1.65rem,2.4vw,2.1rem)] font-light leading-[1.04] text-[#F3EBDD]">
                  Syed Ali Fathima
                </h2>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#8FAF91]">
                  Interior Designer
                </p>
              </div>

              <div className="profile-hero-divider" aria-hidden="true">
                <span className="profile-hero-divider__pip" />
              </div>

              <dl className="grid grid-cols-1 gap-3 font-mono text-[10px] uppercase tracking-[0.18em]">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-[#7F8D7B]">Mission code</dt>
                  <dd className="text-[#F3EBDD]">Spatial Emotion</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-[#7F8D7B]">Sector</dt>
                  <dd className="text-[#F3EBDD]">Interior Design</dd>
                </div>
              </dl>

              <div className="mt-6 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.22em] text-[#8FAF91]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#d4b87a] shadow-[0_0_8px_rgba(212,184,122,0.7)]" />
                Final year · Active record
              </div>
            </div>
          </article>

          {/* ===== RIGHT COLUMN — personal infos + statement ===== */}
          <div className="relative z-10 flex flex-col gap-5 md:gap-6">
          {/* ===== TIER 2 · PERSONAL INFO CARD — parchment guild dossier ===== */}
          <section aria-label="Personal information">
            <div className="guild-card-parchment relative overflow-hidden p-[clamp(1.4rem,2.2vw,2rem)]">
              <span
                aria-hidden="true"
                className="guild-ornament guild-ornament--tl guild-ornament--on-parchment"
              />
              <span
                aria-hidden="true"
                className="guild-ornament guild-ornament--tr guild-ornament--on-parchment"
              />
              <span
                aria-hidden="true"
                className="guild-ornament guild-ornament--bl guild-ornament--on-parchment"
              />
              <span
                aria-hidden="true"
                className="guild-ornament guild-ornament--br guild-ornament--on-parchment"
              />

              <div className="flex items-start justify-between gap-4 pb-4">
                <p className="guild-eyebrow guild-eyebrow--ink">
                  Personal infos
                </p>
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#8a6f4c]">
                  06 fields
                </p>
              </div>
              <div className="guild-divider-brass mb-2" aria-hidden="true">
                <span className="guild-divider-brass__pip" />
              </div>

              <dl>
                {FIELDS.map(([label, value]) => (
                  <div
                    className="grid items-baseline gap-1 border-b border-[rgba(138,111,76,0.22)] py-3 last:border-0 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-4"
                    key={label}
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a6f4c]">
                      {label}
                    </dt>
                    <dd className="font-serif text-base leading-snug text-[#2a2014] md:text-lg">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* ===== TIER 3 · BIO STATEMENT CARD (now stacked under personal infos) ===== */}
          <div>
            <p className="profile-section-eyebrow mb-4 font-mono text-[10px] uppercase tracking-[0.26em] text-[#d4b87a]">
              [ 02 ] // Statement
            </p>
            <section aria-label="Entity statement" className="w-full">
              <div className="profile-bio-card">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#d4b87a]">
                  // Designer statement · Approach 001
                </p>
                <div className="profile-bio-card__body !mx-0 !max-w-none mt-4">
                  <p className="font-serif text-[clamp(1.3rem,2.1vw,1.85rem)] font-light italic leading-[1.4] text-[#F3EBDD]">
                    {entity.bio}
                  </p>
                  <p className="mt-5 text-right font-mono text-[9px] uppercase tracking-[0.24em] text-[#8FAF91]">
                    — Archive 001 · Spatial Emotion
                  </p>
                </div>
              </div>
            </section>
          </div>
          </div>
          </section>
        </div>

        {/* BOTTOM ROW — design stats + equipment loadout */}
        <div className="profile-section-below-fold">
          <p className="profile-section-eyebrow mb-4 font-mono text-[10px] uppercase tracking-[0.26em] text-[#d4b87a]">
            [ 03 ] // Calibration
          </p>
          <section className="grid gap-5 md:gap-6 lg:grid-cols-2 lg:items-stretch">
          {/* ===== TIER 4 · DESIGN STATS CARD ===== */}
          <section aria-label="Design stats" className="h-full">
            <div className="profile-stats-card h-full">
              <div className="flex items-start justify-between gap-4 border-b border-[rgba(216,226,203,0.08)] pb-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#d4b87a]">
                  Design stats
                </p>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7F8D7B]">
                  Atmospheric calibration
                </p>
              </div>

              <div className="mt-6 space-y-5">
                {DESIGN_STATS.map(([label, value]) => (
                  <div key={label}>
                    <div className="mb-2 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em]">
                      <span className="text-[#B9B09D]">{label}</span>
                      <span className="text-[#d4b87a]">{value}</span>
                    </div>
                    <div className="profile-statbar-row">
                      <span
                        aria-hidden="true"
                        className="profile-statbar-bracket"
                      >
                        ⌐
                      </span>
                      <div className="profile-statbar-track">
                        <div
                          className="profile-statbar-fill"
                          style={{ width: `${value}%` }}
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        className="profile-statbar-bracket"
                      >
                        ¬
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ===== TIER 5 · EQUIPMENT LOADOUT CARD ===== */}
          <section aria-label="Equipment loadout" className="h-full">
            <div className="profile-equipment-card h-full">
              <div className="flex items-start justify-between gap-4 border-b border-[rgba(216,226,203,0.08)] pb-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#d4b87a]">
                  Equipment loadout
                </p>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7F8D7B]">
                  10 instruments
                </p>
              </div>

              <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {EQUIPMENT.map((eq, idx) => {
                  const iconSize = eq.size ?? 36;

                  return (
                    <li
                      className="profile-equipment-tile-frame"
                      key={eq.tool}
                      tabIndex={0}
                    >
                      <div className="profile-equipment-tile">
                        <span
                          aria-hidden="true"
                          className="profile-equipment-tile__index"
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="profile-equipment-icon-frame grid h-14 w-14 place-items-center">
                          <span className="profile-equipment-icon-plate">
                            <Image
                              alt=""
                              className="profile-equipment-icon-image"
                              decoding="async"
                              height={64}
                              loading="lazy"
                              src={eq.src}
                              style={{
                                filter: "none",
                                height: iconSize,
                                mixBlendMode: "normal",
                                objectFit: "contain",
                                opacity: 1,
                                width: iconSize
                              }}
                              width={64}
                            />
                          </span>
                        </div>
                        <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.22em] text-[#8FAF91]">
                          {eq.tool}
                        </p>
                        <p className="mt-1 font-serif text-sm leading-tight text-[#F3EBDD]">
                          {eq.role}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
          </section>
        </div>
      </div>
    </PostLandingShell>
  );
}
