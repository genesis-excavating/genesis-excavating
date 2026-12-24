/**
 * Home page copy. Written for public agencies, municipalities, general
 * contractors and developers, not homeowners. Every CTA is "Contact us".
 */

export const home = {
  hero: {
    headline: "Clearing the past. Building the future.",
    sub: "Genesis Excavation & Demolition is a heavy civil contractor delivering demolition, earthwork, utility and site development work for public and commercial clients across Western Washington.",
    /** Owner-confirmed. "Licensed, bonded & insured" is also on the machine decal. */
    trust: ["Licensed, bonded & insured", "Public and commercial projects", "Company-owned fleet"],
  },

  intro: {
    heading: "The groundwork for civil infrastructure",
    body: [
      "Genesis Excavation & Demolition specializes in the demolition, earthwork and underground infrastructure that public works and commercial development are built on. We work for cities, counties, utility districts, general contractors and developers along the I-5 corridor, from Everett to Olympia.",
      "From clearing and demolition through mass excavation, utility installation and final grade, our work forms the base layer of the region's roads, facilities and developments.",
    ],
    secondaryHeading: "Safer sites. Stronger outcomes. Reliable schedules.",
    secondary:
      "Backed by experienced crews and our own fleet of heavy equipment, we deliver complex site work with a focus on safety, accountability and long-term performance. Every project is planned before we mobilize and documented through closeout, so owners and general contractors know where the work stands at every stage.",
  },

  services: {
    heading: "Heavy civil and site services",
  },

  process: {
    heading: "How we deliver a project",
  },

  reviews: {
    heading: "What clients say",
  },

  contact: {
    heading: "Let's talk about your project",
    body: "Send us the plans, the scope or the bid package and we will come back to you with how we would approach the work. We partner with public agencies, general contractors and developers on projects of every size.",
  },
} as const;
