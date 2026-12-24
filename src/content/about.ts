import type { MediaKey } from "./media";

/**
 * About page copy, written for public agencies, municipalities, general
 * contractors and developers. Owner-confirmed claims only: experienced crews,
 * company-owned fleet, licensed, bonded and insured. No specific counts or
 * dates unless the owner supplies them.
 */

export const about = {
  metaTitle: "About Genesis Excavation & Demolition",
  metaDescription:
    "Genesis Excavation & Demolition is a heavy civil contractor delivering demolition, earthwork, utilities and site development for public and commercial clients in Western Washington.",

  hero: {
    headline: "About us",
    sub: "Genesis Excavation & Demolition is a heavy civil contractor serving public agencies, municipalities, general contractors and developers across Western Washington.",
  },

  photo: "dozerMound" as MediaKey,

  expect: {
    heading: "Experience you can rely on",
    intro:
      "We take on demanding site work that calls for planning, precision and accountability. Our crews bring experience across demolition, earthwork, utilities and site development, and the equipment to deliver it is our own.",
    items: [
      {
        title: "Safety first",
        body: "Every site runs to WISHA and OSHA standards, with trench protection, traffic control and daily safety briefings built into the work rather than added on.",
      },
      {
        title: "Built to specification",
        body: "Grades, compaction and utility installation are delivered to the plans and specifications, ready for testing, inspection and owner acceptance.",
      },
      {
        title: "Accountable delivery",
        body: "Clear schedules, direct communication with project managers and superintendents, and a site handed over clean and ready for the next phase.",
      },
    ],
  },

  how: {
    heading: "Our process",
    steps: [
      {
        step: "Project review",
        body: "We review the plans, specifications, geotechnical reports and bid documents, and walk the site, so our scope and price reflect the actual conditions.",
      },
      {
        step: "Bid and pre-construction",
        body: "You receive a clear written bid with inclusions, exclusions and schedule. After award we handle submittals, permits and coordination with the owner and other trades.",
      },
      {
        step: "Execution",
        body: "Erosion control first, then the work in the right sequence with our own crews and equipment, managed to the project schedule.",
      },
      {
        step: "Closeout",
        body: "Testing, inspection support and documentation through acceptance, with the site left clean and ready for the next phase of construction.",
      },
    ],
  },

  cta: {
    heading: "Have a project coming up?",
  },
} as const;
