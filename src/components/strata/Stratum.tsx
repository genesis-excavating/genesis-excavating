import type { ReactNode } from "react";

/**
 * A band of ground. Sections stack like bedding planes: each one overlaps the
 * band above by --cut and clips its own top edge on a shallow diagonal, so the
 * section above shows through the slice.
 *
 * Every cut falls the same direction. That consistency is what makes the page
 * read as a cut section through ground rather than as zigzag decoration.
 */

export type Tone = "deep" | "mid" | "chalk";

const TONE: Record<Tone, string> = {
  deep: "bg-soil-deep text-chalk [--focus-ring:var(--color-chalk)]",
  mid: "bg-soil-mid text-chalk [--focus-ring:var(--color-chalk)]",
  chalk: "bg-chalk text-soil-deep [--focus-ring:var(--color-soil-deep)]",
};

/**
 * The orange rule sitting on the cut. Nudged one pixel down the slope so the
 * clip-path trims the band's edge and not the stroke itself.
 *
 * `w-full` is load-bearing: an <svg> is a replaced element, so inset-x-0 alone
 * leaves width:auto, which resolves from the viewBox ratio (height x 10) and
 * renders a stub a few hundred pixels wide instead of spanning the section.
 */
export function CutRule() {
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 top-px w-full text-orange"
      style={{ height: "var(--cut)" }}
      viewBox="0 0 100 10"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <line
        x1="0"
        y1="10"
        x2="100"
        y2="0"
        stroke="currentColor"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function Stratum({
  tone,
  children,
  id,
  cut = true,
  rule = false,
  contour = false,
  className = "",
  as: Tag = "section",
}: {
  tone: Tone;
  children: ReactNode;
  id?: string;
  /** Diagonal top edge. The first band on a page sets this false. */
  cut?: boolean;
  /** Draw the orange cut line on this boundary. One of orange's four uses. */
  rule?: boolean;
  contour?: boolean;
  className?: string;
  as?: "section" | "div" | "footer";
}) {
  return (
    <Tag
      id={id}
      className={[
        "relative",
        TONE[tone],
        cut ? "stratum-cut" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={
        cut
          ? { paddingTop: "calc(var(--cut) + var(--band-pad, 5rem))" }
          : { paddingTop: "var(--band-pad, 5rem)" }
      }
    >
      {cut && rule ? <CutRule /> : null}
      {/* Texture sits on its own layer so the drift moves the ground, not the
          copy. Extra vertical slack keeps the travel from exposing an edge. */}
      {contour ? (
        <div
          aria-hidden="true"
          className="contour strata-drift pointer-events-none absolute inset-x-0 -top-10 -bottom-10"
        />
      ) : null}
      {/* Positioned so the children paint above that layer. */}
      <div className="relative">{children}</div>
    </Tag>
  );
}

/** Horizontal rhythm. Content deliberately stops short of the full width. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1280px] px-6 md:px-12 ${className}`}>
      {children}
    </div>
  );
}
