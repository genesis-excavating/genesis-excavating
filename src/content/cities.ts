import type { MediaKey } from "./media";

/**
 * City pages.
 *
 * Each page has to stand on its own or it is doorway spam. What makes these
 * distinct is local knowledge: distance from the yard, the ground and terrain,
 * the neighbourhoods and what each one does to a job.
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
  /** Approximate road distance from the 1st Ave S yard. */
  distance: string;
  /** Opening line for the page and the hub listing. */
  blurb: string;
  ground: string[];
  areas: Area[];
  /** Slugs of the services that matter most here, most relevant first. */
  emphasis: string[];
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
    distance: "Our yard is in Seattle, on 1st Ave S",
    blurb:
      "We are based here. The yard is on 1st Ave S, which puts most of the city inside a short run and means we can look at a site before quoting it rather than pricing off a drawing.",
    ground: [
      "Most of the city sits on glacial till — dense, compacted ground that takes a clean vertical face and is hard digging. The Duwamish valley below us is the opposite: soft fill and alluvium where a trench wall will not stand on its own.",
      "Seattle is a city of slopes. A lot that looks flat from the street often falls away hard at the back, which changes how the machine gets in and where the spoil goes.",
      "Space is the constant problem. Lots are narrow, there is rarely room to stockpile, and the haul has to be sequenced with the digging rather than done at the end.",
    ],
    areas: [
      {
        name: "Queen Anne",
        note: "Steep streets and narrow frontages. Access usually decides the machine size before the work does.",
      },
      {
        name: "Ballard",
        note: "Dense infill and teardown-and-rebuild lots, most with alley access and a neighbour within a few feet on both sides.",
      },
      {
        name: "West Seattle",
        note: "Slopes and bluff-edge lots where the cut has to be planned around what is holding the ground above it.",
      },
      {
        name: "Georgetown and SODO",
        note: "Flat industrial ground in the Duwamish valley. Soft fill and a high water table, but room to actually work.",
      },
      {
        name: "Magnolia",
        note: "Bluff lots with long, awkward approaches and very little room to turn a truck around.",
      },
      {
        name: "Beacon Hill and Rainier Valley",
        note: "Ridge and valley in the same job. Older housing stock, so a lot of the work is removal before anything new goes in.",
      },
    ],
    emphasis: ["demolition", "excavation", "underground-utilities"],
    photo: "gradedSite",
    metaTitle: "Excavation & Demolition in Seattle | Genesis",
    metaDescription:
      "Excavation, demolition and site prep in Seattle, from a yard on 1st Ave S. Tight urban lots, slopes and valley fill. Call (253) 232-8481.",
  },
  {
    slug: "tacoma",
    name: "Tacoma",
    county: "Pierce County",
    distance: "About 25 miles south of the yard on I-5",
    blurb:
      "Tacoma is a straight run south down I-5 from the yard, close enough that we can get a machine down and back without the travel swallowing the day.",
    ground: [
      "The city climbs from the waterfront in steps, so a lot of residential work sits on a slope even where the street looks level.",
      "Down on the tideflats the ground is flat industrial fill — easy access and room to work, but soft, with water close to the surface.",
      "Much of the housing stock is old, which means teardowns, foundation removal and the kind of buried surprises that come with a century of previous work on the same lot.",
    ],
    areas: [
      {
        name: "North End and Proctor",
        note: "Older homes on established lots. Mostly selective removal and foundation work rather than clearing.",
      },
      {
        name: "Hilltop",
        note: "Infill on small lots, often with the neighbouring buildings close enough that protection costs as much as the demolition.",
      },
      {
        name: "Tideflats and the Port",
        note: "Flat, open industrial ground. The one part of Tacoma where there is space to stockpile and stage.",
      },
      {
        name: "South Tacoma",
        note: "Commercial frontages and yards — slab and asphalt removal more often than structures.",
      },
      {
        name: "Northeast Tacoma",
        note: "Hillside lots above the tideflats with steep driveways and limited access.",
      },
    ],
    emphasis: ["demolition", "excavation", "trucking-hauling"],
    photo: "loadingTruck",
    metaTitle: "Excavation & Demolition in Tacoma | Genesis",
    metaDescription:
      "Demolition, excavation and hauling in Tacoma and Pierce County. Hillside lots, older housing stock, tideflat industrial ground.",
  },
  {
    slug: "everett",
    name: "Everett",
    county: "Snohomish County",
    distance: "About 35 miles north of the yard on I-5",
    blurb:
      "Everett is the north end of the corridor we work. The run up I-5 is straightforward outside commute hours, and the work up there is a different mix from Seattle's.",
    ground: [
      "The low ground along the Snohomish river delta is soft and wet, with the water table close enough to the surface to matter on anything deep.",
      "The older part of the city sits up on a peninsula on firmer ground, in a tight grid of streets with narrow lots.",
      "South and east of the city the work is newer and more open — more clearing and pad preparation, less demolition.",
    ],
    areas: [
      {
        name: "Riverside and the delta flats",
        note: "Soft, wet ground. Anything deep needs shoring and often dewatering, and the schedule has to allow for it.",
      },
      {
        name: "North Everett",
        note: "The old grid. Narrow lots, alley access, and mature trees that complicate a machine's approach.",
      },
      {
        name: "Waterfront and industrial",
        note: "Open, flat, filled ground with the space to stage material properly.",
      },
      {
        name: "South Everett and Silver Lake",
        note: "Newer, more suburban lots. Pad prep, driveways and utility runs rather than teardowns.",
      },
    ],
    emphasis: ["site-preparation", "underground-utilities", "excavation"],
    photo: "massExcavation",
    metaTitle: "Excavation & Demolition in Everett | Genesis",
    metaDescription:
      "Excavation, site prep and utility work in Everett and Snohomish County. Delta flats, the old grid, and newer ground to the south.",
  },
  {
    slug: "olympia",
    name: "Olympia",
    county: "Thurston County",
    distance: "About 55 miles south of the yard on I-5",
    blurb:
      "Olympia is the south end of what we cover. It is far enough that we plan the work in longer stretches rather than short visits, which usually suits the jobs down there anyway.",
    ground: [
      "Lots are generally bigger than in Seattle and a lot of them are wooded, so the work starts with clearing and stump removal rather than with a machine already on open ground.",
      "The low ground near the water is soft with a high water table; further out the parcels sit on firmer, better-draining glacial soils.",
      "More of the work down here is on parcels outside a dense street grid, which means space to stage material and room to balance cut and fill on site instead of trucking it.",
    ],
    areas: [
      {
        name: "Downtown and the isthmus",
        note: "Low, filled ground with water close to the surface. Deep work needs shoring.",
      },
      {
        name: "Westside",
        note: "Wooded lots on slopes. Clearing and stump removal is usually the bulk of the job.",
      },
      {
        name: "Eastside",
        note: "Established neighbourhoods and older houses on ordinary town lots.",
      },
      {
        name: "Lacey and Tumwater edges",
        note: "Larger parcels where there is room to balance cut and fill rather than haul it away.",
      },
    ],
    emphasis: ["site-preparation", "excavation", "trucking-hauling"],
    photo: "dozerMound",
    metaTitle: "Excavation & Land Clearing in Olympia | Genesis",
    metaDescription:
      "Land clearing, excavation and site prep in Olympia and Thurston County. Wooded parcels, stump removal, cut-and-fill on site.",
  },
];

export const cityBySlug = (slug: string) => cities.find((c) => c.slug === slug);
