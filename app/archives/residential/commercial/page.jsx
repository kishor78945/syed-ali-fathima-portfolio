import ArchiveSectorView from "@/components/archive-os/ArchiveSectorView";
import { getProjectsByCategory, getTwoDSubcategory } from "@/lib/archive";

export const metadata = {
  title: "2D Designs / Commercial | Syed Ali Fathima"
};

export default function CommercialDrawingsPage() {
  const subcategory = getTwoDSubcategory("commercial");

  return (
    <ArchiveSectorView
      projects={getProjectsByCategory("2d-commercial")}
      sector={{ label: subcategory.label, image: subcategory.image }}
      storageKey="archive-2d-commercial-active-index"
    />
  );
}
