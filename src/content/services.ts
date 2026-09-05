import type { MediaKey } from "./media";

/**
 * The five services. Copy describes work and ground conditions only — no
 * licensing, no equipment list, no permit rules, no completed jobs. Stan
 * confirms which of these he actually performs before launch; cut the rest.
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
    blurb: "Structures down, debris gone, site left clean.",
    items: [
      "Full structural demolition, residential and commercial",
      "Selective and interior demolition",
      "Concrete, asphalt and flatwork removal",
      "Foundation and slab removal",
      "Debris haul-off and site cleanup",
    ],
    body: [
      "We take structures down and haul what is left away. That covers a whole house or shop, or one wall and a slab where the rest of the building stays standing and working.",
      "Most of the cost in demolition is not knocking the building over. It is the disposal, the protection of what stays, and the condition the ground is in when we leave. We price all three up front so the number does not move once we start.",
      "Selective work gets sequenced around whoever else is on site. Interior strip-outs, a foundation coming out from under an addition, a slab lifted while the building above stays in use — that work is slower and we quote it that way rather than pricing it like an open teardown.",
      "We handle the asbestos survey and the notifications a demolition needs before anything comes down. If a survey turns up material that has to be removed by an abatement contractor first, we tell you before you are committed, not after.",
    ],
    photo: "demolition",
    metaTitle: "Demolition Contractor | Seattle & I-5 Corridor",
    metaDescription:
      "Structural and selective demolition, concrete and foundation removal, debris haul-off. Seattle to Olympia and Everett. Call (253) 232-8481.",
  },
  {
    slug: "excavation",
    title: "Excavation and earthwork",
    navLabel: "Excavation & earthwork",
    blurb: "Digging to grade, and ground that holds what goes on it.",
    items: [
      "Mass excavation",
      "Foundation and footing excavation",
      "Rough and finish grading",
      "Cut-and-fill balancing",
      "Backfill and compaction",
    ],
    body: [
      "Excavation is the part of a job where mistakes are expensive later and invisible at the time. Over-dig a footing and you are paying for the fill that goes back in. Miss compaction and the slab cracks a year after everyone has left.",
      "We dig to the grades on the plan and we compact what we backfill. On sloping lots we balance cut and fill on site where the ground allows it, because moving dirt off a site and buying it back is the most avoidable cost in earthwork.",
      "Around Puget Sound the ground changes over short distances — glacial till that takes a clean vertical face in one block, soft valley fill that will not hold one in the next. We would rather look at the site before quoting than price it off a drawing and re-price it later.",
    ],
    photo: "excavation",
    metaTitle: "Excavation & Earthwork | Seattle Area Contractor",
    metaDescription:
      "Mass and foundation excavation, grading, cut-and-fill, backfill and compaction along the I-5 corridor. Call Stan at (253) 232-8481.",
  },
  {
    slug: "site-preparation",
    title: "Site preparation",
    navLabel: "Site preparation",
    blurb: "Raw ground turned into a pad the next trade can work on.",
    items: [
      "Land clearing, brush and stump removal",
      "Tree removal",
      "Erosion control and TESC",
      "Building pad preparation",
    ],
    body: [
      "Site prep is everything between a lot as you bought it and a lot somebody can build on. Clearing, grubbing out stumps and root balls, stripping topsoil, and cutting the pad to grade.",
      "Erosion control goes in first, not last. Silt fence, a rocked construction entrance, and inlet protection are cheap when they are part of the sequence and expensive when they are a response to a stop-work.",
      "Wooded lots take longer than open ones and we say so when we quote. Stumps and buried debris are the two things that most often turn a fixed price into a change order, so we would rather flag them at the walk-through.",
    ],
    photo: "sitePrep",
    metaTitle: "Site Preparation & Land Clearing | Puget Sound",
    metaDescription:
      "Land clearing, stump and tree removal, erosion control and building pad prep from Olympia to Everett. Call (253) 232-8481.",
  },
  {
    slug: "underground-utilities",
    title: "Underground utilities",
    navLabel: "Underground utilities",
    blurb: "Trenching, pipe in the ground, and safe walls while it goes in.",
    items: [
      "Utility trenching",
      "Storm, sewer and water line installation",
      "Shoring and trench safety",
    ],
    body: [
      "We cut trench, bed and lay pipe, and backfill it properly. Storm, sanitary and water, plus the dry utility trench where power and communications go in.",
      "Trench work is the most dangerous thing we do and it gets treated that way. Walls get sloped, benched or shored to the depth and the soil, every time, including the short runs. There is no version of this job where a trench is left unprotected because it was only going to be open for an hour.",
      "Depth and groundwater drive the price more than length does. A shallow run across firm ground is straightforward; the same footage through a high water table needs dewatering and shoring, and that is a different number.",
    ],
    photo: "utilities",
    metaTitle: "Underground Utilities & Trenching | Seattle Area",
    metaDescription:
      "Utility trenching, storm, sewer and water line installation, shoring and trench safety across King, Pierce and Snohomish counties.",
  },
  {
    slug: "trucking-hauling",
    title: "Trucking and hauling",
    navLabel: "Trucking & hauling",
    blurb: "Material in, spoil and debris out.",
    items: [
      "Material import and export",
      "Aggregate delivery",
      "Construction debris removal",
    ],
    body: [
      "Hauling runs alongside everything else we do, and we take it on its own as well. Spoil off your site, rock and structural fill onto it, and debris out to disposal.",
      "On a tight urban lot the haul is often the whole schedule. There is nowhere to stockpile, so trucks have to arrive as the machine fills them, and one truck short means the excavator sits. We plan the cycle around the site rather than the other way round.",
      "Tell us the material and the access and we will tell you what fits. Some sites take a full-size truck at the curb; some only take a smaller one down an alley, and that changes the number of trips.",
    ],
    photo: "hauling",
    metaTitle: "Construction Hauling & Aggregate Delivery | Seattle",
    metaDescription:
      "Material import and export, aggregate delivery and construction debris removal along the I-5 corridor. Call (253) 232-8481.",
  },
];

export const serviceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);
