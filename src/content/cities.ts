import type { MediaKey } from "./media";

/**
 * City pages.
 *
 * Only the four anchor cities on the corridor get a page: Seattle, Tacoma,
 * Everett and Olympia. Every page follows the same plain format (opening line,
 * three paragraphs on the ground, four areas, common scopes), but the ground
 * and area text is that city's own. Pages that differ only by the city name
 * are doorway pages under Google's spam policy.
 *
 * Every other city we cover is listed by name on the hub (`otherAreas`) and in
 * the LocalBusiness schema, with no page of its own. Their old URLs redirect to
 * the hub in next.config.ts.
 *
 * Deliberately excluded: permit rules, agency names, notice periods, fee
 * thresholds. Those go stale and put claims on Stan's site that he would be
 * answerable for. Everything here is durable and checkable.
 *
 * Nothing here claims completed work in any city.
 */

export type Area = {
  name: string;
  /** What this neighbourhood does to a job. One line, specific. */
  note: string;
};

export type City = {
  slug: string;
  name: string;
  county: string;
  /** Opening line for the page and the hub listing. */
  blurb: string;
  ground: string[];
  areas: Area[];
  /** Slugs of the services that matter most here, most relevant first. */
  emphasis: string[];
  /**
   * Position along I-5, in miles, measured from Seattle. Negative is north.
   * Sorting on this is the only ordering the site uses — every city carries
   * the same weight, so none of them needs a rank.
   */
  mile: number;
  /** Banner image. One per city — repeating a photo makes pages look templated. */
  photo: MediaKey;
  metaTitle: string;
  metaDescription: string;
};

export const cities: City[] = [
  {
    slug: "seattle",
    name: "Seattle",
    county: "King County",
    blurb:
      "Genesis delivers demolition, excavation, site development and utility work for public and commercial projects across Seattle, where tight parcels and mixed soils make site access and ground conditions the first things to plan.",
    ground: [
      "Most of the city sits on glacial till: dense, compacted soil that holds a vertical face and is slow to excavate. The Duwamish valley is the exception, with soft fill and alluvium where trench walls require shoring.",
      "Grade changes are common. A parcel that reads level from the street often falls away at the rear, which affects equipment access, haul routing and where spoil can be staged.",
      "Space is the constant constraint. Parcels are narrow, stockpile room is rare, and haul is sequenced with excavation rather than handled at the end.",
    ],
    areas: [
      {
        name: "Downtown and South Lake Union",
        note: "Dense urban sites with no staging room, where haul and traffic control are planned with the excavation.",
      },
      {
        name: "Ballard and North Seattle",
        note: "Multi-family infill with alley access and adjacent structures close on both sides.",
      },
      {
        name: "West Seattle",
        note: "Slopes and bluff-edge parcels, planned around the stability of the ground above the cut.",
      },
      {
        name: "Georgetown and SODO",
        note: "Flat industrial ground in the Duwamish valley. Soft fill and high groundwater, with room to stage.",
      },
    ],
    emphasis: ["demolition", "excavation", "underground-utilities"],
    mile: 0,
    photo: "gradedSite",
    metaTitle: "Excavation & Demolition in Seattle | Genesis",
    metaDescription:
      "Demolition, excavation, site development and utility work in Seattle for public and commercial projects. Constrained parcels, glacial till and valley fill.",
  },
  {
    slug: "tacoma",
    name: "Tacoma",
    county: "Pierce County",
    blurb:
      "Genesis delivers demolition, excavation, site development and utility work for public and commercial projects across Tacoma, from the industrial tideflats to the hillside neighbourhoods above them.",
    ground: [
      "The city rises from the waterfront in a series of terraces, so many parcels sit on a slope even where the street frontage is level.",
      "The tideflats are flat industrial fill with good access and room to stage, but the ground is soft and groundwater is close to the surface.",
      "Much of the building stock is old. Demolition, foundation removal and unrecorded buried obstructions from earlier development are typical scope items.",
    ],
    areas: [
      {
        name: "Downtown and the Dome District",
        note: "Older commercial buildings on sloping ground, where demolition and excavation are sequenced around live streets.",
      },
      {
        name: "Tideflats and the Port",
        note: "Flat, open industrial ground with space to stockpile and stage, on soft subgrade.",
      },
      {
        name: "South Tacoma",
        note: "Commercial frontages where pavement and slab removal is more common than structures.",
      },
      {
        name: "North End",
        note: "Established parcels with older structures. Selective demolition and foundation removal more often than clearing.",
      },
    ],
    emphasis: ["demolition", "excavation", "trucking-hauling"],
    mile: 25,
    photo: "loadingTruck",
    metaTitle: "Excavation & Demolition in Tacoma | Genesis",
    metaDescription:
      "Demolition, excavation, site development and trucking in Tacoma and Pierce County. Hillside parcels, older building stock and tideflat industrial ground.",
  },
  {
    slug: "everett",
    name: "Everett",
    county: "Snohomish County",
    blurb:
      "Genesis delivers demolition, excavation, site development and utility work for public and commercial projects across Everett, where soft delta ground and newer development to the south call for different approaches.",
    ground: [
      "The low ground along the Snohomish River delta is soft and saturated, with groundwater shallow enough to affect any deep excavation.",
      "The older city sits on a peninsula of firmer ground, in a tight street grid with narrow parcels.",
      "South and east of downtown, development is newer and more open, with more clearing and pad preparation and less demolition.",
    ],
    areas: [
      {
        name: "Riverside and the delta flats",
        note: "Soft, wet ground. Deep work needs shoring and often dewatering, and the schedule carries it.",
      },
      {
        name: "Downtown and North Everett",
        note: "The historic grid. Narrow parcels, alley access and mature trees that limit equipment approach.",
      },
      {
        name: "Waterfront and industrial",
        note: "Flat, filled ground with room to stage material.",
      },
      {
        name: "South Everett",
        note: "Newer development. Pad preparation, access roads and utility extensions rather than demolition.",
      },
    ],
    emphasis: ["site-preparation", "underground-utilities", "excavation"],
    mile: -35,
    photo: "massExcavation",
    metaTitle: "Excavation & Demolition in Everett | Genesis",
    metaDescription:
      "Excavation, site development and utility installation in Everett and Snohomish County. Delta ground, the historic grid and newer development south.",
  },
  {
    slug: "olympia",
    name: "Olympia",
    county: "Thurston County",
    blurb:
      "Genesis delivers demolition, excavation, site development and utility work for public and commercial projects across Olympia and Thurston County, where larger and often wooded parcels make clearing and earthwork the core of most scopes.",
    ground: [
      "Parcels are generally larger than in Seattle and many are wooded, so site work usually begins with clearing and grubbing rather than on open ground.",
      "Low ground near the water is soft with high groundwater. Further out, parcels sit on firmer, better-draining glacial soils.",
      "More development here happens outside a dense street grid, which leaves room to stage material and balance cut and fill on site rather than haul it.",
    ],
    areas: [
      {
        name: "Downtown and the isthmus",
        note: "Low, filled ground with shallow groundwater. Deep work requires shoring.",
      },
      {
        name: "Westside",
        note: "Wooded parcels on slopes. Clearing and grubbing is usually the largest part of the scope.",
      },
      {
        name: "Lacey",
        note: "Larger parcels with room to balance cut and fill on site.",
      },
      {
        name: "Tumwater",
        note: "Commercial and industrial parcels on firmer glacial soils, with open access for earthwork and trucking.",
      },
    ],
    emphasis: ["site-preparation", "excavation", "trucking-hauling"],
    mile: 55,
    photo: "dozerMound",
    metaTitle: "Excavation & Demolition in Olympia | Genesis",
    metaDescription:
      "Clearing, excavation, site development and utility work in Olympia and Thurston County. Wooded parcels and cut and fill balanced on site.",
  },
];

/**
 * Cities we also cover, listed by name on the hub and in the schema. No page
 * each: they share the ground and access notes of the nearest anchor city.
 */
export type OtherArea = { name: string; county: string; mile: number };

export const otherAreas: OtherArea[] = [
  { name: "Marysville", county: "Snohomish County", mile: -40 },
  { name: "Lynnwood", county: "Snohomish County", mile: -18 },
  { name: "Renton", county: "King County", mile: 15 },
  { name: "Kent", county: "King County", mile: 20 },
  { name: "Federal Way", county: "King County", mile: 23 },
  { name: "Auburn", county: "King County", mile: 28 },
  { name: "Puyallup", county: "Pierce County", mile: 35 },
  { name: "Lakewood", county: "Pierce County", mile: 40 },
];

/** Slugs that had a page before and now redirect to the hub. */
export const retiredCitySlugs = [
  "kent",
  "renton",
  "auburn",
  "federal-way",
  "puyallup",
  "lakewood",
  "lynnwood",
  "marysville",
];

export const cityBySlug = (slug: string) => cities.find((c) => c.slug === slug);

/** Every city with a page, north to south along I-5. */
export const citiesNorthToSouth = [...cities].sort((a, b) => a.mile - b.mile);
