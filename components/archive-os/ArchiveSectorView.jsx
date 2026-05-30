import CinematicProjectGallery from "@/components/archive-os/CinematicProjectGallery";
import PostLandingDock from "@/components/archive-os/PostLandingDock";

export default function ArchiveSectorView({ projects, sector, storageKey }) {
  return (
    <main className="archive-sector-page relative min-h-[100dvh] overflow-x-hidden bg-transparent px-[clamp(1rem,3vw,2.75rem)] pb-16 pt-[clamp(4.25rem,8vh,5.5rem)] text-[#F3EBDD]">
      <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-7rem)] w-full max-w-[1440px] items-center">
        <CinematicProjectGallery
          projects={projects}
          sectorImage={sector.image}
          sectorName={sector.label}
          storageKey={storageKey}
        />
      </div>

      <PostLandingDock />
    </main>
  );
}
