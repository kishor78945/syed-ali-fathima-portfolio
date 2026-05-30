import { notFound } from "next/navigation";
import ProjectCaseFileView from "@/components/archive-os/ProjectCaseFileView";
import { getArchiveSector, getProjectBySlug } from "@/lib/archive";
import { PROJECTS } from "@/lib/data";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug
  }));
}

export function generateMetadata({ params }) {
  const project = getProjectBySlug(params.slug);

  return {
    title: project
      ? `${project.title} | Syed Ali Fathima`
      : "Case File | Syed Ali Fathima"
  };
}

export default function ProjectCaseFilePage({ params }) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <ProjectCaseFileView
      project={project}
      sector={getArchiveSector(project.category)}
    />
  );
}
