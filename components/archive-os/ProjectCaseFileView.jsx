import PostLandingShell from "@/components/archive-os/PostLandingShell";
import ProjectMediaSection from "@/components/archive-os/ProjectMediaSection";
import VisualRecord from "@/components/archive-os/VisualRecord";
import WalkthroughViewerSlot from "@/components/archive-os/WalkthroughViewerSlot";
import { normalizeText } from "@/lib/archive";

export default function ProjectCaseFileView({ project, sector }) {
  const hasVisuals = Boolean(project.visuals?.length);
  const gallery = hasVisuals ? project.visuals : [null, null, null];
  const heroImage = project.heroImage ?? project.visuals?.[0];
  const walkthroughModelUrl = project.walkthrough?.modelUrl;

  // Drawing record (PDF) projects render a focused document layout instead
  // of the image/gallery/video case file.
  if (project.pdf) {
    // Single source of truth for the iframe src, "Open PDF", and "Download"
    // links, so all three always use the identical same-origin, %20-encoded
    // path (no localhost, no Windows path). Built in lib/data.js -> drawingPdf().
    const pdfUrl = project.pdf;
    if (process.env.NODE_ENV === "development") {
      // Temporary dev-only diagnostic: prints the exact PDF URL the iframe
      // loads so it can be verified in the terminal. Safe to delete anytime.
      console.log(`[PDF viewer] ${project.slug} -> ${pdfUrl}`);
    }
    return (
      <PostLandingShell
        meta={[
          project.id,
          project.breadcrumb ?? sector?.label ?? "Case file",
          project.year
        ]}
        intro={normalizeText(project.emotion)}
        title={project.title}
      >
        <section className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(18rem,0.72fr)]">
          <div className="grid gap-4">
            <CaseSection title="Overview">
              <p>{normalizeText(project.summary)}</p>
            </CaseSection>
            {project.designIntent ? (
              <CaseSection title="Design intent">
                <p>{normalizeText(project.designIntent)}</p>
              </CaseSection>
            ) : null}
          </div>

          <div className="grid content-start gap-4">
            <CaseSection title="Tools used">
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    className="border border-[rgba(216,226,203,0.16)] bg-[#0B1410]/76 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8FAF91]"
                    key={tool}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </CaseSection>
            <CaseSection title="Drawing record">
              <div className="flex flex-wrap gap-3">
                <a
                  className="border border-[#C0A66A]/50 px-4 py-2 font-mono text-[12px] uppercase tracking-[0.18em] text-[#F3EBDD] transition-colors hover:bg-[#1B3027] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C0A66A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050807] motion-reduce:transition-none"
                  href={pdfUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Open PDF
                </a>
                <a
                  className="border border-[rgba(216,226,203,0.2)] px-4 py-2 font-mono text-[12px] uppercase tracking-[0.18em] text-[#B9B09D] transition-colors hover:text-[#F3EBDD] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C0A66A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050807] motion-reduce:transition-none"
                  download
                  href={pdfUrl}
                >
                  Download PDF
                </a>
              </div>
            </CaseSection>
          </div>
        </section>

        {/* Embedded PDF viewer removed: the same-origin <iframe> preview was
            unreliable across browsers (showed a broken "refused to connect"
            box). The "Open PDF" / "Download PDF" actions in the Drawing record
            panel above cover viewing and saving the drawing. */}

        {project.drawingSummary?.length ? (
          <CaseSection title="Drawing Summary">
            <ul className="grid gap-3">
              {project.drawingSummary.map((point) => (
                <li className="flex gap-3" key={point}>
                  <span
                    aria-hidden="true"
                    className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-[#C0A66A]"
                  />
                  <span>{normalizeText(point)}</span>
                </li>
              ))}
            </ul>
          </CaseSection>
        ) : null}

        {project.processNotes?.length ? (
          <CaseSection title="Process notes">
            <ol className="grid gap-3">
              {project.processNotes.map((note, index) => (
                <li className="flex gap-3" key={note}>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C0A66A]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{normalizeText(note)}</span>
                </li>
              ))}
            </ol>
          </CaseSection>
        ) : null}
      </PostLandingShell>
    );
  }

  return (
    <PostLandingShell
      meta={[project.id, sector?.label ?? "Case file", project.year]}
      intro={normalizeText(project.emotion)}
      title={project.title}
    >
      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(20rem,0.95fr)]">
        {walkthroughModelUrl ? (
          <WalkthroughViewerSlot
            className="min-h-[22rem] xl:min-h-[34rem]"
            modelUrl={walkthroughModelUrl}
            title={project.title}
          />
        ) : (
          <VisualRecord
            className="min-h-[22rem] xl:min-h-[34rem]"
            image={heroImage}
            priority
          />
        )}

        <div className="grid gap-4">
          <CaseSection title="Overview">
            <p>{normalizeText(project.summary)}</p>
          </CaseSection>
          <CaseSection title="Design intent">
            <p>{normalizeText(project.designIntent)}</p>
          </CaseSection>
          <CaseSection title="Tools used">
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  className="border border-[rgba(216,226,203,0.16)] bg-[#0B1410]/76 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8FAF91]"
                  key={tool}
                >
                  {tool}
                </span>
              ))}
            </div>
          </CaseSection>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <CaseSection title="Process notes">
          <ol className="grid gap-3">
            {project.processNotes.map((note, index) => (
              <li className="flex gap-3" key={note}>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C0A66A]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{normalizeText(note)}</span>
              </li>
            ))}
          </ol>
        </CaseSection>

        {hasVisuals ? (
          <ProjectMediaSection
            gridClassName="grid gap-3 md:grid-cols-3"
            items={project.visuals}
            title="Gallery / visual records"
          />
        ) : (
          <CaseSection title="Gallery / visual records">
            <div className="grid gap-3 md:grid-cols-3">
              {gallery.map((image, index) => (
                <VisualRecord
                  className="min-h-[11rem]"
                  image={image}
                  key={image?.src ?? `pending-${index}`}
                />
              ))}
            </div>
          </CaseSection>
        )}
      </section>

      {project.videos?.length ? (
        <ProjectMediaSection
          gridClassName={
            project.videos.length === 1
              ? "mx-auto w-full max-w-[900px]"
              : "grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          }
          items={project.videos}
          title="Motion records / walkthrough clip"
        />
      ) : null}
    </PostLandingShell>
  );
}

function CaseSection({ children, title }) {
  return (
    <section className="border border-[rgba(216,226,203,0.16)] bg-[rgba(19,36,29,0.5)] p-5">
      <h2 className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#C0A66A]">
        {title}
      </h2>
      <div className="mt-4 text-[15px] leading-relaxed text-[#B9B09D] md:text-base">
        {children}
      </div>
    </section>
  );
}
