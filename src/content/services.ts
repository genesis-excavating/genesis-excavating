import type { MediaKey } from "./media";

/**
 * The five services, written for public agencies, municipalities, general
 * contractors and developers. Slugs are unchanged from launch so existing
 * search rankings and links keep working.
 */

export type Service = {
  slug: string;
  title: string;
  navLabel: string;
  /** One line, used in nav dropdowns and the home list. */
  blurb: string;
  /** Sub-items. Real work types, not marketing bullets. */
  items: string[];
  /** Body paragraphs for the detail page. */
  body: string[];
  photo: MediaKey;
  metaTitle: string;
  metaDescription: string;
};

export const services: Service[] = [
  {
    slug: "demolition",
    title: "Demolition",
    navLabel: "Demolition",
    blurb: "Structural, selective and site demolition that clears the way for what comes next.",
    items: [
      "Full structural demolition",
      "Selective and partial demolition",
      "Concrete and asphalt removal",
      "Foundation and slab removal",
      "Demolition debris removal and site cleanup",
      "Site preparation for new construction",
    ],
    body: [
      "Genesis delivers demolition for public agencies, general contractors and developers, from full structural teardowns to selective removal inside facilities that stay in operation. Every scope is planned around the site, the schedule and the work that follows it.",
      "Our crews remove buildings, foundations, slabs, pavement and flatwork, and we handle debris removal, recycling and disposal in the same scope. Sites are left graded, clean and ready for the next phase of construction.",
      "Selective and partial demolition is sequenced around occupied buildings, live frontages and other trades, with dust, noise and vibration controlled to the project's requirements.",
      "We coordinate the pre-demolition asbestos survey and regulatory notifications before work begins, and bring in licensed abatement where a survey calls for it, so the schedule is not interrupted once the job is underway.",
    ],
    photo: "demolition",
    metaTitle: "Commercial Demolition Contractor | Western Washington",
    metaDescription:
      "Structural and selective demolition, concrete and foundation removal and site cleanup for public and commercial projects across Western Washington.",
  },
  {
    slug: "excavation",
    title: "Grading, mass excavation and earthwork",
    navLabel: "Excavation & earthwork",
    blurb: "Mass excavation and grading built to plan, from rough cut to finish grade.",
    items: [
      "Mass excavation",
      "Rough and finish grading",
      "Cut-and-fill balancing",
      "Foundation and footing excavation",
      "Backfill and compaction",
      "Erosion and sediment control",
    ],
    body: [
      "Earthwork is the foundation of every civil project. Genesis performs mass excavation, grading and earthmoving for public works, commercial developments and multi-family projects, built to the grades and tolerances on the plans.",
      "We balance cut and fill on site wherever the ground allows, keeping import and export to a minimum and the schedule on track. Backfill is placed and compacted in lifts to specification and ready for testing and inspection.",
      "Ground conditions across the Puget Sound region change quickly, from dense glacial till to soft valley fill and high groundwater. We review geotechnical reports and site conditions before mobilizing so the approach fits the ground, not just the drawing.",
    ],
    photo: "excavation",
    metaTitle: "Mass Excavation & Grading | Western Washington",
    metaDescription:
      "Mass excavation, rough and finish grading, cut-and-fill balancing, backfill and compaction for public and commercial projects across Western Washington.",
  },
  {
    slug: "site-preparation",
    title: "Clearing, grubbing and site development",
    navLabel: "Site development",
    blurb: "Full site preparation, from raw ground to a site ready to build on.",
    items: [
      "Clearing and grubbing",
      "Vegetation, brush and stump removal",
      "Tree removal",
      "Temporary erosion and sediment control (TESC)",
      "Building pad and subgrade preparation",
      "Road and parking lot subgrade preparation",
    ],
    body: [
      "Genesis provides complete site development for commercial, multi-family and public projects: clearing and grubbing, stripping, erosion control, earthwork, underground utilities and subgrade preparation, delivered as one coordinated scope.",
      "TESC goes in before the first cut. Silt fence, construction entrances, inlet protection and stormwater controls are installed, maintained and documented to permit requirements throughout the project.",
      "We prepare building pads, roadways and parking areas to the specified subgrade, so paving, foundations and vertical construction can follow without delay.",
    ],
    photo: "sitePrep",
    metaTitle: "Site Development & Clearing | Western Washington",
    metaDescription:
      "Clearing and grubbing, TESC, building pad and subgrade preparation and full site development for public and commercial projects in Western Washington.",
  },
  {
    slug: "underground-utilities",
    title: "Utility infrastructure installation",
    navLabel: "Utility infrastructure",
    blurb: "Water, storm and sanitary systems installed safely and to specification.",
    items: [
      "Watermain installation",
      "Stormwater systems",
      "Sanitary sewer",
      "Deep utilities",
      "Joint utility trenching (JUT)",
      "Shoring and trench safety",
    ],
    body: [
      "Genesis installs underground utility infrastructure for municipalities, utility districts and private developments: watermain, storm drainage and detention, sanitary sewer, deep utilities and joint utility trenching for power and communications.",
      "Trench safety is non-negotiable. Every excavation is sloped, benched or shored for its depth and soil conditions, and our crews work to WISHA and OSHA excavation standards on every run, long or short.",
      "Where groundwater is present we plan dewatering and shoring into the work from the start. Pipe is bedded, backfilled and compacted to specification and ready for testing, inspection and acceptance by the owning agency.",
    ],
    photo: "utilities",
    metaTitle: "Utility Installation Contractor | Western Washington",
    metaDescription:
      "Watermain, storm, sanitary sewer, deep utilities and joint utility trenching with shoring and trench safety, for public and private projects in Western Washington.",
  },
  {
    slug: "trucking-hauling",
    title: "Trucking",
    navLabel: "Trucking",
    blurb: "Material import, export and hauling to keep the site moving.",
    items: [
      "Material export",
      "Material import",
      "Construction debris removal",
      "Aggregate delivery",
      "On-site material management",
      "Heavy hauling",
    ],
    body: [
      "Our trucking supports every phase of the work: exporting spoil, importing structural fill and aggregate, and removing construction and demolition debris to approved facilities.",
      "On constrained urban sites trucking drives the schedule. We plan haul cycles around site access, traffic control and the pace of the excavation, so equipment keeps working and the site stays clear.",
      "Trucking is available as part of a Genesis scope or on its own for general contractors and public agencies who need dependable material movement.",
    ],
    photo: "hauling",
    metaTitle: "Construction Trucking & Hauling | Western Washington",
    metaDescription:
      "Material import and export, aggregate delivery, debris removal and heavy hauling for construction projects across Western Washington.",
  },
];

export const serviceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);
