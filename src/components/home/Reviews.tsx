import { Container, Stratum } from "@/components/strata/Stratum";
import { home } from "@/content/home";
import { reviewSource, reviews } from "@/content/reviews";

/**
 * Quoted customer reviews, each linked back to the listing it came from.
 * Stars are chalk, not orange: orange is held to its four permitted uses.
 */
function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={`h-4 w-4 ${i < rating ? "fill-chalk" : "fill-chalk/20"}`}
          aria-hidden="true"
        >
          <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" />
        </svg>
      ))}
    </span>
  );
}

export function Reviews() {
  if (reviews.length === 0) return null;
  return (
    <Stratum tone="deep" rule className="pb-24">
      <Container>
        <h2 className="type-display text-[clamp(2rem,5vw,3.5rem)]">
          {home.reviews.heading}
        </h2>
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
          {reviews.map((r) => (
            <figure key={r.author} className="border-t border-chalk/15 pt-8">
              <Stars rating={r.rating} />
              <blockquote className="mt-5">
                {r.body.map((p) => (
                  <p key={p} className="type-body text-lg text-chalk/90">
                    &ldquo;{p}&rdquo;
                  </p>
                ))}
              </blockquote>
              <figcaption className="type-figure mt-5 text-sm text-aggregate">
                {r.author}, on{" "}
                <a
                  href={reviewSource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-chalk"
                >
                  {r.source}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Stratum>
  );
}
