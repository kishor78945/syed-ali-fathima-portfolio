import ArchiveSectorView from "@/components/archive-os/ArchiveSectorView";
import { getArchiveSector, getProjectsByCategory } from "@/lib/archive";

export const metadata = {
  title: "Country Inspired | Syed Ali Fathima"
};

export default function CountryInspiredArchivePage() {
  const sector = getArchiveSector("country-inspired");

  return (
    <ArchiveSectorView
      projects={getProjectsByCategory("country-inspired")}
      sector={sector}
      storageKey="archive-country-inspired-active-index"
    />
  );
}
