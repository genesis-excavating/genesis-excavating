"use client";

import { useEffect, useRef, useState } from "react";

import type { Review } from "@/content/reviews";

const INTERVAL_MS = 7000;

/**
 * A sideways strip of reviews: swipe it on a phone, scroll it with a trackpad,
 * or use the dots. It also slides itself on to the next review every seven
 * seconds.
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
    const onScroll = () => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      setIndex(Math.max(0, Math.min(reviews.length - 1, i)));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [reviews.length]);

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: i * track.clientWidth, behavior: reduced ? "auto" : "smooth" });
  };

  const rotating =
    reviews.length > 1 && !reduced && !paused && !hovered && !focused && !touching;

  useEffect(() => {
    if (!rotating) return;
    const id = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      const track = trackRef.current;
      if (!track) return;
      const current = Math.round(track.scrollLeft / track.clientWidth);
      const next = (current + 1) % reviews.length;
      track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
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
      className="mt-12 border-t border-chalk/15 pt-8"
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
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((r, i) => (
          <figure
            key={r.author}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${reviews.length}`}
            className="w-full shrink-0 snap-start snap-always pr-6"
          >
            <div className="max-w-3xl">
              <Stars rating={r.rating} />
              <blockquote className="mt-5">
                {r.body.map((p) => (
                  <p
                    key={p}
                    className="type-body text-xl leading-relaxed text-chalk/90 md:text-2xl"
                  >
                    &ldquo;{p}&rdquo;
                  </p>
                ))}
              </blockquote>
              <figcaption className="type-figure mt-6 text-sm text-aggregate">
                {r.author}, on{" "}
                <a
                  href={sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-chalk"
                >
                  {r.source}
                </a>
              </figcaption>
            </div>
          </figure>
        ))}
      </div>

      {reviews.length > 1 && (
        <div className="-ml-3 mt-8 flex items-center gap-1">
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
