export const ENTITY = {
  name: "SYED ALI FATHIMA",
  institution: "Karpagam Academy of Higher Education",
  discipline: "B.Design Interior Designing",
  designation: "Interior Design Student",
  role: "Interior Designer",
  academicStage: "Final Year",
  designLanguage: "Atmospheric · Emotional · Cinematic · Human-Centered",
  thesis: "An entity designing spaces for human emotion.",
  bio:
    "I am an interior design student exploring spatial experiences through organic forms, materiality, light, and digital integration. My work ranges from contemporary and technology-driven interiors featuring holograms and digital displays to spaces inspired by traditional art styles and cultural elements. I aim to create interiors that are immersive, visually distinctive, and emotionally connected to the people who experience them.",
  manifesto: [
    "She drafts thresholds where light, material, and stillness shape how a room is remembered.",
    "Her practice studies interiors as emotional atmospheres as much as functional plans.",
    "Each record is a measured translation of mood into spatial form."
  ]
};

export const SKILLS = [
  {
    ability: "Precision Mapping",
    tool: "AutoCAD",
    icon: "/icons/autocad.png",
    intent: "Technical drafting and measured spatial planning.",
    function: "Technical drafting and measured spatial planning.",
    usedFor: "Plans, sections, layout precision.",
    glyph: "01"
  },
  {
    ability: "Spatial Synthesis",
    tool: "SketchUp",
    icon: "/icons/sketchup.png",
    intent: "Rapid massing and volumetric exploration.",
    function: "Rapid massing and volumetric exploration.",
    usedFor: "Concept form and early space testing.",
    glyph: "02"
  },
  {
    ability: "Organic Form Manipulation",
    tool: "Blender",
    icon: "/icons/blender.png",
    intent: "Expressive geometries beyond rigid drafting.",
    function: "Expressive geometries beyond rigid drafting.",
    usedFor: "Spatial experimentation and atmosphere.",
    glyph: "03"
  },
  {
    ability: "Atmospheric Rendering",
    tool: "D5 Render",
    icon: "/icons/d5-render.png",
    intent: "Mood, light, and emotional visualization.",
    function: "Mood, light, and emotional visualization.",
    usedFor: "Presentation imagery and cinematic visualization.",
    glyph: "04"
  },
  {
    ability: "Environmental Visualization",
    tool: "Enscape",
    icon: "/icons/enscape.png",
    intent: "Immersive previews and walkthrough-ready representation.",
    function: "Immersive previews and walkthrough-ready representation.",
    usedFor: "Walkthrough-ready design representation.",
    glyph: "05"
  },
  {
    ability: "Immersive Space Simulation",
    tool: "Unreal Engine",
    icon: "/icons/unreal-engine.png",
    intent: "Navigable environments with cinematic spatial depth.",
    function: "Navigable environments with cinematic spatial depth.",
    usedFor: "Interactive spatial storytelling.",
    glyph: "06"
  },
  {
    ability: "Visual Composition",
    tool: "Photoshop",
    icon: "/actual-icons/Photoshop.png",
    intent: "Image refinement and atmospheric presentation finishing.",
    function: "Image refinement and atmospheric presentation finishing.",
    usedFor: "Mood boards, texture correction, and presentation polish.",
    glyph: "07"
  },
  {
    ability: "Detailed Modeling",
    tool: "3ds Max",
    icon: "/actual-icons/3d%20max.jpg",
    intent: "Detailed interior modeling and spatial asset development.",
    function: "Detailed interior modeling and spatial asset development.",
    usedFor: "Furniture assets, refined geometry, complex interior models.",
    glyph: "08"
  },
  {
    ability: "BIM Documentation",
    tool: "Revit",
    icon: "/actual-icons/revit.webp",
    intent: "Building information modeling and technical project coordination.",
    function: "Building information modeling and technical project coordination.",
    usedFor: "BIM plans, coordinated documentation, organized design development.",
    glyph: "09"
  },
  {
    ability: "Presentation Design",
    tool: "Canva",
    icon: "/actual-icons/canva.webp",
    intent: "Fast visual communication and portfolio presentation layouts.",
    function: "Fast visual communication and portfolio presentation layouts.",
    usedFor: "Design boards, portfolio layouts, social presentation assets.",
    glyph: "10"
  }
];

// ---------------------------------------------------------------------------
// 2D Designs drawing records
// ---------------------------------------------------------------------------
// These are AutoCAD working-drawing PDFs grouped under the "2D Designs" sector
// (route /archives/residential) split into Commercial and Residence. They reuse
// the existing PDF case-file template via /projects/[slug]. Their categories
// ("2d-commercial" / "2d-residence") are intentionally NOT registered as
// ARCHIVE_SECTORS, so they never surface in the main archive carousel — they
// are reached only through the 2D Designs subcategory pages.

// Encode a raw filename (which may contain single OR double spaces) for use in
// a public URL. We encode each space as %20 so double spaces survive intact.
function drawingPdf(folder, file) {
  return `/projects/2d-designs/${folder}/${file.split(" ").join("%20")}`;
}

const ORGANIC_IMAGE_FILE = /\.(?:jpe?g|png|webp)$/i;
const ORGANIC_EXCLUDED_MEDIA_NAME = /cover|hero|thumbnail|preview|card/i;

function organicAsset(folder, file) {
  return `/projects/Organic%20Archives/${folder
    .split(" ")
    .join("%20")}/${file.split(" ").join("%20")}`;
}

function cleanMediaLabel(file) {
  return file
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function organicCoverSrc(file) {
  return organicAsset("Cover Images", file);
}

function organicHeroImage(projectTitle, src) {
  return {
    title: `${projectTitle} Cover`,
    src,
    alt: `${projectTitle} cover`,
    type: "render"
  };
}

function organicProjectSheets(projectTitle, folder, files) {
  if (ORGANIC_EXCLUDED_MEDIA_NAME.test(folder)) return [];

  return files
    .filter(
      (file) =>
        typeof file === "string" &&
        ORGANIC_IMAGE_FILE.test(file) &&
        !ORGANIC_EXCLUDED_MEDIA_NAME.test(file)
    )
    .map((file) => {
      const title = cleanMediaLabel(file);

      return {
        title,
        src: organicAsset(folder, file),
        alt: `${projectTitle} - ${title}`,
        type: "board"
      };
    });
}

const ORGANIC_COVERS = {
  chemistryLab: organicCoverSrc("Chem Lab.png"),
  computerLab: organicCoverSrc("Comp Lab.png"),
  danceFloor: organicCoverSrc("Dance Floor.png"),
  library: organicCoverSrc("LIB.png")
};

const COMMERCIAL_DRAWINGS = [
  {
    title: "Plan",
    slug: "2d-commercial-plan",
    file: "OFFICE PLAN WORKING DRAWING.pdf",
    summary:
      "Office floor plan working drawing covering layout, partitions, and spatial planning."
  },
  {
    title: "Furniture Layout",
    slug: "2d-commercial-furniture-layout",
    file: "OFFICE FURNITURE WORKING DRAWING.pdf",
    summary:
      "Office furniture layout working drawing documenting workstation and furniture placement."
  },
  {
    title: "Flooring",
    slug: "2d-commercial-flooring",
    file: "OFFICE  FLOORING  WORKING DRAWING.pdf",
    summary:
      "Office flooring working drawing detailing floor finishes, patterns, and material zones."
  },
  {
    title: "Electrical",
    slug: "2d-commercial-electrical",
    file: "OFFICE  ELECTRICAL  WORKING DRAWING.pdf",
    summary:
      "Office electrical working drawing recording points, circuits, and lighting positions."
  },
  {
    title: "Elevation",
    slug: "2d-commercial-elevation",
    file: "OFFICE  ELEVATION  WORKING DRAWING.pdf",
    summary:
      "Office elevation working drawing capturing wall treatments and vertical design detail."
  }
];

const RESIDENCE_DRAWINGS = [
  {
    title: "Plan",
    slug: "2d-residence-plan",
    file: "PLAN WORKING DRAWING.pdf",
    summary:
      "Residential floor plan working drawing covering layout, rooms, and circulation."
  },
  {
    title: "Furniture Layout 1",
    slug: "2d-residence-furniture-layout-1",
    file: "FURNITURE LAYOUT 1 WORKING DRAWING.pdf",
    summary:
      "Residential furniture layout working drawing (set 1) documenting furniture placement."
  },
  {
    title: "Furniture Layout 2",
    slug: "2d-residence-furniture-layout-2",
    file: "FURNITURE LAYOUT 2 WORKING DRAWING.pdf",
    summary:
      "Residential furniture layout working drawing (set 2) documenting furniture placement."
  },
  {
    title: "Flooring Layout 1",
    slug: "2d-residence-flooring-layout-1",
    file: "FLOORING LAYOUT 1 WORKING DRAWING.pdf",
    summary:
      "Residential flooring layout working drawing (set 1) detailing floor finishes and zones."
  },
  {
    title: "Flooring Layout 2",
    slug: "2d-residence-flooring-layout-2",
    file: "FLOORING LAYOUT 2 WORKING DRAWING.pdf",
    summary:
      "Residential flooring layout working drawing (set 2) detailing floor finishes and zones."
  },
  {
    title: "False Ceiling 1",
    slug: "2d-residence-false-ceiling-1",
    file: "FALSE CEILING LAYOUT 1 WORKING DRAWING.pdf",
    summary:
      "False ceiling layout working drawing (set 1) documenting ceiling design and levels."
  },
  {
    title: "False Ceiling 2",
    slug: "2d-residence-false-ceiling-2",
    file: "FALSE CEILING LAYOUT 2 WORKING DRAWING.pdf",
    summary:
      "False ceiling layout working drawing (set 2) documenting ceiling design and levels."
  },
  {
    title: "Electrical 1",
    slug: "2d-residence-electrical-1",
    file: "ELECTRICAL LAYOUT 1 WORKING DRAWING.pdf",
    summary:
      "Electrical layout working drawing (set 1) recording points, circuits, and lighting."
  },
  {
    title: "Electrical 2",
    slug: "2d-residence-electrical-2",
    file: "ELECTRICAL LAYOUT 2 WORKING DRAWING.pdf",
    summary:
      "Electrical layout working drawing (set 2) recording points, circuits, and lighting."
  },
  {
    title: "Window Details",
    slug: "2d-residence-window-details",
    file: "WINDOW DETAIL WORKING DRAWING.pdf",
    summary:
      "Window detail working drawing documenting window sizes, sections, and detailing."
  },
  {
    title: "Door Details",
    slug: "2d-residence-door-details",
    file: "DOOR DETAIL WORKING DRAWING.pdf",
    summary:
      "Door detail working drawing documenting door sizes, sections, and detailing."
  },
  {
    title: "Kitchen Elevation 1",
    slug: "2d-residence-kitchen-elevation-1",
    file: "KITCHEN ELEVATION 1 WORKING DRAWING.pdf",
    summary:
      "Kitchen elevation working drawing (set 1) capturing cabinetry and wall detail."
  },
  {
    title: "Kitchen Elevation 2",
    slug: "2d-residence-kitchen-elevation-2",
    file: "KITCHEN ELEVATION 2 WORKING DRAWING.pdf",
    summary:
      "Kitchen elevation working drawing (set 2) capturing cabinetry and wall detail."
  },
  {
    title: "Toilet 1",
    slug: "2d-residence-toilet-1",
    file: "TOILET 1 WORKING DRAWING.pdf",
    summary:
      "Toilet working drawing (set 1) documenting fixtures, layout, and elevation detail."
  },
  {
    title: "Toilet 2",
    slug: "2d-residence-toilet-2",
    file: "TOILET 2 WORKING DRAWING.pdf",
    summary:
      "Toilet working drawing (set 2) documenting fixtures, layout, and elevation detail."
  },
  {
    title: "Wardrobe",
    slug: "2d-residence-wardrobe",
    file: "WARDROBE DETAIL WORKING DRAWING.pdf",
    summary:
      "Wardrobe detail working drawing documenting internal divisions and elevation detail."
  },
  {
    title: "Bedroom",
    slug: "2d-residence-bedroom",
    file: "BEDROOM ELEVATION WORKING DRAWING.pdf",
    summary:
      "Bedroom elevation working drawing capturing wall treatments and vertical design detail."
  }
];

// Drawing Summary points (Purpose / What it communicates / How it supports
// documentation) for each 2D Designs sheet. Grounded in the readable text and
// visible annotations extracted from each PDF — no invented measurements.
const DRAWING_SUMMARIES = {
  // -- Commercial -----------------------------------------------------------
  "2d-commercial-plan": [
    "This sheet sets out the overall office floor plan, defining the reception, manager room, meeting room, workstation, and storage areas.",
    "It communicates the spatial organisation, room relationships, and circulation across the office interior.",
    "As a scaled AutoCAD working drawing, it forms the base reference that every other office sheet is coordinated against."
  ],
  "2d-commercial-furniture-layout": [
    "This sheet documents the proposed furniture arrangement across the reception, meeting room, manager, storage, and workstation zones.",
    "It communicates placement logic, usable space, and circulation between the furnished areas.",
    "It supports technical coordination by fixing furniture positions as a clear AutoCAD working document."
  ],
  "2d-commercial-flooring": [
    "This sheet defines the flooring layout for the office interior, mapping finish zones across each space.",
    "It communicates how floor finishes are distributed and where material transitions occur between areas.",
    "It supports documentation and site execution by recording the flooring scheme as a coordinated AutoCAD working drawing."
  ],
  "2d-commercial-electrical": [
    "This sheet sets out the electrical layout for the office, locating switchboards, ceiling lighting, centralised AC, and service points.",
    "It communicates switching arrangements, fixture positions, and mounting heights referenced from finished floor level.",
    "It supports electrical coordination and installation by presenting the points and circuits as a clear AutoCAD working document."
  ],
  "2d-commercial-elevation": [
    "This sheet presents the office interior elevations across the reception, meeting room, manager room, and workstation areas.",
    "It communicates wall treatments, finishes, and the vertical design intent through annotated surfaces such as wall paint and panelling.",
    "It supports documentation by translating the plan into measured vertical views as a coordinated AutoCAD working drawing."
  ],
  // -- Residence ------------------------------------------------------------
  "2d-residence-plan": [
    "This sheet documents the ground and first floor plans of the residence, defining the living, sleeping, service, and utility spaces.",
    "It communicates room organisation, circulation, and the relationship between interior spaces across both floors.",
    "As a scaled AutoCAD working drawing, it acts as the base reference coordinated by all subsequent residential layout sheets."
  ],
  "2d-residence-furniture-layout-1": [
    "This sheet documents the ground floor furniture arrangement, covering the master bedroom, guest bedroom, living, kitchen, and supporting spaces.",
    "It communicates placement logic, usable space, and circulation between the furnished ground floor areas.",
    "It supports technical coordination by fixing furniture positions as a clear AutoCAD working document."
  ],
  "2d-residence-furniture-layout-2": [
    "This sheet documents the first floor furniture arrangement, covering the master bedrooms, study, family living, gym, and balcony areas.",
    "It communicates placement, usable space, and circulation across the upper floor.",
    "It supports technical coordination by fixing furniture positions as a clear AutoCAD working document."
  ],
  "2d-residence-flooring-layout-1": [
    "This sheet sets out the ground floor flooring layout with an accompanying tile specification for each area.",
    "It communicates the distribution of floor finishes, tile types, sizes, and finishes across rooms as recorded in the tile schedule.",
    "It supports procurement and execution by documenting the flooring scheme as a coordinated AutoCAD working drawing."
  ],
  "2d-residence-flooring-layout-2": [
    "This sheet sets out the first floor flooring layout with its tile specification across the upper-floor spaces.",
    "It communicates floor finish distribution and the tile types and sizes assigned to each area in the schedule.",
    "It supports procurement and execution by documenting the flooring scheme as a coordinated AutoCAD working drawing."
  ],
  "2d-residence-false-ceiling-1": [
    "This sheet documents the ground floor false ceiling layout, defining ceiling zones and their levels.",
    "It communicates false ceiling shapes, levels referenced from finished floor level, and how the ceiling is organised across spaces.",
    "It supports ceiling coordination and installation as a clear AutoCAD working drawing."
  ],
  "2d-residence-false-ceiling-2": [
    "This sheet documents the first floor false ceiling layout, defining ceiling zones and their levels.",
    "It communicates false ceiling shapes, levels referenced from finished floor level, and the ceiling organisation on the upper floor.",
    "It supports ceiling coordination and installation as a clear AutoCAD working drawing."
  ],
  "2d-residence-electrical-1": [
    "This sheet sets out the ground floor electrical layout, locating switchboards, lighting, fans, and AC and power points.",
    "It communicates switching arrangements, fixture positions, and mounting heights referenced from finished floor level.",
    "It supports electrical coordination and installation as a clear AutoCAD working document."
  ],
  "2d-residence-electrical-2": [
    "This sheet sets out the first floor electrical layout, locating switchboards, lighting, fans, and power points across the upper floor.",
    "It communicates switching arrangements, fixture positions, and mounting heights referenced from finished floor level.",
    "It supports electrical coordination and installation as a clear AutoCAD working document."
  ],
  "2d-residence-window-details": [
    "This sheet provides window details, presenting plans and elevations for the residence's window types.",
    "It communicates window proportions, frame and shutter make-up, and sill and lintel levels through inside and outside views.",
    "It supports fabrication and installation by documenting the windows as measured AutoCAD details."
  ],
  "2d-residence-door-details": [
    "This sheet provides door details, presenting elevations, plans, and sections for the residence's door types.",
    "It communicates door proportions, frame and panel make-up, and levels through elevation and section views.",
    "It supports fabrication and installation by documenting the doors as measured AutoCAD details."
  ],
  "2d-residence-kitchen-elevation-1": [
    "This sheet presents kitchen interior elevations, detailing the cabinetry and wall arrangement.",
    "It communicates the vertical kitchen design, including cabinet layout and annotated finishes such as cabinetry, wall tiling, and skirting.",
    "It supports joinery and site coordination by recording the kitchen elevations as a clear AutoCAD working drawing."
  ],
  "2d-residence-kitchen-elevation-2": [
    "This sheet continues the kitchen interior elevations with further cabinetry and appliance arrangement.",
    "It communicates the vertical kitchen design across additional elevations, including cabinets, the hob and chimney zone, and annotated finishes.",
    "It supports joinery and site coordination by recording the kitchen elevations as a clear AutoCAD working drawing."
  ],
  "2d-residence-toilet-1": [
    "This sheet presents the toilet interior elevations, detailing fixtures and wall finishes.",
    "It communicates the vertical layout of sanitary fixtures, wall tiling, and ceiling levels across the elevation views.",
    "It supports plumbing and finishing coordination as a clear AutoCAD working drawing."
  ],
  "2d-residence-toilet-2": [
    "This sheet presents the interior elevations of the second toilet, detailing fixtures and wall finishes.",
    "It communicates the vertical layout of sanitary fixtures, wall tiling, and ceiling levels across the elevation views.",
    "It supports plumbing and finishing coordination as a clear AutoCAD working drawing."
  ],
  "2d-residence-wardrobe": [
    "This sheet provides wardrobe details, presenting elevations of the internal divisions and storage arrangement.",
    "It communicates the wardrobe layout — hanging, drawer, and open storage zones — with annotated finishes such as walnut-finish plywood.",
    "It supports joinery and fabrication by documenting the wardrobe as a measured AutoCAD detail."
  ],
  "2d-residence-bedroom": [
    "This sheet presents the bedroom interior elevations, detailing wall treatments and built-in furniture.",
    "It communicates the vertical bedroom design, including the bed head board, bay window, and storage, with annotated wall finishes such as panelling and paint.",
    "It supports interior and joinery coordination by recording the bedroom elevations as a clear AutoCAD working drawing."
  ]
};

function buildDrawingRecords(drawings, { folder, category, breadcrumb, idPrefix }) {
  return drawings.map((drawing, index) => ({
    id: `${idPrefix}-${String(index + 1).padStart(2, "0")}`,
    slug: drawing.slug,
    category,
    featured: false,
    title: drawing.title,
    classification: breadcrumb,
    breadcrumb,
    year: "2026",
    emotion:
      "Drawing records, planning sheets, layouts, and technical design documentation.",
    previewSummary: drawing.summary,
    summary: drawing.summary,
    designIntent:
      "Documented as a clean, readable 2D working drawing for review, coordination, and execution.",
    tools: ["AutoCAD"],
    palette: ["#0b1410", "#3a4a3f", "#c0a66a"],
    pdf: drawingPdf(folder, drawing.file),
    // Archive card cover reuses the 2D Designs sector art (no render exists).
    cardImage: "/Archives/2D%20Designs.png",
    drawingSummary: DRAWING_SUMMARIES[drawing.slug],
    visuals: []
  }));
}

export const TWO_D_DRAWINGS = [
  ...buildDrawingRecords(COMMERCIAL_DRAWINGS, {
    folder: "Commercial",
    category: "2d-commercial",
    breadcrumb: "2D Designs / Commercial",
    idPrefix: "DC"
  }),
  ...buildDrawingRecords(RESIDENCE_DRAWINGS, {
    folder: "Residence",
    category: "2d-residence",
    breadcrumb: "2D Designs / Residence",
    idPrefix: "DR"
  })
];

export const PROJECTS = [
  {
    id: "P-002",
    slug: "echoes-of-the-forgotten-library",
    category: "experiments",
    featured: false,
    title: "Echoes of the Forgotten Library",
    classification: "Adaptive Reuse / Civic Archive",
    year: "2024",
    emotion: "Memory shelved against rising damp.",
    summary:
      "A derelict colonial archive reimagined as a public reading vault where planting, filtered rain, and restored stacks create a living civic interior.",
    designIntent:
      "To preserve the emotional residue of an abandoned archive while making it readable, generous, and usable as a public interior.",
    tools: ["SketchUp", "Enscape", "AutoCAD"],
    palette: ["#1f342c", "#7a9b8e", "#cde0d3"],
    visuals: [],
    processNotes: [
      "The missing roof was treated as a design opportunity rather than a defect.",
      "Reading carrels sit below the old floor line so the archive shelves regain scale.",
      "Planting and rainwater are composed as atmosphere, not decoration."
    ],
    case: [
      "A new tensile canopy filters daylight through climbing plants.",
      "The central nave remains open enough to hold civic gatherings and quiet reading.",
      "Steel stacks are stabilized and softened with moss, fern, and controlled humidity."
    ]
  },
  {
    id: "P-003",
    slug: "lumen-vault",
    category: "country-inspired",
    featured: false,
    // Hidden from the Country Inspired archive carousel + sector count.
    // The detail page/route stays intact.
    hiddenFromArchive: true,
    title: "Lumen Vault",
    classification: "Wellness Pavilion / Concept",
    year: "2025",
    emotion: "A room remembering the shape of the morning.",
    summary:
      "A single-volume wellness pavilion designed as an instrument for daylight, where fins, floor reflectance, and acoustic quietness shape the body experience.",
    designIntent:
      "To make light the primary spatial material, with the room acting as a calibrated vessel for morning, pause, and recovery.",
    tools: ["Blender", "D5 Render", "Unreal Engine"],
    palette: ["#0c1612", "#5a8270", "#f4e9c8"],
    visuals: [],
    processNotes: [
      "The project began as a subtractive study: the room is what remains after light is allowed in.",
      "North-facing fins reduce glare while keeping the interior luminous.",
      "Acoustic damping is embedded into the fin geometry rather than applied as a visible layer."
    ],
    case: [
      "A reflective floor doubles available daylight without additional fixtures.",
      "The pavilion is kept monolithic so the atmosphere reads as one continuous volume.",
      "The design privileges calm, orientation, and the slow passage of time."
    ]
  },
  {
    id: "P-004",
    slug: "the-mossbound-pavilion",
    category: "organic-concepts",
    featured: false,
    // Hidden from the Organic Concepts carousel + sector count so the sector
    // surfaces the Organic Archives project set. The detail page/route stays
    // intact for direct access.
    hiddenFromArchive: true,
    title: "The Mossbound Pavilion",
    classification: "Botanical Threshold / Coimbatore",
    year: "2024",
    emotion: "The forest given permission to walk indoors.",
    summary:
      "A timber and weathered-steel pavilion that invites moss, lichen, and rain to soften its lower thresholds over time.",
    designIntent:
      "To design a threshold that accepts age and biological occupation as part of the final interior language.",
    tools: ["SketchUp", "Enscape", "Blender"],
    palette: ["#0d1310", "#2f4a40", "#a3c2ad"],
    visuals: [],
    processNotes: [
      "Joinery details collect water deliberately to encourage controlled moss growth.",
      "The pavilion is designed to change slowly, not remain visually fixed.",
      "Native species were prioritized in the planting logic."
    ],
    case: [
      "The lower 600mm is treated as an active biological edge.",
      "Visitors pass through a softened entry garden before reaching the main room.",
      "Weathering is used as a design collaborator."
    ]
  },
  {
    id: "P-005",
    slug: "threshold-of-silence",
    category: "residential",
    featured: false,
    // Hidden from the 2D Designs (residential) archive section + count.
    // The detail page/route stays intact.
    hiddenFromArchive: true,
    title: "Threshold of Silence",
    classification: "Boutique Residential Retreat / Concept",
    year: "2026",
    emotion: "The pause between a knock and an answer.",
    summary:
      "A residential retreat concept where antechambers, dimming corridors, and softened acoustic edges slow the body before each room is revealed.",
    previewSummary:
      "A quiet residential retreat shaped through dimming corridors, acoustic softness, and gradual spatial reveals that slow the body before each room opens.",
    dossier: {
      scope: "Residential retreat concept",
      role: "Spatial concept + atmosphere study",
      status: "Concept record"
    },
    designIntent:
      "To study how domestic thresholds can create emotional decompression before privacy, rest, and arrival.",
    tools: ["AutoCAD", "SketchUp", "D5 Render"],
    palette: ["#080b09", "#3a4641", "#dfeae0"],
    visuals: [],
    processNotes: [
      "Each suite is preceded by a compression chamber finished in dark stained oak.",
      "Lighting is choreographed in stages so the room appears gradually.",
      "Mechanical noise is buffered away from the main residential zones."
    ],
    case: [
      "The plan creates short pauses between public and private rooms.",
      "Material darkness is used to heighten the release into brighter spaces.",
      "The retreat values quiet sequencing over decorative complexity."
    ]
  },
  {
    id: "P-006",
    slug: "cathedral-of-lost-time",
    category: "commercial",
    featured: false,
    // Hidden from the Commercial archive carousel + sector count. The
    // detail page/route stays intact; it just no longer surfaces as a card.
    hiddenFromArchive: true,
    title: "Cathedral of Lost Time",
    classification: "Adaptive Reuse / Mill Conversion",
    year: "2025",
    emotion: "Industry quieted into reverence.",
    summary:
      "A decommissioned cotton mill reimagined as a contemplative civic and commercial interior, with machinery stabilized as spatial memory.",
    designIntent:
      "To convert industrial residue into a public interior that feels reverent without erasing the building's working past.",
    tools: ["AutoCAD", "Blender", "Unreal Engine"],
    palette: ["#040605", "#406356", "#cfe5d6"],
    visuals: [],
    processNotes: [
      "Original machines are catalogued before any intervention is proposed.",
      "The turbine well becomes a reflecting pool and orientation marker.",
      "Filtered clerestory light brings dignity back to the loom hall."
    ],
    case: [
      "Eighty percent of the original machinery remains in place.",
      "Mezzanine paths let visitors read the old production floor from above.",
      "Rainwater cooling is treated as both performance and atmosphere."
    ]
  },
  {
    id: "P-007",
    slug: "classroom-interior-walkthrough",
    category: "commercial",
    featured: false,
    // Hidden from the Commercial archive carousel + sector count. The
    // detail page/route stays intact.
    hiddenFromArchive: true,
    title: "Classroom Interior Walkthrough",
    classification: "Learning Interior / Walkthrough Study",
    year: "2026",
    emotion: "A classroom composed for focus, warmth, and movement.",
    summary:
      "A walkthrough-led classroom interior study focused on readable circulation, warm material cues, and a calm learning atmosphere.",
    designIntent:
      "To test how a classroom can feel ordered and human while still supporting movement, attention, and presentation-based learning.",
    tools: ["SketchUp", "Enscape", "Unreal Engine"],
    palette: ["#0b1410", "#1b3027", "#c0a66a"],
    visuals: [],
    walkthrough: {
      available: false,
      label: "Enter Walkthrough",
      message: "Walkthrough model pending export."
    },
    processNotes: [
      "The walkthrough format is used to review circulation and sightlines at human scale.",
      "Furniture placement supports both lecture focus and small-group interaction.",
      "Material warmth is balanced with clear surfaces for a calm learning environment."
    ],
    case: [
      "The main axis keeps teacher, board, and student movement legible.",
      "Storage and display zones are kept quiet so the room does not feel cluttered.",
      "Lighting is planned to reduce visual fatigue during long study periods."
    ]
  },
  {
    id: "P-008",
    slug: "traditional-residence-walkthrough",
    category: "residential",
    featured: false,
    // Hidden from the 2D Designs (residential) archive section + count.
    // The detail page/route stays intact.
    hiddenFromArchive: true,
    title: "Traditional Residence Walkthrough",
    classification: "Interactive Interior Walkthrough",
    year: "2026",
    emotion: "A residence reviewed at walking pace, room by room.",
    summary:
      "An optimized browser-based residential walkthrough prepared for live spatial review.",
    previewSummary:
      "A traditional residence translated into a live browser walkthrough, built lean enough for smooth review while preserving the atmosphere of a client-facing spatial experience.",
    dossier: {
      scope: "Residential walkthrough",
      role: "Model optimization + web review",
      status: "Browser-ready review"
    },
    designIntent:
      "To make the traditional residence readable as an interactive interior model while keeping the web experience lightweight.",
    tools: ["SketchUp", "Blender", "Three.js"],
    palette: ["#0b1410", "#1b3027", "#c0a66a"],
    visuals: [],
    walkthrough: {
      available: true,
      label: "Live Walkthrough",
      modelUrl: "/Models/residential_walkthrough_lite.glb"
    },
    processNotes: [
      "The model is optimized for browser viewing rather than offline rendering.",
      "Orbit and pan controls support measured review of the residential layout.",
      "The scene avoids postprocessing so the walkthrough remains responsive."
    ],
    case: [
      "The walkthrough opens directly in the case file as a live model viewer.",
      "The web GLB replaces the heavier offline export for daily review.",
      "Lighting and navigation are kept restrained to prioritize performance."
    ]
  },
  {
    id: "P-009",
    slug: "creative-arts-karnataka-inspired-interior",
    category: "state-inspired",
    featured: true,
    title: "Creative Arts Karnataka Inspired Interior",
    classification: "Creative Arts Interior / Karnataka Heritage",
    year: "2026",
    emotion: "Karnataka's craft memory carried into a quiet contemporary interior.",
    // Home "Featured Spatial Records" card copy (home-only; archive uses
    // previewSummary, detail page uses summary).
    featuredSummary:
      "A creative arts interior shaped by Karnataka's regional palette, ornament rhythm, and craft language.",
    previewSummary:
      "Karnataka's craft memory retold as a calm, contemporary creative-arts interior.",
    summary:
      "A creative arts interior shaped by Karnataka's regional palette, ornament rhythm, and craft language, retold through measured contemporary spatial moves.",
    designIntent:
      "To translate Karnataka's visual and material memory into a calm, contemporary creative arts interior without resorting to literal pastiche.",
    tools: ["SketchUp", "D5 Render", "Photoshop"],
    palette: ["#1b2a22", "#7a5a2f", "#d9c79a"],
    // Card-only cover for the State Inspired archive carousel. The detail
    // gallery still uses the boards in `visuals` below; this clean cover
    // keeps the archive card legible instead of a busy board crop.
    cardImage: "/projects/creative-arts-karnataka/hero2.png",
    visuals: [
      {
        title: "Hero Board",
        src: "/projects/creative-arts-karnataka/hero.jpg",
        alt: "Creative Arts Karnataka inspired interior — hero board",
        type: "board"
      },
      {
        title: "Concept Board",
        src: "/projects/creative-arts-karnataka/concept-board.png",
        alt: "Concept board for the Karnataka inspired creative arts interior",
        type: "board"
      },
      {
        title: "Interior Views Board",
        src: "/projects/creative-arts-karnataka/interior-views-board.png",
        alt: "Interior views board for the Karnataka inspired creative arts interior",
        type: "board"
      }
    ],
    videos: [
      {
        title: "Creative Arts Karnataka Walkthrough",
        src: "/projects/creative-arts-karnataka/creative-arts-karnataka.mp4",
        type: "video"
      }
    ],
    processNotes: [
      "Karnataka craft references were studied as proportional and tonal cues rather than direct ornament.",
      "Material palette balances earthy regional tones with calmer contemporary surfaces.",
      "Walkthrough shots were captured to study atmosphere across multiple spatial moments."
    ],
    case: [
      "The interior reads as a creative arts space first, with Karnataka heritage carried in restrained material and color cues.",
      "Sequenced shots step through the space to record mood at different vantage points.",
      "Boards document the concept logic and the resolved interior views side by side."
    ]
  },
  {
    id: "P-010",
    slug: "lifestyle-design-commercial-interior",
    category: "commercial",
    featured: true,
    title: "Lifestyle Design Commercial Interior",
    classification: "Commercial Interior / Lifestyle Experience",
    year: "2026",
    emotion:
      "A commercial interior concept shaped around atmosphere, display, movement, and lifestyle-driven spatial experience.",
    // Home "Featured Spatial Records" card copy (home-only).
    featuredSummary:
      "A commercial lifestyle interior shaped around atmosphere, display, circulation, and refined customer experience.",
    summary:
      "A commercial lifestyle interior study shaped around atmosphere, display, circulation, and a refined customer-facing spatial experience.",
    previewSummary:
      "A commercial lifestyle interior shaped around atmosphere, display, circulation, and a refined customer experience.",
    designIntent:
      "The project is designed to translate a commercial lifestyle brief into a polished interior environment where movement, visibility, lighting, and brand atmosphere work together. The space should feel functional, memorable, and visually refined.",
    tools: ["SketchUp", "D5 Render", "AutoCAD", "Photoshop"],
    palette: ["#0b1410", "#7a5a2f", "#d9c79a"],
    // Card-only cinematic cover for the Commercial archive carousel. The
    // detail gallery still uses the boards in `visuals` below; this clean
    // render keeps the archive card from looking like a cropped board.
    cardImage: "/projects/lifestyle-design/Hero2.png",
    visuals: [
      {
        title: "Hero Board",
        src: "/projects/lifestyle-design/hero.jpg",
        alt: "Lifestyle Design commercial interior — hero board",
        type: "board"
      },
      {
        title: "Concept Board",
        src: "/projects/lifestyle-design/concept-board.png",
        alt: "Concept board for the Lifestyle Design commercial interior",
        type: "board"
      },
      {
        title: "Interior Views Board",
        src: "/projects/lifestyle-design/interior-views-board.png",
        alt: "Interior views board for the Lifestyle Design commercial interior",
        type: "board"
      }
    ],
    videos: [
      {
        title: "Lifestyle Design Walkthrough",
        src: "/projects/lifestyle-design/lifestyle-walkthrough.mp4",
        type: "video"
      }
    ],
    processNotes: [
      "Commercial circulation and visual hierarchy were studied through layout and rendered views.",
      "Material and lighting choices were used to create a polished customer-facing mood.",
      "Presentation boards and walkthrough media document the final spatial experience."
    ],
    case: [
      "The interior is composed as a lifestyle-driven commercial environment where customer movement, display, and atmosphere lead the design.",
      "Material mood, lighting, and visual hierarchy are coordinated to support a brand-ready spatial experience.",
      "Boards and the walkthrough together record the resolved interior at presentation quality."
    ]
  },
  {
    id: "P-011",
    slug: "parisian-master-bedroom",
    category: "country-inspired",
    featured: false,
    title: "Master Bedroom View Parisian",
    classification: "Country Inspired / Parisian Bedroom",
    year: "2026",
    emotion:
      "A Parisian-inspired master bedroom interior shaped through soft elegance, warm lighting, and refined residential atmosphere.",
    previewSummary:
      "A Parisian-inspired master bedroom study shaped through warm lighting, refined symmetry, soft furnishing, and elegant European interior character.",
    summary:
      "A country-inspired bedroom study translating Parisian interior character into a calm, premium master bedroom experience.",
    designIntent:
      "To create a refined bedroom atmosphere using European-inspired detailing, soft lighting, balanced composition, and warm material contrast.",
    tools: ["SketchUp", "D5 Render", "Photoshop"],
    palette: ["#1a1410", "#7a5a3f", "#e7d8c0"],
    // Card-only cinematic cover for the Country Inspired carousel. The
    // board + walkthrough video still render in the detail page below.
    cardImage: "/projects/parisian-master-bedroom/hero.png",
    visuals: [
      {
        title: "Master Bedroom View",
        src: "/projects/parisian-master-bedroom/master-bedroom-view-parisian.png",
        alt: "Parisian-inspired master bedroom view — presentation board",
        type: "board"
      }
    ],
    videos: [
      {
        title: "Parisian Master Bedroom Walkthrough",
        src: "/projects/parisian-master-bedroom/parisian-bedroom.mp4",
        type: "video"
      }
    ],
    processNotes: [
      "Parisian bedroom references were translated into a softer contemporary residential language.",
      "Warm lighting and symmetry were used to create a calm premium sleeping environment.",
      "The walkthrough video was used to present atmosphere, movement, furniture placement, and material mood."
    ],
    case: [
      "The bedroom reads as a calm, premium residential space with Parisian interior character carried through warm light and refined detailing.",
      "Symmetry and soft furnishing establish a restful, balanced composition.",
      "The walkthrough records ambience and material mood across the room."
    ]
  },
  {
    id: "P-012",
    slug: "ipw-plan-master-bedroom-landscape",
    category: "residential",
    featured: false,
    // Hidden from the visible 2D Designs list — the 2D Designs sector now
    // opens the Commercial / Residence subcategory pages instead of a single
    // PDF. The detail page/route stays intact for direct access.
    hiddenFromArchive: true,
    title: "IPW Plan Master Bedroom Landscape",
    classification: "2D Drawing Set / Interior Plan",
    year: "2026",
    emotion:
      "Drawing records, planning sheets, layouts, and technical design documentation.",
    previewSummary:
      "A compiled interior planning drawing record containing master bedroom layout documentation and 2D design drawings.",
    summary:
      "A compiled interior planning drawing record containing master bedroom layout documentation and 2D design drawings.",
    designIntent:
      "To document the master bedroom interior plan as a clean, readable 2D drawing set covering layout, dimensions, and planning intent.",
    tools: ["AutoCAD"],
    palette: ["#0b1410", "#3a4a3f", "#c0a66a"],
    // Drawing record — renders a PDF viewer + open/download on the detail page.
    pdf: "/projects/2d-designs/ipw-plan-master-bedroom-landscape.pdf",
    // Archive card cover reuses the 2D Designs sector art (no render exists).
    cardImage: "/Archives/2D%20Designs.png",
    visuals: [],
    processNotes: [
      "Master bedroom layout, circulation, and furniture placement were resolved as a 2D plan.",
      "Dimensions and planning notes were compiled into a single drawing record for review.",
      "The drawing set is published as a PDF for direct viewing and download."
    ],
    case: [
      "The record collects the master bedroom planning drawings into one reviewable document.",
      "Layout and dimensional information are presented as a clean 2D drawing set.",
      "The PDF can be opened or downloaded directly from the case file."
    ]
  },
  {
    id: "P-013",
    slug: "master-bathroom-view-parisian",
    category: "country-inspired",
    featured: false,
    title: "Master Bathroom View Parisian",
    classification: "Country Inspired / Parisian Bathroom Interior",
    year: "2026",
    emotion:
      "A refined Parisian-inspired bathroom study shaped through warm lighting, classical detailing, and atmospheric interior composition.",
    previewSummary:
      "A refined Parisian-inspired bathroom study shaped through warm lighting, classical detailing, and atmospheric interior composition.",
    summary:
      "A country-inspired bathroom study translating Parisian interior character into a calm, premium master bathroom experience.",
    designIntent:
      "To create a refined bathroom atmosphere using European-inspired detailing, warm lighting, balanced composition, and elegant material contrast.",
    tools: ["SketchUp", "D5 Render", "Photoshop"],
    palette: ["#1a1410", "#7a5a3f", "#e7d8c0"],
    // Card-only cinematic cover for the Country Inspired carousel. The
    // board + walkthrough video still render in the detail page below.
    cardImage: "/projects/parisian-master-bathroom/hero.png",
    visuals: [
      {
        title: "Master Bathroom View",
        src: "/projects/parisian-master-bathroom/master-bathroom-view-parisian.png",
        alt: "Parisian-inspired master bathroom view — presentation board",
        type: "board"
      }
    ],
    videos: [
      {
        title: "Parisian Master Bathroom Walkthrough",
        src: "/projects/parisian-master-bathroom/bathroom.mp4",
        type: "video"
      }
    ],
    processNotes: [
      "Parisian bathroom references were translated into a softer contemporary residential language.",
      "Warm lighting and classical detailing were used to create a calm, premium bathroom atmosphere.",
      "The walkthrough video was used to present atmosphere, movement, fixtures, and material mood."
    ],
    case: [
      "The bathroom reads as a calm, premium space with Parisian interior character carried through warm light and refined detailing.",
      "Classical detailing and balanced composition establish an elegant, restful mood.",
      "The walkthrough records ambience and material mood across the room."
    ]
  },
  {
    id: "P-014",
    slug: "chemistry-lab-organic",
    category: "organic-concepts",
    featured: false,
    title: "Chemistry Lab",
    classification: "Organic Concepts",
    year: "2026",
    emotion: "A laboratory softened into calm, ordered, organic space.",
    previewSummary:
      "An organic laboratory interior study shaped around controlled movement, soft scientific rhythm, and natural material calm.",
    summary:
      "An organic laboratory interior study where controlled movement, soft scientific rhythm, and natural materials create a calm, focused environment.",
    designIntent:
      "To reframe a technical laboratory as a humane, organic interior where circulation, light, and material warmth support concentration.",
    tools: ["SketchUp", "Enscape", "AutoCAD"],
    palette: ["#0b1410", "#3a4a3f", "#c0a66a"],
    cardImage: ORGANIC_COVERS.chemistryLab,
    heroImage: organicHeroImage(
      "Chemistry Lab",
      ORGANIC_COVERS.chemistryLab
    ),
    visuals: organicProjectSheets(
      "Chemistry Lab",
      "CHEMISTRY LAB ORGANIC",
      ["Chem Lab .mp4", "CHEM SHEET 1.png", "CHEM SHEET 2.png"]
    ),
    videos: [
      {
        title: "Chemistry Lab Walkthrough",
        src: "/projects/Organic%20Archives/CHEMISTRY%20LAB%20ORGANIC/Chem%20Lab%20.mp4",
        type: "video"
      }
    ],
    processNotes: [
      "Lab circulation was studied as a calm, controlled path rather than a rigid grid.",
      "Organic forms and natural materials soften the technical character of the space.",
      "Sheets and the walkthrough record the resolved interior atmosphere."
    ]
  },
  {
    id: "P-015",
    slug: "computer-lab-organic",
    category: "organic-concepts",
    featured: false,
    title: "Computer Lab",
    classification: "Organic Concepts",
    year: "2026",
    emotion: "Technology held within soft, organic calm.",
    previewSummary:
      "A technology-driven learning interior softened through organic forms, curved circulation, and atmospheric spatial layering.",
    summary:
      "A technology-driven learning interior softened through organic forms, curved circulation, and atmospheric spatial layering.",
    designIntent:
      "To dissolve the rigidity of a computer lab through curved geometry and layered atmosphere while keeping the space functional and focused.",
    tools: ["SketchUp", "Enscape", "AutoCAD"],
    palette: ["#0b1410", "#3a4a3f", "#c0a66a"],
    cardImage: ORGANIC_COVERS.computerLab,
    heroImage: organicHeroImage(
      "Computer Lab",
      ORGANIC_COVERS.computerLab
    ),
    visuals: organicProjectSheets(
      "Computer Lab",
      "COMPUTER LAB ORGANIC",
      ["COM SHEET 1.png", "COM SHEET 2.png", "Comp Lab.mp4"]
    ),
    videos: [
      {
        title: "Computer Lab Walkthrough",
        src: "/projects/Organic%20Archives/COMPUTER%20LAB%20ORGANIC/Comp%20Lab.mp4",
        type: "video"
      }
    ],
    processNotes: [
      "Curved circulation breaks the rigidity typical of computer labs.",
      "Atmospheric layering balances technology with organic spatial calm.",
      "Boards and the walkthrough document the final spatial experience."
    ]
  },
  {
    id: "P-016",
    slug: "dance-floor-organic",
    category: "organic-concepts",
    featured: false,
    title: "Dance Floor",
    classification: "Organic Concepts",
    year: "2026",
    emotion: "Rhythm given an organic room to move in.",
    previewSummary:
      "A movement-based spatial concept where rhythm, lighting, and organic geometry shape an immersive dance environment.",
    summary:
      "A movement-based spatial concept where rhythm, lighting, and organic geometry shape an immersive dance environment.",
    designIntent:
      "To choreograph space itself — letting organic geometry and lighting respond to movement and energy on the floor.",
    tools: ["SketchUp", "Enscape", "AutoCAD"],
    palette: ["#0b1410", "#3a4a3f", "#c0a66a"],
    cardImage: ORGANIC_COVERS.danceFloor,
    heroImage: organicHeroImage(
      "Dance Floor",
      ORGANIC_COVERS.danceFloor
    ),
    visuals: organicProjectSheets(
      "Dance Floor",
      "DANCE FLOOR organic",
      ["DANCE SHEET 1.png", "DANCE SHEET 2.png", "Dance.mp4"]
    ),
    videos: [
      {
        title: "Dance Floor Walkthrough",
        src: "/projects/Organic%20Archives/DANCE%20FLOOR%20organic/Dance.mp4",
        type: "video"
      }
    ],
    processNotes: [
      "Organic geometry and lighting are composed around movement and rhythm.",
      "The floor is treated as an immersive, responsive spatial instrument.",
      "Sheets and the walkthrough capture the mood across the space."
    ]
  },
  {
    id: "P-017",
    slug: "library-organic",
    category: "organic-concepts",
    featured: false,
    title: "Library",
    classification: "Organic Concepts",
    year: "2026",
    emotion: "Quiet knowledge wrapped in organic calm.",
    previewSummary:
      "A quiet knowledge space shaped through biophilic calm, soft thresholds, layered reading zones, and organic material atmosphere.",
    summary:
      "A quiet knowledge space shaped through biophilic calm, soft thresholds, layered reading zones, and organic material atmosphere.",
    designIntent:
      "To make reading an atmospheric ritual through biophilic calm, layered thresholds, and warm organic materials.",
    tools: ["SketchUp", "Enscape", "AutoCAD"],
    palette: ["#0b1410", "#3a4a3f", "#c0a66a"],
    cardImage: ORGANIC_COVERS.library,
    heroImage: organicHeroImage("Library", ORGANIC_COVERS.library),
    visuals: organicProjectSheets("Library", "LIBRARY", [
      "LIB SHEET 1.png",
      "LIB SHEET 2.png",
      "LIB.mp4"
    ]),
    videos: [
      {
        title: "Library Walkthrough",
        src: "/projects/Organic%20Archives/LIBRARY/LIB.mp4",
        type: "video"
      }
    ],
    processNotes: [
      "Reading zones are layered through soft thresholds and quiet sequencing.",
      "Biophilic calm and organic materials shape the atmosphere.",
      "Boards and the walkthrough record the resolved reading environment."
    ]
  },
  ...TWO_D_DRAWINGS
];

export const CONTACT = {
  email: "Syedalifathima.didit@gmail.com",
  linkedin:
    "https://www.linkedin.com/in/syed-ali-fathima-8134a2407?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  behance: "https://www.behance.net/syedalifathima",
  instagram: "https://www.instagram.com/shh.its_her?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
};
