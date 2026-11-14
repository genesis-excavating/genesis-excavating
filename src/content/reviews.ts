/**
 * Customer reviews, quoted from Genesis's public Yelp page.
 *
 * Rules:
 * - Quote accurately. Trimming is fine, marked with an ellipsis, and fixing a
 *   plain typo is fine; changing what someone said is not.
 * - Cut anything that describes work Genesis did not do. Daniel's review goes
 *   on to praise a fence built by someone Stan referred, which would read as
 *   Genesis building fences.
 * - Credit as the reviewer is shown on Yelp, and link to the listing so anyone
 *   can check the review is real.
 * - No dates. Yelp shows relative ones ("5 years ago"), and turning those into
 *   a year would be a guess.
 * - Never add review or AggregateRating structured data for these. Google does
 *   not show self-hosted reviews for a LocalBusiness and treats them as
 *   self-serving.
 */

export type Review = {
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Paragraphs, quoted. */
  body: string[];
  source: "Yelp";
};

export const reviewSource = {
  name: "Yelp",
  url: "https://www.yelp.com/biz/genesis-excavation-and-demolition-tacoma",
} as const;

export const reviews: Review[] = [
  {
    author: "Daniel P.",
    rating: 5,
    body: [
      "I had Stan dig out a massive pool for me and he did it flawlessly and quickly. Stan was able to read through the plans like a champ and dug the correct dimensions. I passed inspection really quick.",
    ],
    source: "Yelp",
  },
  {
    author: "Kristina N.",
    rating: 5,
    body: [
      "Stan and his team are professional, and reliable. He's here to get the job done!!! Definitely would get a job done again in the future. Recommend reaching out if you have any questions — he's always eager, and quick to respond.",
    ],
    source: "Yelp",
  },
];
