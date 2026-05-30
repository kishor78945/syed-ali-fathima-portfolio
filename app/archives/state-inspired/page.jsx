import ArchiveSectorView from "@/components/archive-os/ArchiveSectorView";
import { getArchiveSector, getProjectsByCategory } from "@/lib/archive";

export const metadata = {
  title: "State Inspired | Syed Ali Fathima"
};

export default function StateInspiredArchivePage() {
  const sector = getArchiveSector("state-inspired");

  return (
    <ArchiveSectorView
      projects={getProjectsByCategory("state-inspired")}
      sector={sector}
      storageKey="archive-state-inspired-active-index"
    />
  );
}
