import PostLandingShell from "@/components/archive-os/PostLandingShell";
import ArchiveCardStack from "@/components/archive/ArchiveCardStack";
import ArchiveDepthBackground from "@/components/archive/ArchiveDepthBackground";

export default function ArchivesIndexView({ sectors }) {
  const items = sectors.map((sector, index) => ({
    id: sector.category,
    category: sector.category,
    label: sector.label,
    description: sector.description,
    href: sector.href,
    count: sector.count,
    countText: sector.countText,
    image: sector.image,
    index
  }));

  return (
    <PostLandingShell
      backdrop={<ArchiveDepthBackground />}
      hideGrid
      eyebrow="Spatial records"
      intro="Select a spatial sector to access recovered interior records."
      title="Archives"
    >
      <ArchiveCardStack items={items} initialIndex={0} />
    </PostLandingShell>
  );
}
