/**
 * Single source of truth for NAP (name, address, phone). Google weighs
 * consistency of these strings across the site and the Business Profile, so
 * every appearance is rendered from here rather than retyped.
 */

export const company = {
  name: "Genesis Excavation & Demolition",
  shortName: "Genesis",
  domain: "genesisexcavating.com",
  url: "https://genesisexcavating.com",

  phone: {
    display: "(253) 232-8481",
    href: "tel:+12532328481",
    e164: "+1-253-232-8481",
  },

  email: "stan@genesisexcavating.com",

  address: {
    street: "8445 1st Ave S",
    city: "Seattle",
    state: "WA",
    zip: "98108",
    country: "US",
    /** Approximate, for the LocalBusiness geo block. */
    lat: 47.5271,
    lng: -122.3341,
  },

  /**
   * Not rendered anywhere on the site — the "You deal with Stan" sections were
   * cut. Kept because the Business Profile listing needs a named owner and this
   * stays the one place that name is written down.
   */
  owner: {
    firstName: "Stan",
    role: "Owner",
  },

  /** Public profiles. Linked from the footer and listed as sameAs in the schema. */
  profiles: {
    instagram: "https://www.instagram.com/genesis_exc._dem/",
    facebook: "https://www.facebook.com/genesisexcdem/",
    yelp: "https://www.yelp.com/biz/genesis-excavation-and-demolition-tacoma",
  },

  serviceArea: {
    corridor: "Seattle, Tacoma, Everett and Olympia",
    description: "Either side of I-5, from Marysville down to Olympia.",
    counties: ["King", "Pierce", "Snohomish", "Thurston"],
  },

  /**
   * PENDING — Stan has not confirmed operating hours, so none are published.
   * Publishing guessed hours would be worse than publishing none: it sets an
   * expectation he has not agreed to. Fill in and the contact block renders it.
   */
  hours: null as string | null,
} as const;

export const addressOneLine = `${company.address.street}, ${company.address.city} ${company.address.state} ${company.address.zip}`;
