"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Mobile only. The persistent call to action, and the fallback for the stretch
 * of a page where the in-page one has scrolled away.
 *
 * It stays down while any `data-quote-anchor` (a CallToAction) is on screen and
 * slides up once none are, so no screen ever shows two quote buttons competing
 * for the same tap. On a page with no CTA at all it simply sits there.
 *
 * Hidden outright on /contact: a button pointing at the page you are already
 * reading is noise, and it would sit on top of the form's submit button.
 *
 * The safe-area padding keeps it clear of the iOS home indicator; the footer
 * carries matching bottom padding so the bar never covers the last line.
 */
export function StickyQuoteBar() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);
  /**
   * A one-way latch. Transitions stay off until the bar has been placed once,
   * so it animates in response to scrolling and never because a page painted.
   */
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (pathname === "/contact") return;

    let armRaf = 0;
    const place = (next: boolean) => {
      setShown(next);
      // Two frames: one for this placement to paint, one before transitions arm.
      armRaf = requestAnimationFrame(() =>
        requestAnimationFrame(() => setArmed(true)),
      );
    };

    // One observer across every CTA; the bar is down while any of them shows.
    const anchors = document.querySelectorAll("[data-quote-anchor]");
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      place(visible.size === 0);
    });
    anchors.forEach((anchor) => io.observe(anchor));

    // Nothing to defer to on a page with no CTA, so put the bar up directly.
    const emptyRaf =
      anchors.length === 0 ? requestAnimationFrame(() => place(true)) : 0;

    return () => {
      io.disconnect();
      cancelAnimationFrame(armRaf);
      cancelAnimationFrame(emptyRaf);
    };
  }, [pathname]);

  if (pathname === "/contact") return null;

  return (
    <div
      inert={!shown}
      className={`fixed inset-x-0 bottom-0 z-40 lg:hidden ${
        shown ? "translate-y-0" : "translate-y-full"
      } ${
        armed
          ? "transition-transform duration-300 ease-out motion-reduce:transition-none"
          : ""
      }`}
    >
      {/*
        The strip is soil-deep and only the button inside it is orange. A
        full-bleed orange slab here broke the orange budget, and iOS Safari
        tints its floating toolbar from whatever colour touches the bottom edge,
        so the address bar sat in a block of orange.
      */}
      <div
        className="border-t border-chalk/10 bg-soil-deep px-4 pt-3"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <Link
          href="/contact"
          className="flex w-full items-center justify-center bg-orange px-6 py-3.5 text-soil-deep active:bg-iron active:text-chalk"
        >
          <span className="type-figure text-base uppercase tracking-wide">
            Get a free quote
          </span>
        </Link>
      </div>
    </div>
  );
}
