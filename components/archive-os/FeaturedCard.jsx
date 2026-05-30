import Image from "next/image";
import Link from "next/link";

function cleanLabel(value = "") {
  return value.replace(/\s*Â·\s*/g, " / ").replace(/\s*·\s*/g, " / ");
}

export default function FeaturedCard({ project, priority = false }) {
  const palette = project.palette ?? ["#0c1612", "#406356", "#eef4ee"];

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex min-h-0 overflow-hidden border border-moss-50/16 bg-void-800/58 text-moss-50 outline-none transition duration-300 hover:border-moss-50/36 focus-visible:ring-1 focus-visible:ring-moss-50/80 focus-visible:ring-offset-2 focus-visible:ring-offset-void-900 motion-reduce:transition-none"
      aria-label={`Open case file for ${project.title}`}
    >
      <article className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden p-4 md:p-5">
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 768px) 28vw, 92vw"
            className="object-cover opacity-72 saturate-[0.78] transition duration-300 group-hover:scale-[1.02] group-hover:opacity-86 motion-reduce:transition-none"
          />
        ) : (
          <div
            className="absolute inset-0 opacity-90"
            style={{
              background: `linear-gradient(142deg, ${palette[0]} 0%, ${palette[1]} 56%, ${palette[2]} 145%)`
            }}
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-b from-void-900/16 via-void-900/24 to-void-900/82" />
        <div className="absolute left-3 top-3 h-4 w-4 border-l border-t border-moss-50/38" />
        <div className="absolute right-3 top-3 h-4 w-4 border-r border-t border-moss-50/28" />
        <div className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-moss-50/28" />
        <div className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-moss-50/38" />

        <div className="relative flex items-start justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-moss-50/62">
          <span>{project.id}</span>
          <span>{project.year}</span>
        </div>

        <div className="relative space-y-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-moss-100/62">
            {cleanLabel(project.classification)}
          </p>
          <h2 className="font-serif text-[clamp(1.7rem,4vw,2.55rem)] leading-[0.92] text-moss-50">
            {project.title}
          </h2>
          <p className="max-w-[22rem] text-base leading-snug text-moss-100/76">
            {project.emotion}
          </p>
          <div className="flex items-center gap-2 pt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-moss-50/54">
            <span className="h-px w-8 bg-moss-50/28 transition group-hover:w-12 group-hover:bg-moss-50/55 motion-reduce:transition-none" />
            Open case file
          </div>
        </div>
      </article>
    </Link>
  );
}
