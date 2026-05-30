import ArchivesIndexView from "@/components/archive-os/ArchivesIndexView";
import { getDeckSectors } from "@/lib/archive";

export const metadata = {
  title: "Archives | Syed Ali Fathima"
};

export default function ArchivesPage() {
  return <ArchivesIndexView sectors={getDeckSectors()} />;
}
