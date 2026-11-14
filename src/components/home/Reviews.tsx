import { Container, Stratum } from "@/components/strata/Stratum";
import { home } from "@/content/home";
import { reviewSource, reviews } from "@/content/reviews";

import { ReviewCarousel } from "./ReviewCarousel";

/** Homepage reviews band. The rotation itself lives in ReviewCarousel. */
export function Reviews() {
  if (reviews.length === 0) return null;
  return (
    <Stratum tone="deep" rule className="pb-24">
      <Container>
        <h2 className="type-display text-[clamp(2rem,5vw,3.5rem)]">{home.reviews.heading}</h2>
        <ReviewCarousel reviews={reviews} sourceUrl={reviewSource.url} />
      </Container>
    </Stratum>
  );
}
