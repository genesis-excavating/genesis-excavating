import type { MediaKey } from "./media";

/**
 * City pages.
 *
 * Each page has to stand on its own or it is doorway spam. What makes these
 * distinct is local knowledge: where it sits on I-5, the ground and terrain,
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
  /**
   * Approximate road distance, measured from Seattle as the corridor's
   * reference point. Omitted for Seattle itself.
   */
  distance?: string;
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
      "Seattle is the ground we know best, and close enough to everything else we cover that we can look at a site before quoting it rather than pricing off a drawing.",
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
    mile: 0,
    photo: "gradedSite",
    metaTitle: "Excavation & Demolition in Seattle | Genesis",
    metaDescription:
      "Excavation, demolition and site prep across Seattle. Tight urban lots, glacial till, slopes and soft valley fill. Free quotes.",
  },
  {
    slug: "tacoma",
    name: "Tacoma",
    county: "Pierce County",
    distance: "About 25 miles south of Seattle on I-5",
    blurb:
      "Tacoma is a straight run south down I-5, close enough that we can get a machine down and back without the travel swallowing the day.",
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
        note: "Commercial frontages and lots — slab and asphalt removal more often than structures.",
      },
      {
        name: "Northeast Tacoma",
        note: "Hillside lots above the tideflats with steep driveways and limited access.",
      },
    ],
    emphasis: ["demolition", "excavation", "trucking-hauling"],
    mile: 25,
    photo: "loadingTruck",
    metaTitle: "Excavation & Demolition in Tacoma | Genesis",
    metaDescription:
      "Demolition, excavation and hauling in Tacoma and Pierce County. Hillside lots, older housing stock, tideflat industrial ground.",
  },
  {
    slug: "everett",
    name: "Everett",
    county: "Snohomish County",
    distance: "About 35 miles north of Seattle on I-5",
    blurb:
      "Everett is a straightforward run up I-5 outside commute hours, and the work up there is a different mix from Seattle's.",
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
    mile: -35,
    photo: "massExcavation",
    metaTitle: "Excavation & Demolition in Everett | Genesis",
    metaDescription:
      "Excavation, site prep and utility work in Everett and Snohomish County. Delta flats, the old grid, and newer ground to the south.",
  },
  {
    slug: "olympia",
    name: "Olympia",
    county: "Thurston County",
    distance: "About 55 miles south of Seattle on I-5",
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
    mile: 55,
    photo: "dozerMound",
    metaTitle: "Excavation & Land Clearing in Olympia | Genesis",
    metaDescription:
      "Land clearing, excavation and site prep in Olympia and Thurston County. Wooded parcels, stump removal, cut-and-fill on site.",
  },
  {
    slug: "kent",
    name: "Kent",
    county: "King County",
    distance: "About 20 miles south of Seattle on I-5",
    blurb:
      "Kent is two jobs in one city. The valley floor is the flattest, most open ground we work and the softest; the hills either side of it are ordinary till and ordinary slopes.",
    ground: [
      "The valley floor is old Green River bottom — silt and sand laid down by the river, farmland until the warehouses went up over it. It digs easily and it holds a wall badly. Water sits close enough to the surface that a hole left open overnight is often not the hole you left.",
      "East Hill and West Hill rise steeply on either side on glacial till. Same city, opposite problem: firm digging that takes a clean face, on lots where the approach is the hard part.",
      "Most of the valley was filled before it was built on, so what is under a slab down there is somebody else's import rather than native ground. We expect to find it and we price the haul accordingly.",
    ],
    areas: [
      {
        name: "Kent Valley industrial",
        note: "Warehouse and distribution ground. Big flat parcels with room to stage, soft subgrade, and a lot of asphalt and slab to come out before anything else starts.",
      },
      {
        name: "East Hill",
        note: "Residential plateau on firm till. The digging is straightforward; getting a machine up the hill and onto a narrow lot is what sets the price.",
      },
      {
        name: "West Hill and Midway",
        note: "Slope above the valley with the highway on top of it. Cut lots where the ground above has to be accounted for before the face comes out.",
      },
      {
        name: "Downtown and Meeker",
        note: "Older housing stock on small lots. Selective removal and foundation work more often than open teardowns.",
      },
      {
        name: "Panther Lake",
        note: "Newer infill on a plateau, often wooded, where clearing comes before anything gets dug.",
      },
    ],
    emphasis: ["underground-utilities", "excavation", "trucking-hauling"],
    mile: 20,
    photo: "utilities",
    metaTitle: "Excavation & Demolition in Kent | Genesis",
    metaDescription:
      "Excavation, trenching and hauling in Kent and the Green River valley. Soft valley fill, warehouse parcels, East Hill and West Hill slopes.",
  },
  {
    slug: "renton",
    name: "Renton",
    county: "King County",
    distance: "About 15 miles south-east of Seattle",
    blurb:
      "Renton is one of the closest cities to Seattle that we work, near enough that we can look at a site in the morning and still get a machine somewhere else that afternoon.",
    ground: [
      "The low part of the city sits where the Cedar River runs out into Lake Washington, on river deposit and a good deal of fill. Water is close to the surface and anything deep needs shoring.",
      "Renton Hill, Talbot Hill and the Highlands stand above it on till. Short steep streets, firm digging, and driveways that decide the machine before the work does.",
      "The flat industrial ground south and west of downtown is filled and level, and it is the one part of the city with real room to stockpile and stage rather than sequencing trucks against the machine.",
    ],
    areas: [
      {
        name: "Renton Highlands",
        note: "Plateau on firm till. A lot of the original wartime housing is coming out, so the work is teardown and replace on small platted lots.",
      },
      {
        name: "Talbot Hill",
        note: "Slopes with lots that fall away at the back. The order of the cut matters more than the size of the excavator.",
      },
      {
        name: "Downtown and the Cedar River",
        note: "Low, filled ground with water close to the surface. Trenches need shoring and the schedule has to allow for dewatering.",
      },
      {
        name: "Kennydale",
        note: "Hillside lots above Lake Washington, narrow and steep, where spoil has to go out as fast as it comes up.",
      },
      {
        name: "The Valley and Longacres",
        note: "Flat industrial parcels. Open access and space to work — rare enough in King County to be worth planning around.",
      },
    ],
    emphasis: ["demolition", "excavation", "underground-utilities"],
    mile: 15,
    photo: "groundCut",
    metaTitle: "Excavation & Demolition in Renton | Genesis",
    metaDescription:
      "Demolition, excavation and utility work in Renton. Cedar River valley fill, Highlands and Talbot Hill slopes, flat industrial ground.",
  },
  {
    slug: "auburn",
    name: "Auburn",
    county: "King County",
    distance: "About 28 miles south of Seattle on I-5",
    blurb:
      "Auburn sits on the widest, flattest floor in the valley. It is the one place we work where access is usually the easy part and the ground is the problem.",
    ground: [
      "The valley floor between the Green and White rivers is deep alluvium — soft, fine and slow to drain. It is easy digging and it will not stand a vertical wall, so trench work here is shored work.",
      "Winter matters more in Auburn than it does on the hills. Ground that carries a truck in August turns to mud in November, and we would rather build that into the schedule than discover it on site.",
      "Lea Hill to the east and the ground toward Algona to the west climb out of the valley onto till. Firm digging, but the approach roads are steep enough that truck size and trip count change.",
    ],
    areas: [
      {
        name: "The valley floor and Auburn Way",
        note: "Flat, open and wide. Genuine room to stage material and balance cut and fill rather than trucking everything off.",
      },
      {
        name: "Lea Hill",
        note: "Plateau east of the valley reached by one steep climb. Newer subdivisions, firm ground, awkward haul.",
      },
      {
        name: "Downtown Auburn",
        note: "Older platted lots on ordinary town frontages. Foundation and slab removal more often than clearing.",
      },
      {
        name: "Lakeland Hills",
        note: "Hillside south of the city where the cut, not the volume, sets the price.",
      },
      {
        name: "West Hill and the Algona edge",
        note: "The valley's western rise. Cut lots and driveway grades that limit what can get in.",
      },
    ],
    emphasis: ["site-preparation", "excavation", "trucking-hauling"],
    mile: 28,
    photo: "excavation",
    metaTitle: "Excavation & Site Prep in Auburn, WA | Genesis",
    metaDescription:
      "Excavation, site prep and hauling in Auburn. Soft valley alluvium, winter ground conditions, Lea Hill and Lakeland Hills slopes.",
  },
  {
    slug: "federal-way",
    name: "Federal Way",
    county: "King County",
    distance: "About 23 miles south of Seattle on I-5",
    blurb:
      "Federal Way sits up on the plateau rather than down in a valley, which makes it some of the most predictable digging between here and Tacoma.",
    ground: [
      "The city is on glacial till almost all the way across. It is dense, it is hard digging, and it takes a clean vertical face — the opposite of the valley cities either side of it.",
      "The exception is the western edge, where the plateau breaks off toward Puget Sound. Bluff lots there are about what is holding the ground up, not about how fast it comes out.",
      "Very little of Federal Way is raw land. It was built out between the 1960s and the 1990s, so the work is usually removing what is already there — pavement, slabs, commercial frontages — before anything new starts.",
    ],
    areas: [
      {
        name: "Pacific Highway S",
        note: "Commercial frontage work tight against a live road. Asphalt and slab removal where half the job is protecting what stays open.",
      },
      {
        name: "Twin Lakes and Mirror Lake",
        note: "Established residential with mature trees. Removals are as much about the approach across the lot as the work itself.",
      },
      {
        name: "Dash Point and Dumas Bay",
        note: "Bluff lots above the Sound. Long, steep approaches decide the machine size before anything is dug.",
      },
      {
        name: "City Center",
        note: "Large paved parcels being redeveloped. Open access and a lot of material to haul out.",
      },
      {
        name: "Redondo",
        note: "Steep ground dropping to the shoreline, with narrow streets and no room to turn a truck.",
      },
    ],
    emphasis: ["demolition", "site-preparation", "trucking-hauling"],
    mile: 23,
    photo: "sitePrep",
    metaTitle: "Demolition & Excavation in Federal Way | Genesis",
    metaDescription:
      "Demolition, slab and asphalt removal and site prep in Federal Way. Dense plateau till, commercial frontages, bluff lots above the Sound.",
  },
  {
    slug: "puyallup",
    name: "Puyallup",
    county: "Pierce County",
    distance: "About 35 miles south of Seattle, off I-5 at SR 512",
    blurb:
      "Puyallup splits cleanly between the valley floor and South Hill above it, and the two need such different planning that we quote them as different kinds of job.",
    ground: [
      "The valley floor is volcanic debris carried down from Rainier and then reworked by the river — deep, fine and soft. It digs fast, which is the trap: it will not hold a face, and the water table is close enough to matter on anything below a few feet.",
      "South Hill stands several hundred feet above the valley on firm till. Most new building in Puyallup happens up there, and it is ordinary, predictable digging.",
      "Much of the valley was farmland within living memory and still drains like it. Standing water in winter is normal rather than a surprise, and erosion control has to go in before the first cut, not after the first complaint.",
    ],
    areas: [
      {
        name: "The valley floor and River Road",
        note: "Flat former farm ground. Soft, wet in winter, and one of the few places around with room to stockpile properly.",
      },
      {
        name: "South Hill",
        note: "Plateau above the valley on firm till. The bulk of new pad prep and utility work in the city.",
      },
      {
        name: "Downtown Puyallup",
        note: "Narrow old lots with alley access and neighbours close on both sides. Protection costs real money here.",
      },
      {
        name: "Clarks Creek and Fruitland",
        note: "Low ground near the creek where drainage drives the sequence more than the excavation does.",
      },
      {
        name: "The Edgewood and Sumner edges",
        note: "Larger, often wooded parcels. Clearing and stump removal before a machine can work open ground.",
      },
    ],
    emphasis: ["site-preparation", "excavation", "underground-utilities"],
    mile: 35,
    photo: "hauling",
    metaTitle: "Excavation & Site Prep in Puyallup | Genesis",
    metaDescription:
      "Excavation, site prep and utility trenching in Puyallup. Soft valley ground and a high water table below, firm till on South Hill.",
  },
  {
    slug: "lakewood",
    name: "Lakewood",
    county: "Pierce County",
    distance: "About 40 miles south of Seattle on I-5",
    blurb:
      "Lakewood sits on prairie gravel, which makes it the best-draining ground anywhere we work and a genuinely different job from the valley cities north of it.",
    ground: [
      "The ground here is glacial outwash — sand and gravel washed out ahead of the ice and left flat. It drains almost as fast as it rains, so the standing water that dictates the schedule in the valleys is rarely the problem down here.",
      "Gravel cuts easily and stands badly. A trench wall in outwash sloughs without warning, so the shoring goes in on the short runs too.",
      "Lots are larger and flatter than anything in Seattle, and because the native material is granular there is often usable fill already on site instead of something to truck away.",
    ],
    areas: [
      {
        name: "The lakes — American, Gravelly, Steilacoom",
        note: "Waterfront lots with mature trees and long private driveways. The approach usually decides the machine.",
      },
      {
        name: "Tillicum",
        note: "Small lots on a narrow strip between the freeway and the lake. Tight work with nowhere to stage.",
      },
      {
        name: "Lakewood Towne Center",
        note: "Large commercial parcels. Pavement and slab removal with open access and real volume to haul.",
      },
      {
        name: "Springbrook and Woodbrook",
        note: "Bigger parcels with room to balance cut and fill on site rather than trucking it both directions.",
      },
      {
        name: "The Steilacoom edge",
        note: "Bluff ground above the Sound where what holds the slope matters more than what comes out of it.",
      },
    ],
    emphasis: ["site-preparation", "excavation", "trucking-hauling"],
    mile: 40,
    photo: "clearingForest",
    metaTitle: "Excavation & Land Clearing in Lakewood | Genesis",
    metaDescription:
      "Land clearing, excavation and site prep in Lakewood. Free-draining prairie gravel, large parcels, lakeside and bluff access.",
  },
  {
    slug: "lynnwood",
    name: "Lynnwood",
    county: "Snohomish County",
    distance: "About 18 miles north of Seattle on I-5",
    blurb:
      "Lynnwood is the closest thing to Seattle-style redevelopment north of the ship canal — small older parcels coming down to make room for something denser.",
    ground: [
      "The city sits on a till plateau. The digging is firm and predictable, but till does not drain, so winter water perches on top of it instead of soaking away. A hole here fills and then stays full.",
      "The housing stock is mostly 1950s to 1970s on ordinary platted lots, which means teardown-and-replace work and a steady supply of old foundations, buried oil tanks and septic that was abandoned rather than removed.",
      "The western edge falls toward the Sound, and that slope is the one part of the area where the cut has to be planned around what is holding the ground above it.",
    ],
    areas: [
      {
        name: "City Center and 196th",
        note: "Single-storey commercial parcels being redeveloped, tight against roads that stay open through the work.",
      },
      {
        name: "Alderwood",
        note: "Large paved parcels with open access. Asphalt and slab volume rather than structures.",
      },
      {
        name: "Older residential north of 196th",
        note: "Mid-century houses on small lots with mature trees. Selective removal and full teardowns both.",
      },
      {
        name: "Meadowdale",
        note: "Slope ground toward the Sound. Sensitive enough that the sequence of the cut is the whole plan.",
      },
      {
        name: "Martha Lake",
        note: "Infill on a wooded plateau. Clearing and stump removal before any machine works open ground.",
      },
    ],
    emphasis: ["demolition", "excavation", "site-preparation"],
    mile: -18,
    photo: "demolition",
    metaTitle: "Demolition & Excavation in Lynnwood | Genesis",
    metaDescription:
      "Demolition, teardowns and excavation in Lynnwood. Firm till that drains badly, mid-century lots, redevelopment along 196th.",
  },
  {
    slug: "marysville",
    name: "Marysville",
    county: "Snohomish County",
    distance: "About 40 miles north of Seattle on I-5",
    blurb:
      "Marysville is the far north end of what we cover. Like Olympia, it is far enough that we plan the work in longer stretches rather than short visits.",
    ground: [
      "The south end of the city is delta ground along the sloughs — soft, wet, and with the water table at or near the surface. Anything deep there needs shoring and often dewatering, and that is a different number from the same footage on firm ground.",
      "North and east the land rises onto firmer till with larger parcels, more standing timber and more clearing work before the digging starts.",
      "Smokey Point at the top end is flat, open and still being built out, so it is pad preparation and utility runs rather than removal.",
    ],
    areas: [
      {
        name: "Downtown and Ebey Slough",
        note: "Low delta ground. Soft and wet, and the schedule has to allow for shoring on anything below a few feet.",
      },
      {
        name: "Smokey Point",
        note: "Flat, open ground with room to stage. Pad prep and utility trenching rather than teardowns.",
      },
      {
        name: "Sunnyside and Getchell",
        note: "Larger rural parcels, mostly wooded. Clearing and stump removal is usually the bulk of the job.",
      },
      {
        name: "The Lake Stevens edge",
        note: "Sloping ground east of the city where access and the order of the cut matter more than volume.",
      },
      {
        name: "West of I-5 toward the bay",
        note: "Low ground near the water. Drainage drives the sequence and dewatering is a real line item.",
      },
    ],
    emphasis: ["site-preparation", "underground-utilities", "excavation"],
    mile: -40,
    photo: "hero",
    metaTitle: "Excavation & Site Prep in Marysville | Genesis",
    metaDescription:
      "Site prep, clearing and utility work in Marysville. Soft slough ground at the south end, firmer till and wooded parcels north.",
  },
];

export const cityBySlug = (slug: string) => cities.find((c) => c.slug === slug);

/** Every city, north to south along I-5. */
export const citiesNorthToSouth = [...cities].sort((a, b) => a.mile - b.mile);
