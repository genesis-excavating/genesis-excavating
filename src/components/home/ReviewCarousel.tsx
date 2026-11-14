"use client";

import { useEffect, useRef, useState } from "react";

import type { Review } from "@/content/reviews";

const INTERVAL_MS = 7000;

/**
 * Review cards in a sideways strip: swipe it on a phone, scroll it with a
 * trackpad, or use the dots. When the cards do not all fit, it also slides
 * itself on to the next one every seven seconds; when they do (two cards on a
 * desktop), it is just a row of cards with no controls and no motion.
 *
 * - Native horizontal scroll with snap points, so swiping is the browser's own
 *   gesture and feels right on every device. The active review is read back
 *   from the scroll position, never assumed.
 * - Auto-advance pauses while the pointer is over it, while anything inside has
 *   focus, while a finger is on it, while the tab is hidden, and when the
 *   reader presses pause (the WCAG 2.2.2 control). Once someone swipes, it
 *   stops advancing on its own — they have taken over.
 * - Under prefers-reduced-motion it never auto-advances and dot jumps are
 *   instant rather than smooth.
 * - Stars and dots are chalk. Orange stays in its four permitted places.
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

/** Index of the card whose left edge is closest to the track's. */
function nearest(track: HTMLElement) {
  let best = 0;
  let bestDist = Infinity;
  Array.from(track.children).forEach((el, i) => {
    const d = Math.abs((el as HTMLElement).offsetLeft - track.offsetLeft - track.scrollLeft);
    if (d < bestDist) {
      bestDist = d;
      best = i;
    }
  });
  return best;
}

export function ReviewCarousel({
  reviews,
  sourceUrl,
}: {
  reviews: Review[];
  sourceUrl: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Which slide is showing, from the scroll position. Covers swipes,
  // trackpads, keyboard scrolling and our own scrollTo calls alike.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => setIndex(nearest(track));
    // Controls and auto-advance only exist when the cards do not all fit.
    const measure = () => setOverflows(track.scrollWidth > track.clientWidth + 1);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      track.removeEventListener("scroll", onScroll);
    };
  }, [reviews.length]);

  const goTo = (i: number, smooth = !reduced) => {
    const track = trackRef.current;
    const card = track?.children[i] as HTMLElement | undefined;
    if (!track || !card) return;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: smooth ? "smooth" : "auto" });
  };

  const rotating =
    overflows && !reduced && !paused && !hovered && !focused && !touching;

  useEffect(() => {
    if (!rotating) return;
    const id = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      const track = trackRef.current;
      if (!track) return;
      // At the end of the strip, wrap to the first card.
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      goTo(atEnd ? 0 : nearest(track) + 1, true);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
    // goTo is stable enough here; re-arming on every render would reset the timer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rotating, reviews.length]);

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client reviews"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) setFocused(false);
      }}
      className="mt-12"
    >
      <div
        ref={trackRef}
        onTouchStart={() => setTouching(true)}
        // A swipe is the reader taking over; stop advancing on its own.
        onTouchEnd={() => {
          setTouching(false);
          setPaused(true);
        }}
        aria-live={rotating ? "off" : "polite"}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] md:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((r, i) => (
          <figure
            key={r.author}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${reviews.length}`}
            // Square, bordered, flat: a panel, not a rounded card with a shadow.
            // On a phone the next card peeks in from the edge to say "swipe".
            className="flex w-[86%] shrink-0 snap-start flex-col border border-chalk/15 bg-chalk/[0.03] p-6 sm:w-[70%] md:w-[calc(50%-0.75rem)] md:p-8"
          >
            <Stars rating={r.rating} />
            <blockquote className="mt-5 flex-1">
              {r.body.map((p) => (
                <p key={p} className="type-body text-lg leading-relaxed text-chalk/90">
                  &ldquo;{p}&rdquo;
                </p>
              ))}
            </blockquote>
            <figcaption className="mt-8 border-t border-chalk/10 pt-5">
              <span className="type-display block text-base">{r.author}</span>
              <span className="type-body mt-1 block text-sm text-aggregate">
                Review on{" "}
                <a
                  href={sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-chalk"
                >
                  {r.source}
                </a>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {overflows && (
        <div className="-ml-3 mt-6 flex items-center gap-1">
          {!reduced && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play reviews" : "Pause reviews"}
              className="flex h-11 w-11 items-center justify-center text-aggregate hover:text-chalk"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" />}
              </svg>
            </button>
          )}
          {reviews.map((r, i) => (
            <button
              key={r.author}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show review ${i + 1} of ${reviews.length}`}
              aria-current={i === index}
              className="group flex h-11 w-8 items-center justify-center"
            >
              <span
                className={`block h-0.5 w-6 transition-colors motion-reduce:transition-none ${
                  i === index ? "bg-chalk" : "bg-chalk/25 group-hover:bg-chalk/60"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
