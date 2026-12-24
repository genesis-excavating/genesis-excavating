"use client";

import { usePathname } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";

/**
 * Short fade between pages. Keyed on the path so the outgoing and incoming
 * pages are separate layers: the old one holds still where it was scrolled to
 * while the new one fades in over it. Without the key the browser would treat
 * them as one element and slide it from the old scroll position to the new.
 *
 * Timing lives in globals.css under "Page fade". Browsers without view
 * transitions swap pages instantly, as before.
 */
export function PageFade({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <ViewTransition key={pathname} enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
