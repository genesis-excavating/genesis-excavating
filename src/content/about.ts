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
    "Excavation, demolition and site prep from Everett to Olympia. Straight answers before the job, clean ground after it.",

  hero: {
    headline: "Straight answers, clean ground",
    sub: "We dig, demolish and haul for builders, developers and homeowners from Everett down to Olympia. You find out what the job involves before we start, and the site is ready for whoever comes next when we leave.",
  },

  photo: "dozerMound" as MediaKey,

  expect: {
    heading: "What working with us is like",
    items: [
      {
        title: "You hear back",
        body: "Send us the site and you get a reply, not a voicemail loop. If it is not work we should take on, we say so straight away so you can move on.",
      },
      {
        title: "We work from your plans",
        body: "Footings, pads and trenches go in at the dimensions and grades on the drawings, so the inspection is a formality and nobody pays for fill to put back what was over-dug.",
      },
      {
        title: "We leave it ready",
        body: "Debris hauled, backfill compacted, erosion control in place. The next trade starts on ground they can build on, not on our cleanup.",
      },
    ],
  },

  how: {
    heading: "How a job runs",
    steps: [
      {
        step: "You get in touch",
        body: "Tell us where the site is and what has to happen to it. A few photos help. If it is not our kind of job, we tell you then rather than after a week of waiting.",
      },
      {
        step: "We look at the site",
        body: "Ground around Puget Sound changes over short distances, and access decides more of the price than square footage does. Seeing it first means pricing it once.",
      },
      {
        step: "You get a written number",
        body: "What is included and what is not. The things that usually become change orders — stumps, buried debris, unexpected depth — are called out up front.",
      },
      {
        step: "We do the work",
        body: "Erosion control first, the dig in the right order, backfill compacted rather than pushed back in, and the site left clean.",
      },
    ],
  },

  cta: {
    heading: "Tell us about your site",
  },
} as const;
