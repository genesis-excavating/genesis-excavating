/**
 * Home page copy. Written for public agencies, municipalities, general
 * contractors and developers, not homeowners. Every CTA is "Contact us".
 */

export const home = {
  hero: {
    headline: "Demolition to finish grade.",
    sub: "Genesis Excavation & Demolition delivers demolition, mass excavation, underground utilities and site development with its own crews and equipment, for agencies, general contractors and developers from Everett to Olympia.",
    /** Owner-confirmed. "Licensed, bonded & insured" is also on the machine decal. */
    trust: ["Licensed, bonded & insured", "Public and commercial projects", "Company-owned fleet"],
  },

  intro: {
    heading: "The first trades on site",
    body: [
      "Every public works project and commercial development starts with the same work: take out what is there, move the earth, put the pipe in the ground and hand over a subgrade ready to build on. That is the work Genesis does. We contract with cities, counties, utility districts, general contractors and developers along the I-5 corridor.",
      "We take a site from demolition and clearing through mass excavation, utility installation and finish grade under one contract, which means fewer handoffs between subcontractors and one party accountable for the ground.",
    ],
    secondaryHeading: "Planned before mobilization. Documented through closeout.",
    secondary:
      "Our crews are experienced and our equipment is company-owned, so the schedule does not depend on rental availability or a second-tier subcontractor. Sequencing, haul routes, trench protection and erosion control are settled before the first machine arrives, and progress is reported to the owner and general contractor through closeout.",
  },

  services: {
    heading: "Scope of work",
  },

  process: {
    heading: "How we deliver a project",
  },

  contact: {
    heading: "Bidding a project?",
    body: "Send the plans, specifications or bid package. We review the documents, walk the site and return a written proposal with scope, exclusions and schedule.",
  },
} as const;
