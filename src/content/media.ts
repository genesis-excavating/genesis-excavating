import type { StaticImageData } from "next/image";

import heroLoading from "../../public/images/hero-loading.jpg";
import excavationSite from "../../public/images/excavation-site.jpg";
import demolitionRubble from "../../public/images/demolition-rubble.jpg";
import sitePrepCleared from "../../public/images/site-prep-cleared.jpg";
import utilitiesTrench from "../../public/images/utilities-trench.jpg";
import haulingRoad from "../../public/images/hauling-road.jpg";
import machineDetail from "../../public/images/machine-detail.jpg";
import massExcavation from "../../public/images/mass-excavation.jpg";
import dozerMound from "../../public/images/dozer-mound.jpg";
import clearingForest from "../../public/images/clearing-forest.jpg";
import groundCut from "../../public/images/ground-cut.jpg";
import gradedSite from "../../public/images/graded-site.jpg";
import loadingTruck from "../../public/images/loading-truck.jpg";

/**
 * PLACEHOLDER PHOTOGRAPHY.
 *
 * None of these are Genesis's machines, crews or jobsites. They are CC0 /
 * Public Domain Mark images standing in until Stan supplies his own, and they
 * must never be captioned or implied to be his work. Alt text describes the
 * scene generically for that reason.
 *
 * To swap one in: drop the real file into public/images/ under the same name,
 * update `alt` to describe the actual jobsite, and delete the `credit` entry.
 * No component changes required.
 */

export type Photo = {
  src: StaticImageData;
  alt: string;
  /** Provenance. Absent once a real Genesis photo replaces the placeholder. */
  credit?: { license: string; source: string };
  /** The shot to replace this with, for the handover list. */
  wanted: string;
};

export const media = {
  hero: {
    src: heroLoading,
    alt: "A tracked excavator loading soil into an articulated hauler on a muddy site under an overcast sky.",
    credit: {
      license: "Public Domain Mark 1.0",
      source: "https://www.flickr.com/photos/119122703@N02/53956169417",
    },
    wanted: "Wide shot of a Genesis machine mid-swing, dust or mud in the air.",
  },
  excavation: {
    src: excavationSite,
    alt: "An excavator with its bucket lowered beside a pile of excavated soil on an open site.",
    credit: {
      license: "CC0 1.0",
      source: "https://www.rawpixel.com/image/9658215/image-public-domain-construction-photo",
    },
    wanted: "A foundation or mass excavation Genesis dug, shot from the spoil pile.",
  },
  demolition: {
    src: demolitionRubble,
    alt: "An excavator bucket poised over a pile of broken concrete behind site fencing.",
    credit: {
      license: "CC0 1.0",
      source: "https://commons.wikimedia.org/w/index.php?curid=126216115",
    },
    wanted: "A structure Genesis took down — ideally a before and after pair.",
  },
  sitePrep: {
    src: sitePrepCleared,
    alt: "Cleared ground with stumps and rock, a haul truck working at the edge of standing timber.",
    credit: {
      license: "Public Domain Mark 1.0",
      source: "https://www.flickr.com/photos/119122703@N02/53957385379",
    },
    wanted: "A lot Genesis cleared, showing the finished pad.",
  },
  utilities: {
    src: utilitiesTrench,
    alt: "A compact excavator cutting a narrow utility trench across open ground.",
    credit: {
      license: "Public Domain Mark 1.0",
      source: "https://www.flickr.com/photos/41284017@N08/52369361361",
    },
    wanted: "An open trench with pipe bedded, before backfill.",
  },
  hauling: {
    src: haulingRoad,
    alt: "A loaded haul truck on a wet gravel road between stands of conifer.",
    credit: {
      license: "Public Domain Mark 1.0",
      source: "https://www.flickr.com/photos/119122703@N02/53957385379",
    },
    wanted: "Genesis's truck loaded, or material being placed on a site.",
  },
  machineDetail: {
    src: machineDetail,
    alt: "The bucket and cab of a tracked excavator at close range, dust hanging in the air.",
    credit: { license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Nitty_gritty_and_deployment_ready_(5921581).jpg" },
    wanted: "One of Stan's machines shot low and close, filling the frame.",
  },
  massExcavation: {
    src: massExcavation,
    alt: "A dozer and haul trucks working a wide bench of broken rock and soil.",
    credit: { license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Assignment-_48-DPA-N_OSM_IL_10-18-05)_Office_of_Surface_Mining.jpg" },
    wanted: "A mass excavation Genesis dug, wide enough to show the scale.",
  },
  dozerMound: {
    src: dozerMound,
    alt: "A dozer on a mound of freshly turned earth, standing conifers behind it.",
    credit: { license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Latvian_and_US_Engineers_Level_Up_Joint_Capabilities.jpg" },
    wanted: "A wooded lot Genesis cleared, showing the finished pad.",
  },
  clearingForest: {
    src: clearingForest,
    alt: "Two dozers working along the edge of standing timber, cleared ground and root balls in front of them.",
    credit: { license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Latvian_and_US_Engineers_Level_Up_Joint_Capabilities.jpg" },
    wanted: "Clearing and grubbing on one of Stan's jobs.",
  },
  groundCut: {
    src: groundCut,
    alt: "A cut face of excavated ground showing the layers of soil and rock beneath the surface.",
    credit: { license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:A_view_of_Hoover_Creek_awaiting_excavation.jpg" },
    wanted: "An open cut on a Genesis job, shot square to the face.",
  },
  gradedSite: {
    src: gradedSite,
    alt: "A large urban site excavated and graded, a haul road curving through it, city buildings behind.",
    credit: { license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Columbus_City_Center_Mall_construction_-_DPLA.jpg" },
    wanted: "A city-lot excavation Genesis dug, shot from above if possible.",
  },
  loadingTruck: {
    src: loadingTruck,
    alt: "An excavator loading a dump truck on open ground cut down to subsoil.",
    credit: { license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Fort_Stewart-Hunter_Army_Airfield_construction.jpg" },
    wanted: "Genesis loading out, spoil leaving the site.",
  },
} as const satisfies Record<string, Photo>;

export type MediaKey = keyof typeof media;
