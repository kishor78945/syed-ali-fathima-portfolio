import ArchiveSectorView from "@/components/archive-os/ArchiveSectorView";
import { getArchiveSector, getProjectsByCategory } from "@/lib/archive";

export const metadata = {
  title: "Organic Concepts | Syed Ali Fathima"
};

export default function OrganicConceptsArchivePage() {
  const sector = getArchiveSector("organic-concepts");

  return (
    <ArchiveSectorView
      projects={getProjectsByCategory("organic-concepts")}
      sector={sector}
      storageKey="archive-organic-concepts-active-index"
    />
  );
}
