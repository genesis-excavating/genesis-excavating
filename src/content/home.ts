/**
 * Home page copy. Plain and direct — nothing here implies a track record, a
 * crew size, or equipment we cannot verify.
 */

export const home = {
  hero: {
    headline: "We dig it out, take it down, and haul it away",
    sub: "Excavation, demolition and site prep across Seattle, Tacoma, Everett and Olympia. Run out of a yard on 1st Ave S in Seattle.",
  },

  services: {
    heading: "What we do",
    intro:
      "Five kinds of work. If a job needs something we do not do, we will say so rather than take it on and sort it out later.",
  },

  band: {
    line: "The ground decides more of the price than the drawing does.",
  },

  capability: {
    heading: "What we take on",
    intro:
      "Genesis is a young company. What we can tell you about is the work and the ground, so that is what this page does.",
    conditions: [
      {
        title: "Tight lots with nowhere to stockpile",
        body: "Narrow city sites where the trucks have to be sequenced with the machine, because there is no room to pile spoil and deal with it afterwards.",
      },
      {
        title: "Slopes and bluff-edge ground",
        body: "Lots that fall away at the back, where the approach and the order of the cut matter more than the size of the machine.",
      },
      {
        title: "Soft fill and high water",
        body: "Valley and delta ground where a trench wall will not stand on its own and anything deep needs shoring, and sometimes dewatering.",
      },
      {
        title: "Buildings that stay in use",
        body: "Selective and interior removal sequenced around whoever else is working, priced as the slower job it actually is.",
      },
      {
        title: "Wooded parcels",
        body: "Clearing, grubbing and stump removal before the real work starts, on lots where nothing can get in until it is done.",
      },
    ],
    outcome: {
      heading: "What you get back",
      body: "Ground cut to the grades on the plan, backfill that is compacted rather than just pushed back in, erosion control that was there from the start, and a site clean enough for the next trade to start on.",
    },
  },

  where: {
    heading: "Where we work",
    body: "We work Seattle, Tacoma, Everett and Olympia, and the King, Pierce, Snohomish and Thurston county ground in between. The yard is in Seattle, so most of that is a short enough run that we can walk a site before quoting it.",
  },

  owner: {
    heading: "You deal with Stan",
    body: "Genesis is small on purpose. The person who looks at your site is the person who prices it and the person who answers the phone when something changes on the job.",
    note: "Call the number below and you get him, not a queue.",
  },

  contact: {
    heading: "Get a free quote",
    body: "Tell us what the site is, what has to come out, and when you need it clear. If it is something we should not be doing, we will tell you that too.",
  },
} as const;
