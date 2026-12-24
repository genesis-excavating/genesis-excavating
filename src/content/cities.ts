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
      "Seattle projects run on tight parcels, steep grades and two very different soils. We walk every Seattle site before we bid it, so the proposal reflects access and ground conditions rather than the drawings alone.",
    ground: [
      "Most of the city sits on glacial till: dense, compacted soil that holds a vertical face and is slow to excavate. The Duwamish valley is the opposite, with soft fill and alluvium where trench walls require shoring.",
      "Grade changes are common. A parcel that reads level from the street often falls away at the rear, which affects equipment access, haul routing and where spoil can be staged.",
      "Space is the constant constraint. Parcels are narrow, stockpile room is rare, and haul has to be sequenced with excavation rather than handled at the end.",
    ],
    areas: [
      {
        name: "Queen Anne",
        note: "Steep streets and narrow frontages. Access sets equipment size before the scope does.",
      },
      {
        name: "Ballard",
        note: "Dense multi-family infill with alley access and adjacent buildings close on both sides.",
      },
      {
        name: "West Seattle",
        note: "Slopes and bluff-edge parcels where excavation is planned around the stability of the ground above.",
      },
      {
        name: "Georgetown and SODO",
        note: "Flat industrial ground in the Duwamish valley. Soft fill and high groundwater, with room to stage.",
      },
      {
        name: "Magnolia",
        note: "Bluff parcels with long approaches and limited room for trucks to turn.",
      },
      {
        name: "Beacon Hill and Rainier Valley",
        note: "Ridge and valley on the same project. Older building stock, so demolition often precedes new work.",
      },
    ],
    emphasis: ["demolition", "excavation", "underground-utilities"],
    mile: 0,
    photo: "gradedSite",
    metaTitle: "Excavation & Demolition in Seattle | Genesis",
    metaDescription:
      "Demolition, excavation and utility work in Seattle for public and commercial projects. Constrained parcels, glacial till, slopes and valley fill.",
  },
  {
    slug: "tacoma",
    name: "Tacoma",
    county: "Pierce County",
    blurb:
      "Tacoma runs from the tideflats up a series of hillside terraces, and the two need different equipment, different protective systems and different haul plans.",
    ground: [
      "The city rises from the waterfront in steps, so many parcels sit on a slope even where the street frontage is level.",
      "The tideflats are flat industrial fill with good access and room to stage, but the ground is soft and groundwater is close to the surface.",
      "Much of the building stock is old. Demolition, foundation removal and unrecorded buried obstructions from earlier development are typical scope items.",
    ],
    areas: [
      {
        name: "North End and Proctor",
        note: "Established parcels with older structures. Selective demolition and foundation removal more often than clearing.",
      },
      {
        name: "Hilltop",
        note: "Infill on small parcels, where protection of adjacent buildings can cost as much as the demolition.",
      },
      {
        name: "Tideflats and the Port",
        note: "Flat, open industrial ground with space to stockpile and stage.",
      },
      {
        name: "South Tacoma",
        note: "Commercial frontages where slab and pavement removal is more common than structures.",
      },
      {
        name: "Northeast Tacoma",
        note: "Hillside parcels above the tideflats with steep, limited access.",
      },
    ],
    emphasis: ["demolition", "excavation", "trucking-hauling"],
    mile: 25,
    photo: "loadingTruck",
    metaTitle: "Excavation & Demolition in Tacoma | Genesis",
    metaDescription:
      "Demolition, excavation and trucking in Tacoma and Pierce County. Hillside parcels, older building stock and tideflat industrial ground.",
  },
  {
    slug: "everett",
    name: "Everett",
    county: "Snohomish County",
    blurb:
      "Everett combines soft delta ground, a dense historic grid and newer development to the south, and each calls for a different approach to excavation and utilities.",
    ground: [
      "The low ground along the Snohomish River delta is soft and saturated, with groundwater shallow enough to affect any deep excavation.",
      "The older city sits on a peninsula of firmer ground, in a tight street grid with narrow parcels.",
      "South and east of downtown, development is newer and more open: more clearing and pad preparation, less demolition.",
    ],
    areas: [
      {
        name: "Riverside and the delta flats",
        note: "Soft, wet ground. Deep work needs shoring and often dewatering, and the schedule has to carry it.",
      },
      {
        name: "North Everett",
        note: "The historic grid. Narrow parcels, alley access and mature trees that limit equipment approach.",
      },
      {
        name: "Waterfront and industrial",
        note: "Flat, filled ground with room to stage material.",
      },
      {
        name: "South Everett and Silver Lake",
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
      "Olympia is the south end of our service area. We plan work there in longer mobilizations rather than short visits, which suits the larger parcels typical of the area.",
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
        name: "Eastside",
        note: "Established neighbourhoods with older structures on standard town lots.",
      },
      {
        name: "Lacey and Tumwater edges",
        note: "Larger parcels with room to balance cut and fill on site.",
      },
    ],
    emphasis: ["site-preparation", "excavation", "trucking-hauling"],
    mile: 55,
    photo: "dozerMound",
    metaTitle: "Excavation & Land Clearing in Olympia | Genesis",
    metaDescription:
      "Clearing, excavation and site development in Olympia and Thurston County. Wooded parcels, grubbing, and cut and fill balanced on site.",
  },
  {
    slug: "kent",
    name: "Kent",
    county: "King County",
    blurb:
      "Kent is two sites in one city: a flat, open valley floor on soft ground, and the till hillsides either side of it.",
    ground: [
      "The valley floor is former Green River bottomland: silt and sand that excavates easily and holds a trench wall poorly. Groundwater is shallow, and open excavations can change overnight.",
      "East Hill and West Hill rise steeply on glacial till. The digging is firm and holds a face; access is the constraint.",
      "Most of the valley was filled before it was developed, so material under existing slabs is often imported fill rather than native soil. We plan for it and price the export accordingly.",
    ],
    areas: [
      {
        name: "Kent Valley industrial",
        note: "Warehouse and distribution parcels. Room to stage, soft subgrade, and significant pavement and slab removal before new work begins.",
      },
      {
        name: "East Hill",
        note: "Plateau on firm till. Excavation is straightforward; access to narrow parcels sets the price.",
      },
      {
        name: "West Hill and Midway",
        note: "Slope above the valley with the highway along the top. Cuts are planned around the ground above them.",
      },
      {
        name: "Downtown and Meeker",
        note: "Older structures on small parcels. Selective demolition and foundation removal more often than full teardowns.",
      },
      {
        name: "Panther Lake",
        note: "Newer infill on a wooded plateau, with clearing ahead of excavation.",
      },
    ],
    emphasis: ["underground-utilities", "excavation", "trucking-hauling"],
    mile: 20,
    photo: "utilities",
    metaTitle: "Excavation & Demolition in Kent | Genesis",
    metaDescription:
      "Excavation, utility installation and trucking in Kent and the Green River valley. Soft valley fill, industrial parcels, East Hill and West Hill slopes.",
  },
  {
    slug: "renton",
    name: "Renton",
    county: "King County",
    blurb:
      "Renton is one of the closest cities to Seattle in our service area, with river-deposit lowlands, till hillsides and flat industrial ground within a few miles of each other.",
    ground: [
      "The lower city sits where the Cedar River meets Lake Washington, on river deposits and substantial fill. Groundwater is shallow and deep work requires shoring.",
      "Renton Hill, Talbot Hill and the Highlands stand above it on till: short steep streets, firm excavation and access that determines equipment size.",
      "The flat industrial ground south and west of downtown is filled and level, and offers the most room in the city to stockpile and stage.",
    ],
    areas: [
      {
        name: "Renton Highlands",
        note: "Plateau on firm till with mid-century housing being redeveloped. Demolition and replacement on small platted parcels.",
      },
      {
        name: "Talbot Hill",
        note: "Slopes with parcels that fall away at the rear. Cut sequencing matters more than excavator size.",
      },
      {
        name: "Downtown and the Cedar River",
        note: "Low, filled ground with shallow groundwater. Trenches require shoring and the schedule has to allow for dewatering.",
      },
      {
        name: "Kennydale",
        note: "Steep, narrow parcels above Lake Washington, where spoil has to leave as fast as it is excavated.",
      },
      {
        name: "The Valley and Longacres",
        note: "Flat industrial parcels with open access and room to work.",
      },
    ],
    emphasis: ["demolition", "excavation", "underground-utilities"],
    mile: 15,
    photo: "groundCut",
    metaTitle: "Excavation & Demolition in Renton | Genesis",
    metaDescription:
      "Demolition, excavation and utility installation in Renton. Cedar River valley fill, Highlands and Talbot Hill slopes, flat industrial ground.",
  },
  {
    slug: "auburn",
    name: "Auburn",
    county: "King County",
    blurb:
      "Auburn sits on the widest, flattest part of the valley. Access is usually straightforward; the ground is the challenge.",
    ground: [
      "The valley floor between the Green and White rivers is deep alluvium: soft, fine and slow to drain. It excavates easily and will not stand a vertical wall, so trench work here is shored work.",
      "Season matters more in Auburn than on the hills. Ground that carries loaded trucks in August will not in November, and we build that into the schedule from the bid.",
      "Lea Hill to the east and the rise toward Algona to the west climb onto till. Excavation is firm, but steep approach roads change truck size and trip counts.",
    ],
    areas: [
      {
        name: "The valley floor and Auburn Way",
        note: "Flat, open and wide, with room to stage material and balance cut and fill on site.",
      },
      {
        name: "Lea Hill",
        note: "Plateau east of the valley reached by a single steep climb. Firm ground, longer haul cycles.",
      },
      {
        name: "Downtown Auburn",
        note: "Older parcels on standard town frontages. Foundation and slab removal more often than clearing.",
      },
      {
        name: "Lakeland Hills",
        note: "Hillside development south of the city, where cut geometry sets the price more than volume.",
      },
      {
        name: "West Hill and the Algona edge",
        note: "The western rise of the valley. Cut parcels and access grades that limit equipment.",
      },
    ],
    emphasis: ["site-preparation", "excavation", "trucking-hauling"],
    mile: 28,
    photo: "excavation",
    metaTitle: "Excavation & Site Prep in Auburn, WA | Genesis",
    metaDescription:
      "Excavation, site development and trucking in Auburn. Soft valley alluvium, wet-season ground conditions, Lea Hill and Lakeland Hills slopes.",
  },
  {
    slug: "federal-way",
    name: "Federal Way",
    county: "King County",
    blurb:
      "Federal Way sits on the plateau rather than in a valley, which makes it some of the most predictable ground between Seattle and Tacoma.",
    ground: [
      "The city is on glacial till almost throughout. It is dense, slow to excavate and holds a vertical face, unlike the valley cities on either side.",
      "The exception is the western edge, where the plateau breaks toward Puget Sound. Bluff parcels there are planned around slope stability first.",
      "Little of Federal Way is undeveloped. Most work begins with removing what is already there, such as pavement, slabs and commercial structures.",
    ],
    areas: [
      {
        name: "Pacific Highway S",
        note: "Commercial frontage against a live arterial. Pavement and slab removal phased to keep businesses open.",
      },
      {
        name: "Twin Lakes and Mirror Lake",
        note: "Established development with mature trees, where equipment approach shapes the plan.",
      },
      {
        name: "Dash Point and Dumas Bay",
        note: "Bluff parcels above the Sound. Long, steep approaches determine equipment size.",
      },
      {
        name: "City Center",
        note: "Large paved parcels under redevelopment. Open access and significant export volume.",
      },
      {
        name: "Redondo",
        note: "Steep ground to the shoreline, with narrow streets and limited truck access.",
      },
    ],
    emphasis: ["demolition", "site-preparation", "trucking-hauling"],
    mile: 23,
    photo: "sitePrep",
    metaTitle: "Demolition & Excavation in Federal Way | Genesis",
    metaDescription:
      "Demolition, pavement and slab removal and site development in Federal Way. Dense plateau till, commercial frontages, bluff parcels.",
  },
  {
    slug: "puyallup",
    name: "Puyallup",
    county: "Pierce County",
    blurb:
      "Puyallup divides between the valley floor and South Hill, and the two differ enough that we scope and schedule them as different types of project.",
    ground: [
      "The valley floor is volcanic debris from Mount Rainier, reworked by the river: deep, fine and soft. It excavates quickly but will not hold a face, and groundwater affects anything more than a few feet deep.",
      "South Hill stands several hundred feet above the valley on firm till. Most new development in Puyallup is there, on predictable ground.",
      "Much of the valley was farmland until recently and still drains like it. Standing water in winter is normal, and TESC has to be in place before the first cut.",
    ],
    areas: [
      {
        name: "The valley floor and River Road",
        note: "Flat former farmland. Soft and wet in winter, with room to stockpile.",
      },
      {
        name: "South Hill",
        note: "Plateau on firm till carrying most of the city's pad preparation and utility work.",
      },
      {
        name: "Downtown Puyallup",
        note: "Narrow older parcels with alley access and adjacent buildings on both sides. Protection is a real cost.",
      },
      {
        name: "Clarks Creek and Fruitland",
        note: "Low ground near the creek, where drainage drives sequencing more than excavation does.",
      },
      {
        name: "The Edgewood and Sumner edges",
        note: "Larger, often wooded parcels that need clearing before excavation.",
      },
    ],
    emphasis: ["site-preparation", "excavation", "underground-utilities"],
    mile: 35,
    photo: "hauling",
    metaTitle: "Excavation & Site Prep in Puyallup | Genesis",
    metaDescription:
      "Excavation, site development and utility installation in Puyallup. Soft valley ground and high groundwater below, firm till on South Hill.",
  },
  {
    slug: "lakewood",
    name: "Lakewood",
    county: "Pierce County",
    blurb:
      "Lakewood sits on prairie gravel, the best-draining ground in our service area, and a different project from the valley cities to the north.",
    ground: [
      "The ground is glacial outwash: sand and gravel deposited ahead of the ice sheet and left flat. It drains quickly, so the standing water that controls valley schedules is rarely a factor.",
      "Gravel excavates easily but does not stand. Outwash trench walls slough without warning, so protective systems go in on short runs as well as long ones.",
      "Parcels are larger and flatter than in Seattle, and the granular native material is often suitable for reuse as fill rather than export.",
    ],
    areas: [
      {
        name: "The lakes: American, Gravelly, Steilacoom",
        note: "Waterfront parcels with mature trees and long private access roads that determine equipment.",
      },
      {
        name: "Tillicum",
        note: "Small parcels on a narrow strip between I-5 and the lake, with no room to stage.",
      },
      {
        name: "Lakewood Towne Center",
        note: "Large commercial parcels. Pavement and slab removal with open access and high export volume.",
      },
      {
        name: "Springbrook and Woodbrook",
        note: "Larger parcels with room to balance cut and fill on site.",
      },
      {
        name: "The Steilacoom edge",
        note: "Bluff ground above the Sound, planned around slope stability.",
      },
    ],
    emphasis: ["site-preparation", "excavation", "trucking-hauling"],
    mile: 40,
    photo: "clearingForest",
    metaTitle: "Excavation & Land Clearing in Lakewood | Genesis",
    metaDescription:
      "Clearing, excavation and site development in Lakewood. Free-draining prairie gravel, large parcels, lakeside and bluff access.",
  },
  {
    slug: "lynnwood",
    name: "Lynnwood",
    county: "Snohomish County",
    blurb:
      "Lynnwood is redeveloping at density, with older low-rise parcels cleared for multi-family and mixed-use construction.",
    ground: [
      "The city sits on a till plateau. Excavation is firm and predictable, but till does not drain, so winter water perches on it rather than soaking away. Open excavations fill and stay full without dewatering.",
      "Existing development is mostly from the 1950s to the 1970s, which means demolition and replacement, old foundations, abandoned oil tanks and septic systems left in place.",
      "The western edge falls toward the Sound, and that slope is the one part of the city where cuts are planned around the ground above them.",
    ],
    areas: [
      {
        name: "City Center and 196th",
        note: "Single-storey commercial parcels under redevelopment, against arterials that stay open through the work.",
      },
      {
        name: "Alderwood",
        note: "Large paved parcels with open access. Pavement and slab volume rather than structures.",
      },
      {
        name: "North of 196th",
        note: "Mid-century development on small parcels with mature trees. Selective and full demolition.",
      },
      {
        name: "Meadowdale",
        note: "Slope ground toward the Sound, where cut sequencing is the plan.",
      },
      {
        name: "Martha Lake",
        note: "Infill on a wooded plateau, with clearing ahead of excavation.",
      },
    ],
    emphasis: ["demolition", "excavation", "site-preparation"],
    mile: -18,
    photo: "demolition",
    metaTitle: "Demolition & Excavation in Lynnwood | Genesis",
    metaDescription:
      "Demolition, excavation and site development in Lynnwood. Poorly draining till, mid-century parcels, redevelopment along 196th.",
  },
  {
    slug: "marysville",
    name: "Marysville",
    county: "Snohomish County",
    blurb:
      "Marysville is the north end of our service area. As in Olympia, we plan work there in longer mobilizations rather than short visits.",
    ground: [
      "The south end of the city is delta ground along the sloughs: soft, saturated and with groundwater at or near the surface. Deep work there needs shoring and often dewatering, and costs more per foot than the same run on firm ground.",
      "North and east the land rises onto firmer till, with larger parcels, more standing timber and more clearing before excavation.",
      "Smokey Point at the north end is flat, open and still developing, so the work is pad preparation and utility installation rather than demolition.",
    ],
    areas: [
      {
        name: "Downtown and Ebey Slough",
        note: "Low delta ground. Soft and wet, with shoring on anything more than a few feet deep.",
      },
      {
        name: "Smokey Point",
        note: "Flat, open ground with room to stage. Pad preparation and utility trenching.",
      },
      {
        name: "Sunnyside and Getchell",
        note: "Larger, mostly wooded parcels where clearing is usually the largest part of the scope.",
      },
      {
        name: "The Lake Stevens edge",
        note: "Sloping ground east of the city where access and cut sequencing matter more than volume.",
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
      "Site development, clearing and utility installation in Marysville. Soft slough ground to the south, firmer till and wooded parcels north.",
  },
];

export const cityBySlug = (slug: string) => cities.find((c) => c.slug === slug);

/** Every city, north to south along I-5. */
export const citiesNorthToSouth = [...cities].sort((a, b) => a.mile - b.mile);
