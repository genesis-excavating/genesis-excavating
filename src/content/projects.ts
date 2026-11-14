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
    title: "Teardown on a narrow city lot",
    body: "A house coming down between two neighbours with a few feet either side, usually with alley access and nowhere to put anything. The demolition is the quick part. Protecting what stays, sequencing the trucks so the machine never sits idle, and getting the foundation out cleanly is where the time goes.",
    drivers: [
      "How close the neighbouring structures are, and what has to be protected",
      "Whether a truck can reach the lot or has to be loaded from the street",
      "Foundation type, and whether there is a basement to backfill",
      "The asbestos survey, which happens before anything comes down",
    ],
  },
  {
    title: "Slab and asphalt removal on a live frontage",
    body: "A commercial parcel where the building stays open and the parking has to keep working while a section of it comes out. Half the job is staging so the business keeps running, which means working in phases rather than taking the whole surface at once.",
    drivers: [
      "How much of the site has to stay open, and when",
      "Slab thickness and whether it is reinforced",
      "What is buried under it — old footings, tanks, utilities nobody recorded",
      "Haul distance to disposal, and whether the concrete is clean enough to recycle",
    ],
  },
  {
    title: "Foundation and footing excavation",
    body: "Digging to the grades on the engineer's drawing, on ground that rarely matches the soils report exactly. Over-dig a footing and you pay twice — once to take it out, again to put engineered fill back in. This is the work where being careful is cheaper than being fast.",
    drivers: [
      "Whether the ground is till that holds a face or fill that will not",
      "Depth to water, and whether the hole needs dewatering",
      "Shoring or benching where the cut is deep or close to a property line",
      "Whether spoil can stay on site for backfill or has to be exported",
    ],
  },
  {
    title: "Wooded parcel to building pad",
    body: "A lot as it was bought, turned into something a framer can work on. Clearing, grubbing the stumps and root balls out, stripping and stockpiling topsoil, then cutting the pad to grade. Erosion control goes in before the first cut, not after somebody complains.",
    drivers: [
      "Tree size and count, and whether any timber has value",
      "Stump and root-ball volume — the most common source of change orders",
      "How much cut and fill can be balanced on site instead of trucked",
      "Slope, and whether the pad needs a retaining structure to sit flat",
    ],
  },
  {
    title: "Utility trench through soft ground",
    body: "Storm, sewer, water, or the dry trench that power and communications share. Depth and groundwater drive this far more than length does. Walls get sloped, benched or shored to the depth and the soil every time, including the short runs — there is no version of this where a trench is left open and unprotected because it was only going to be an hour.",
    drivers: [
      "Depth, which sets the protection method before anything else",
      "Water table, and whether the run needs dewatering",
      "Bedding and backfill material, and whether it has to be imported",
      "What else is already in the ground on the same line",
    ],
  },
  {
    title: "Selective removal in a building that stays in use",
    body: "One wall, one slab, an addition coming off the back, while the rest of the building carries on working around it. This is slower than an open teardown and we quote it as the slower job it is, rather than pricing it like a clear site and finding out later.",
    drivers: [
      "What is structural and what is not, and who has confirmed that",
      "Dust, noise and vibration limits while the building is occupied",
      "Access — whether debris comes out through a door or through an opening we make",
      "How the work sequences around whoever else is on site",
    ],
  },
];
