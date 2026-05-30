import PostLandingShell from "@/components/archive-os/PostLandingShell";

export default function ContactView({ contact }) {
  const primaryLinks = [
    contact.email
      ? {
          href: `mailto:${contact.email}`,
          label: "Email",
          value: contact.email
        }
      : null,
    contact.instagram
      ? {
          href: contact.instagram,
          label: "Instagram",
          // Display a clean handle while the href keeps the exact full URL.
          value: contact.instagram
            .replace(/^https?:\/\//, "")
            .replace(/\?.*$/, "")
        }
      : null,
    contact.linkedin
      ? {
          href: contact.linkedin,
          label: "LinkedIn",
          // Display a clean URL while the href keeps the exact full link.
          value: contact.linkedin
            .replace(/^https?:\/\//, "")
            .replace(/\?.*$/, "")
        }
      : null
  ].filter(Boolean);

  const primaryHref = contact.email
    ? `mailto:${contact.email}`
    : primaryLinks[0]?.href;

  return (
    <PostLandingShell
      eyebrow="Transmission · Commission line"
      intro="For project inquiries, portfolio review, collaboration, and academic contact."
      title="Contact"
    >
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-stretch">
        {/* TIER 1 — parchment commission card */}
        <article className="guild-card-parchment relative h-full overflow-hidden p-[clamp(1.4rem,2.4vw,2.1rem)]">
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

          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="guild-eyebrow guild-eyebrow--ink">
              Commission · Open transmission
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a6f4c]">
              Atelier 001
            </p>
          </div>

          <div className="guild-divider-brass mt-4" aria-hidden="true">
            <span className="guild-divider-brass__pip" />
          </div>

          <h2 className="mt-5 font-serif text-[clamp(1.8rem,3.4vw,2.85rem)] font-light leading-[1.06] text-[#2a2014]">
            Open to spatial records, interiors, academic dialogue, and design
            review.
          </h2>

          <p className="mt-5 max-w-[40ch] font-serif text-base italic leading-relaxed text-[#5c4d35] md:text-lg">
            Brief the atelier with site context, intent, and timeline.
            Responses are sent within the week.
          </p>

          {primaryHref ? (
            <a
              className="guild-button-brass mt-7"
              href={primaryHref}
              rel="noopener noreferrer"
              target={primaryHref.startsWith("http") ? "_blank" : undefined}
            >
              <span aria-hidden="true">◇</span>
              <span>Open commission</span>
            </a>
          ) : (
            <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a6f4c]">
              Contact details available on request
            </p>
          )}

          <ul className="mt-7 grid gap-2 border-t border-[rgba(138,111,76,0.28)] pt-5 text-[11px] uppercase tracking-[0.2em] text-[#5c4d35]">
            <li className="flex justify-between gap-3">
              <span className="font-mono text-[#8a6f4c]">Scope</span>
              <span className="font-serif text-sm tracking-normal text-[#2a2014]">
                Residential · Commercial · Cultural
              </span>
            </li>
            <li className="flex justify-between gap-3">
              <span className="font-mono text-[#8a6f4c]">Languages</span>
              <span className="font-serif text-sm tracking-normal text-[#2a2014]">
                English · Tamil
              </span>
            </li>
            <li className="flex justify-between gap-3">
              <span className="font-mono text-[#8a6f4c]">Operating from</span>
              <span className="font-serif text-sm tracking-normal text-right text-[#2a2014]">
                Karpagam Academy of Higher Education
              </span>
            </li>
          </ul>
        </article>

        {/* TIER 2 — channel list (dark moss tiles, brass hover) */}
        <div className="guild-card-moss relative h-full p-[clamp(1.2rem,2vw,1.6rem)]">
          <span aria-hidden="true" className="guild-ornament guild-ornament--tl" />
          <span aria-hidden="true" className="guild-ornament guild-ornament--br" />

          <div className="flex items-start justify-between gap-3 border-b border-[rgba(184,150,110,0.22)] pb-4">
            <p className="guild-eyebrow">Channels</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8FAF91]">
              {String(primaryLinks.length).padStart(2, "0")} open
            </p>
          </div>

          {primaryLinks.length === 0 ? (
            <p className="mt-5 font-serif text-base text-[#B9B09D]">
              Contact details available on request.
            </p>
          ) : (
            <ul className="mt-4 grid gap-3">
              {primaryLinks.map((item) => (
                <li key={item.label}>
                  <a
                    className="guild-tile group flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C0A66A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050807] motion-reduce:transition-none"
                    href={item.href}
                    rel="noopener noreferrer"
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#d4b87a]">
                        {item.label}
                      </p>
                      <p className="mt-1 truncate font-serif text-base text-[#F3EBDD]">
                        {item.value}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8FAF91] transition-colors group-hover:text-[#d4b87a]"
                    >
                      Open →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </PostLandingShell>
  );
}
