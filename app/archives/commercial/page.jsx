import ArchiveSectorView from "@/components/archive-os/ArchiveSectorView";
import { getArchiveSector, getProjectsByCategory } from "@/lib/archive";

export const metadata = {
  title: "Commercial Sector | Syed Ali Fathima"
};

export default function CommercialArchivesPage() {
  const sector = getArchiveSector("commercial");

  return (
    <ArchiveSectorView
      projects={getProjectsByCategory("commercial")}
      sector={sector}
      storageKey="archive-commercial-active-index"
    />
  );
}
