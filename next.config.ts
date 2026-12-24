import type { NextConfig } from "next";

import { retiredCitySlugs } from "./src/content/cities";

const nextConfig: NextConfig = {
  // Keeps the dev badge out of Playwright screenshots used for design review.
  devIndicators: false,
  images: {
    // AVIF first, WebP behind it for anything that cannot take AVIF.
    // Measured on mass-excavation, the heaviest photo on the site: 418KB of
    // WebP against 228KB of AVIF at the SAME quality setting, RMSE 1.76 for
    // both against the untouched source. Pure win — the quality numbers below
    // are unchanged, the bytes just halve. Encoding is slower, which costs a
    // few hundred ms on the first request for a size that is not cached yet.
    formats: ["image/avif", "image/webp"],
    // Next 16 only serves qualities listed here. 62 is for the hero: it sits
    // under a 38% soil-deep multiply and a desaturation filter, so compression
    // artefacts are invisible and it buys back most of the mobile LCP.
    qualities: [62, 75],
  },
  // These cities had their own pages until they were folded into the hub's
  // "Also serving" list. Permanent redirects keep any links and rankings.
  async redirects() {
    return retiredCitySlugs.map((slug) => ({
      source: `/service-areas/${slug}`,
      destination: "/service-areas",
      permanent: true,
    }));
  },
};

export default nextConfig;
