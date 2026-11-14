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
 * Genesis's own jobsite photography, from Stan's Lightroom album (ALBUM below).
 *
 * The keys are slot names that predate the real photos, so a key describes
 * where the image is used rather than what is in it — `massExcavation` is the
 * waterfront teardown, `dozerMound` is a bucket of spoil. Read `alt` for what
 * is actually in the frame.
 *
 * Rules that still hold now the photos are real:
 * - Alt text and any caption describe the work, never a place. A photo sits on
 *   a city page as that page's banner, not as a claim the job was in that
 *   city. If Stan confirms where a job was, move it to that city's page.
 * - The phone number appears on /contact only. `machineDetail` shows it on the
 *   machine decal, so that photo is used on /contact and nowhere else.
 * - Third-party signs and phone numbers in frame are blurred in the source
 *   (`utilities`, `gradedSite`). Re-export from the album and they come back.
 * - `projects` in content/projects.ts stays empty until Stan gives the scope,
 *   place and date for a job. A good photo is not a case study.
 *
 * `position` is the object-position for photos cropped into wide banners —
 * mostly the portrait shots, which would otherwise lose their subject.
 */

const ALBUM = "https://lightroom.adobe.com/shares/b61299c79ae2420c8649735894934234";
const OWN = "Genesis Excavation & Demolition, own photography";

export type Photo = {
  src: StaticImageData;
  alt: string;
  /** Provenance — required for every image, own or licensed. */
  credit: { license: string; source: string };
  /** CSS object-position when the frame is cropped. Defaults to centre. */
  position?: string;
};

export const media = {
  hero: {
    src: heroLoading,
    alt: "An excavator digging out a lot beside a brick house, a dump truck backed in from the street to take the spoil, orange fencing along the property line.",
    credit: { license: OWN, source: ALBUM },
  },
  excavation: {
    src: excavationSite,
    alt: "Looking straight down on an excavated city lot: four foundation footprints formed in the dirt, a mini excavator working, orange silt fence around the edge.",
    credit: { license: OWN, source: ALBUM },
  },
  demolition: {
    src: demolitionRubble,
    alt: "Aerial view of a hillside house half torn down, an excavator working in the debris, neighbouring houses and fencing left untouched.",
    credit: { license: OWN, source: ALBUM },
  },
  sitePrep: {
    src: sitePrepCleared,
    alt: "Aerial view of an overgrown residential lot being cleared, an excavator pulling out brush beside the old driveway.",
    credit: { license: OWN, source: ALBUM },
  },
  utilities: {
    src: utilitiesTrench,
    alt: "A utility trench cut along a road edge, green sewer pipe laid out beside it, a mini excavator and crew working behind traffic cones.",
    credit: { license: OWN, source: ALBUM },
  },
  hauling: {
    src: haulingRoad,
    alt: "An excavator loading broken concrete into a dump truck on a lot being cleared, a worker raking the ground behind.",
    credit: { license: OWN, source: ALBUM },
  },
  machineDetail: {
    src: machineDetail,
    alt: "The Genesis Excavation & Demolition decal on the side of a yellow tracked excavator.",
    credit: { license: OWN, source: ALBUM },
    position: "50% 54%",
  },
  massExcavation: {
    src: massExcavation,
    alt: "An excavator tearing down a house above the water, loading the debris straight into a container beside it.",
    credit: { license: OWN, source: ALBUM },
    position: "50% 12%",
  },
  dozerMound: {
    src: dozerMound,
    alt: "An excavator bucket heaped with brown spoil, the operator in the cab behind it.",
    credit: { license: OWN, source: ALBUM },
    position: "50% 58%",
  },
  clearingForest: {
    src: clearingForest,
    alt: "An excavator with a thumb attachment clearing brush and old fencing off a lot, a worker in a hi-vis vest watching from the side.",
    credit: { license: OWN, source: ALBUM },
    position: "50% 40%",
  },
  groundCut: {
    src: groundCut,
    alt: "A mini excavator cutting a deep, narrow trench along the side of a house, the spoil piled on the far bank.",
    credit: { license: OWN, source: ALBUM },
    position: "50% 27%",
  },
  gradedSite: {
    src: gradedSite,
    alt: "Aerial view of a cleared commercial lot behind a new building, a trench cut to the road with pipe staged beside it.",
    credit: { license: OWN, source: ALBUM },
  },
  loadingTruck: {
    src: loadingTruck,
    alt: "Looking down on an excavator breaking through the roof of a house, the debris pulled out across the back deck.",
    credit: { license: OWN, source: ALBUM },
  },
} as const satisfies Record<string, Photo>;

export type MediaKey = keyof typeof media;
