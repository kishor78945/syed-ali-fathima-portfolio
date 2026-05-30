import HomeExperience from "@/components/archive-os/HomeExperience";
import { getDeckSectors, getFeaturedProjects } from "@/lib/archive";

export const metadata = {
  title: "Home | Syed Ali Fathima"
};

export default function HomePage() {
  return (
    <HomeExperience
      archiveSectors={getDeckSectors()}
      featuredProjects={getFeaturedProjects()}
    />
  );
}
