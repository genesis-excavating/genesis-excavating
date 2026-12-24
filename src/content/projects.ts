import type { MediaKey } from "./media";

/**
 * Completed work.
 *
 * This array is EMPTY on purpose and stays that way until Stan supplies, for a
 * specific job, the place, the month it finished and the scope. The photos in
 * public/images/ are Genesis's own, but a photo is not a case study — a title,
 * location or scope written without Stan's word for it would be inventing a
 * track record, which is the one thing this site is built not to do. A general
 * contractor who asks a single follow-up question about a job described wrong
 * is a lost bid and a lost reputation.
 *
 * Add a real entry and the page switches over on its own: the job shapes below
 * drop to a supporting section and the projects lead.
 */

export type Project = {
  slug: string;
  title: string;
  /** City, and the neighbourhood if it says something about the job. */
  location: string;
  /** Month and year the work finished, e.g. "March 2026". */
  completed: string;
  /** One line on what the job was. */
  summary: string;
  /** The work actually performed, in the order it happened. */
  scope: string[];
  /** What made this one awkward, and how it was handled. */
  notes?: string;
  /** Genesis's own photographs only. Never a stock key from media.ts. */
  photos?: MediaKey[];
};

export const projects: Project[] = [];

/**
 * What a job looks like, until there are jobs to show.
 *
 * These are job shapes rather than case studies — the situations we get called
 * to, and what actually moves the number in each. Nothing here claims a
 * completed job, and a contractor reading it can still tell whether we
 * understand their site.
 */
export type JobShape = {
  title: string;
  body: string;
  /** The specific things that decide the price on this kind of job. */
  drivers: string[];
};

export const jobShapes: JobShape[] = [
  {
    title: "Structural demolition on a constrained urban parcel",
    body: "A building removed from a parcel built out to the lot lines, with street or alley access only and no room to stockpile. The demolition itself is the shorter part of the schedule. Protecting adjacent structures, sequencing haul trucks against the excavator and removing the foundation cleanly are where the planning goes.",
    drivers: [
      "Distance to adjacent structures and the protection they require",
      "Truck access to the parcel, and whether loading happens from the right-of-way",
      "Foundation type, and whether a basement has to be backfilled and compacted",
      "Results of the pre-demolition asbestos survey",
    ],
  },
  {
    title: "Pavement and slab removal on an active commercial site",
    body: "Removal of parking, drive aisles or building slab while the facility stays open to the public. The work is phased so access, parking and deliveries continue, with traffic control and pedestrian routing set for each phase rather than for the site as a whole.",
    drivers: [
      "Areas that must remain open, and during which hours",
      "Slab thickness and reinforcement",
      "Unrecorded obstructions: old footings, tanks and abandoned utilities",
      "Haul distance to disposal, and whether the concrete can be recycled",
    ],
  },
  {
    title: "Mass excavation and foundation excavation to plan grades",
    body: "Excavation to the elevations on the civil and structural drawings, on ground that does not always match the geotechnical report. Over-excavation is paid for twice, once to remove and again to replace with engineered fill, so the work is staked, checked and excavated to grade rather than past it.",
    drivers: [
      "Whether the native soil is till that holds a face or fill that does not",
      "Depth to groundwater, and whether dewatering is required",
      "Shoring or benching on deep cuts and cuts near property lines",
      "Whether excavated material can be reused as backfill or must be exported",
    ],
  },
  {
    title: "Clearing, grubbing and pad preparation",
    body: "A wooded or undeveloped parcel taken to a building pad ready for foundations. Clearing, grubbing of stumps and root mass, stripping and stockpiling of topsoil, then cut and fill to subgrade. TESC is installed and inspected before the first cut.",
    drivers: [
      "Tree size and density, and any merchantable timber",
      "Stump and root volume, the most common source of change orders on this work",
      "How much cut and fill balances on site rather than being hauled",
      "Slope, and whether the pad requires a retaining structure",
    ],
  },
  {
    title: "Utility installation in soft or saturated ground",
    body: "Storm, sanitary, watermain or joint utility trench for power and communications. Depth and groundwater drive the cost and the method more than length does. Every trench is sloped, benched or shored to its depth and soil type, on short runs as well as long ones.",
    drivers: [
      "Trench depth, which sets the protective system",
      "Groundwater level, and the dewatering it requires",
      "Bedding and backfill specification, and whether material is imported",
      "Existing utilities in the corridor and the potholing needed to confirm them",
    ],
  },
  {
    title: "Selective demolition in an occupied facility",
    body: "Removal of a wall, slab, addition or building section while the rest of the facility remains in use. This is slower than an open demolition, and we price and schedule it that way from the start rather than as a clear site.",
    drivers: [
      "Which elements are structural, as confirmed by the engineer of record",
      "Dust, noise and vibration limits for the occupied areas",
      "Access, and whether debris leaves through an existing opening or a new one",
      "Sequencing with other trades and with the facility's operations",
    ],
  },
];
