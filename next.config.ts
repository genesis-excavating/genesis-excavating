import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keeps the dev badge out of Playwright screenshots used for design review.
  devIndicators: false,
  images: {
    // Next 16 only serves qualities listed here. 62 is for the hero: it sits
    // under a 38% soil-deep multiply and a desaturation filter, so compression
    // artefacts are invisible and it buys back most of the mobile LCP.
    qualities: [62, 75],
  },
};

export default nextConfig;
