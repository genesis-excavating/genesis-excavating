import type { MediaKey } from "./media";

/**
 * About page copy.
 *
 * No founding date, crew size, equipment list or job history — none of it is
 * confirmed. Nothing that sells the company as small or new, and no "based in"
 * line: the address lives on /contact only. What this page sells is what it is
 * like to hire us, which the reviews back up: quick replies, plans read
 * properly, a site left ready for the next trade.
 */

export const about = {
  metaTitle: "About Genesis Excavation & Demolition",
  metaDescription:
    "About Genesis Excavation & Demolition: excavation, demolition, site preparation and hauling for contractors and property owners from Everett to Olympia.",

  hero: {
    headline: "About us",
    sub: "Genesis Excavation & Demolition handles excavation, demolition, site preparation and hauling for contractors, developers and property owners from Everett to Olympia.",
  },

  photo: "dozerMound" as MediaKey,

  expect: {
    heading: "Why clients hire us",
    items: [
      {
        title: "Responsive",
        body: "Send us the site and you get a reply, not a voicemail loop. If it is not work we should take on, we say so straight away so you can move on.",
      },
      {
        title: "Built to plan",
        body: "Footings, pads and trenches go in at the dimensions and grades on the drawings, so the inspection is a formality and nobody pays for fill to put back what was over-dug.",
      },
      {
        title: "Clean handover",
        body: "Debris hauled, backfill compacted, erosion control in place. The next trade starts on ground they can build on, not on our cleanup.",
      },
    ],
  },

  how: {
    heading: "Our process",
    steps: [
      {
        step: "Contact us",
        body: "Tell us where the site is and what has to happen to it. A few photos help. If it is not our kind of job, we tell you then rather than after a week of waiting.",
      },
      {
        step: "Site visit",
        body: "Ground around Puget Sound changes over short distances, and access decides more of the price than square footage does. Seeing it first means pricing it once.",
      },
      {
        step: "Written quote",
        body: "What is included and what is not. The things that usually become change orders — stumps, buried debris, unexpected depth — are called out up front.",
      },
      {
        step: "The work",
        body: "Erosion control first, the dig in the right order, backfill compacted rather than pushed back in, and the site left clean.",
      },
    ],
  },

  cta: {
    heading: "Request a quote",
  },
} as const;
