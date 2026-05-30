import ArchiveSectorView from "@/components/archive-os/ArchiveSectorView";
import { getArchiveSector, getProjectsByCategory } from "@/lib/archive";

export const metadata = {
  title: "Cultural Experiments | Syed Ali Fathima"
};

export default function ExperimentsArchivePage() {
  const sector = getArchiveSector("experiments");

  return (
    <ArchiveSectorView
      projects={getProjectsByCategory("experiments")}
      sector={sector}
      storageKey="archive-experiments-active-index"
    />
  );
}
