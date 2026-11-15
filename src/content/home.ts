/**
 * Home page copy. Plain and direct — nothing here implies a track record, a
 * crew size, or equipment we cannot verify.
 */

export const home = {
  hero: {
    headline: "We dig it out, take it down, and haul it away",
    sub: "Excavation, demolition and site prep across Seattle, Tacoma, Everett and Olympia.",
    /**
     * Trust line under the CTA. "Licensed, bonded & insured" is Stan's own
     * claim, printed on the machine decal; the star line is the Yelp listing
     * in content/reviews.ts; the quote line is what every CTA offers.
     */
    trust: ["Licensed, bonded & insured", "5-star reviews on Yelp", "Free written quotes"],
  },

  services: {
    heading: "What we do",
  },

  process: {
    heading: "How we work",
  },

  reviews: {
    heading: "What clients say",
  },

  contact: {
    heading: "Get a free quote",
    body: "Tell us what the site is, what has to come out, and when you need it clear. If it is something we should not be doing, we will tell you that too.",
  },
} as const;
