"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Mobile only. The persistent call to action, and the fallback for the stretch
 * of a page where the in-page one has scrolled away.
 *
 * It comes up only once BOTH hold: the reader has scrolled at least half a
 * screen, and no `data-quote-anchor` (a CallToAction) is on screen. The scroll
 * threshold keeps it off a page that has just opened — nobody needs a sticky
 * button before they have read anything — and the anchor check means no screen
 * ever shows two quote buttons competing for the same tap. Scrolling back to
 * the top puts it away again.
 *
 * Hidden outright on /contact, where a button pointing at the page you are
 * already reading is noise and would sit on the form's submit button, and on
 * the homepage, which carries its own quote buttons in the hero and at the end.
 *
 * The safe-area padding keeps it clear of the iOS home indicator; the footer
 * carries matching bottom padding so the bar never covers the last line.
 */
const HIDDEN_ON = new Set(["/", "/contact"]);

export function StickyQuoteBar() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);
  /**
   * A one-way latch. Transitions stay off until the bar has been placed once,
   * so it animates in response to scrolling and never because a page painted.
   */
  const [armed, setArmed] = useState(false);

  const hidden = HIDDEN_ON.has(pathname);

  useEffect(() => {
    if (hidden) return;

    let armRaf = 0;
    const place = (next: boolean) => {
      setShown(next);
      // Two frames: one for this placement to paint, one before transitions arm.
      armRaf = requestAnimationFrame(() =>
        requestAnimationFrame(() => setArmed(true)),
      );
    };

    // Half a screen of scrolling before the bar is allowed up at all.
    const scrolledEnough = () => window.scrollY > window.innerHeight * 0.5;
    let scrolled = scrolledEnough();

    // One observer across every CTA; the bar is down while any of them shows.
    const anchors = document.querySelectorAll("[data-quote-anchor]");
    const visible = new Set<Element>();
    const update = () => place(scrolled && visible.size === 0);

    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      update();
    });
    anchors.forEach((anchor) => io.observe(anchor));

    // Only re-place when the threshold is actually crossed, not on every frame.
    const onScroll = () => {
      const next = scrolledEnough();
      if (next !== scrolled) {
        scrolled = next;
        update();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // A page with no CTA never fires the observer, so place the bar once here.
    const emptyRaf = anchors.length === 0 ? requestAnimationFrame(update) : 0;

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(armRaf);
      cancelAnimationFrame(emptyRaf);
    };
  }, [pathname, hidden]);

  if (hidden) return null;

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
          className="flex w-full items-center justify-center bg-orange px-6 py-3.5 text-soil-deep transition-[color,background-color,border-color,translate] active:translate-y-px active:bg-iron active:text-chalk"
        >
          <span className="type-figure text-base uppercase tracking-wide">
            Contact us
          </span>
        </Link>
      </div>
    </div>
  );
}
