import { PROJECTS } from "@/lib/data";

export const ARCHIVE_SECTORS = [
  {
    category: "commercial",
    description:
      "Public, academic, adaptive reuse, and commercial interior records with clear circulation and spatial identity.",
    href: "/archives/commercial",
    image: "/Archives/Commercial%20Sector.png",
    label: "Commercial Sector"
  },
  {
    category: "experiments",
    description:
      "Cultural and atmospheric studies where memory, archive, and civic experience guide the interior language.",
    href: "/archives/experiments",
    image: "/Archives/Cultural%20experiments.png",
    label: "Cultural Experiments",
    // Removed from the visible /archives deck + home summary, but kept here so
    // the /archives/experiments route and experiments project detail pages
    // still resolve their sector metadata.
    hiddenFromDeck: true
  },
  {
    category: "state-inspired",
    description:
      "Spatial records shaped by regional memory, climate, terrain, and the quiet character of place.",
    href: "/archives/state-inspired",
    image: "/Archives/State%20Inspired.png",
    label: "State Inspired"
  },
  {
    category: "country-inspired",
    description:
      "Conceptual interiors influenced by landscape, retreat culture, rural calm, and slower spatial rituals.",
    href: "/archives/country-inspired",
    image: "/Archives/Country%20Inspired.png",
    label: "Country Inspired"
  },
  {
    category: "organic-concepts",
    description:
      "Organic concepts where material aging, botanical occupation, and soft thresholds become the design language.",
    href: "/archives/organic-concepts",
    image: "/Archives/Organic%20Concepts.png",
    label: "Organic Concepts"
  },
  {
    category: "residential",
    description:
      "Drawing records divided into commercial and residential sets, containing planning sheets, layouts, electrical, flooring, ceiling, elevation, and detail drawings.",
    href: "/archives/residential",
    image: "/Archives/2D%20Designs.png",
    label: "2D Designs"
  }
];

// 2D Designs (the "residential" sector route) is split into two subcategories.
// Each subcategory maps to a hidden project category whose records are the
// AutoCAD working-drawing PDFs, surfaced only through these subcategory pages.
export const TWO_D_SUBCATEGORIES = [
  {
    key: "commercial",
    label: "Commercial",
    category: "2d-commercial",
    href: "/archives/residential/commercial",
    description:
      "Office planning drawings, furniture layouts, flooring, electrical, and elevation records.",
    image: "/Archives/2D%20Designs.png",
    // Cinematic cover for the 2D Designs subcategory card (sits behind the
    // dark moss/charcoal overlay; does not affect the subcategory list page).
    cover: "/projects/2d-designs/Cover%20Image/Commercial.png"
  },
  {
    key: "residence",
    label: "Residence",
    category: "2d-residence",
    href: "/archives/residential/residence",
    description:
      "Residential planning drawings, furniture layouts, flooring, ceiling, electrical, detail, and elevation records.",
    image: "/Archives/2D%20Designs.png",
    cover: "/projects/2d-designs/Cover%20Image/Resident.png"
  }
];

export function getArchiveSectors() {
  return ARCHIVE_SECTORS.map((sector) => {
    // The 2D Designs card opens into two subcategories (Commercial / Residence),
    // but its count reports the total number of drawing records across both, so
    // the home panel, archives card, and landing total all reflect every sheet.
    if (sector.category === "residential") {
      const count = TWO_D_SUBCATEGORIES.reduce(
        (sum, sub) =>
          sum +
          PROJECTS.filter((project) => project.category === sub.category).length,
        0
      );
      return { ...sector, count, countText: `${count} records` };
    }
    return {
      ...sector,
      count: PROJECTS.filter(
        (project) =>
          project.category === sector.category && !project.hiddenFromArchive
      ).length
    };
  });
}

// Sectors shown in the visible /archives deck and the home archive summary.
// Excludes any sector flagged hiddenFromDeck (e.g. Cultural Experiments),
// while getArchiveSectors() still exposes them for route/detail lookups.
export function getDeckSectors() {
  return getArchiveSectors().filter((sector) => !sector.hiddenFromDeck);
}

export function getTwoDSubcategories() {
  return TWO_D_SUBCATEGORIES.map((sub) => ({
    ...sub,
    count: PROJECTS.filter((project) => project.category === sub.category).length
  }));
}

export function getTwoDSubcategory(key) {
  return getTwoDSubcategories().find((sub) => sub.key === key);
}

export function getArchiveSector(category) {
  return getArchiveSectors().find((sector) => sector.category === category);
}

export function getProjectsByCategory(category) {
  return PROJECTS.filter(
    (project) => project.category === category && !project.hiddenFromArchive
  );
}

export function getFeaturedProjects() {
  return PROJECTS.filter((project) => project.featured).slice(0, 3);
}

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug);
}

export function normalizeText(value = "") {
  return value
    .replace(/Ãƒâ€šÃ‚Â·|Ã‚Â·|Â·|·/g, " / ")
    .replace(/Ã¢â‚¬â€|â€”|—/g, " - ")
    .replace(/Ã‚Â²/g, "2")
    .replace(/\s+/g, " ")
    .trim();
}
