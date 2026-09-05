import Link from "next/link";

import { cities } from "@/content/cities";

/**
 * The I-5 corridor, drawn rather than photographed.
 *
 * This is the brief's "real dig figures as design elements" taken literally:
 * it carries the service-area section with no photograph at all, which matters
 * because we have no photographs of Genesis's actual work.
 *
 * Built as a list with a rule down the side rather than as an SVG, so the city
 * names are real links and real text for a screen reader.
 *
 * Ordered north to south, the way the corridor runs.
 */
const ORDER = ["everett", "seattle", "tacoma", "olympia"];

const ordered = ORDER.map((slug) => cities.find((c) => c.slug === slug)!).filter(
  Boolean,
);

export function CorridorDiagram({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <p className="type-figure text-xs text-aggregate">
        I-5 — {ordered[0].name.toUpperCase()} TO{" "}
        {ordered[ordered.length - 1].name.toUpperCase()}
      </p>

      <ol className="relative mt-6 border-l border-current/25 pl-8">
        {ordered.map((city) => {
          const isYard = city.slug === "seattle";
          return (
            <li key={city.slug} className="relative pb-10 last:pb-0">
              {/* Tick on the corridor. The yard gets the filled marker. */}
              <span
                aria-hidden="true"
                className={`absolute -left-[calc(2rem+1px)] top-2 block h-2 w-2 -translate-x-1/2 ${
                  isYard
                    ? "bg-current ring-4 ring-current/25"
                    : "bg-current/50"
                }`}
              />
              <Link
                href={`/service-areas/${city.slug}`}
                className="type-display text-2xl hover:underline underline-offset-8 md:text-3xl"
              >
                {city.name}
              </Link>
              <p className="type-figure mt-1 text-xs text-aggregate">
                {city.county}
                {isYard ? " — our yard" : ""}
              </p>
              <p className="type-body measure mt-2 text-sm opacity-80">
                {city.distance}.
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
