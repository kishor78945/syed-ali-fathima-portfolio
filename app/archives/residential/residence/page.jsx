import ArchiveSectorView from "@/components/archive-os/ArchiveSectorView";
import { getProjectsByCategory, getTwoDSubcategory } from "@/lib/archive";

export const metadata = {
  title: "2D Designs / Residence | Syed Ali Fathima"
};

export default function ResidenceDrawingsPage() {
  const subcategory = getTwoDSubcategory("residence");

  return (
    <ArchiveSectorView
      projects={getProjectsByCategory("2d-residence")}
      sector={{ label: subcategory.label, image: subcategory.image }}
      storageKey="archive-2d-residence-active-index"
    />
  );
}
