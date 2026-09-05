import {
  LOCKUP_VIEWBOX,
  MARK_PATHS,
  MARK_VIEWBOX,
  WORD_PATHS,
  type LogoPath,
} from "./logo-paths";

/**
 * The logo is one asset recoloured per surface.
 *
 * A full-black lockup is invisible on `soil-deep`, so a dark surface reverses
 * it: ink and rock go to chalk, the notch cut into the rock goes to the
 * background tone, and the excavator arm keeps the logo orange.
 */
type Surface = "dark" | "light";

const SURFACE: Record<Surface, React.CSSProperties> = {
  dark: {
    "--logo-ink": "var(--color-chalk)",
    "--logo-mass": "var(--color-chalk)",
    "--logo-notch": "var(--color-soil-deep)",
    "--logo-accent": "var(--color-orange)",
  } as React.CSSProperties,
  light: {
    "--logo-ink": "var(--color-soil-deep)",
    "--logo-mass": "var(--color-soil-deep)",
    "--logo-notch": "var(--color-chalk)",
    "--logo-accent": "var(--color-orange)",
  } as React.CSSProperties,
};

const FILL: Record<LogoPath["role"], string> = {
  ink: "var(--logo-ink)",
  mass: "var(--logo-mass)",
  notch: "var(--logo-notch)",
  accent: "var(--logo-accent)",
};

function Paths({ paths }: { paths: readonly LogoPath[] }) {
  return (
    <>
      {paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill={FILL[p.role]}
          fillRule="nonzero"
          transform={p.t ? `translate(${p.t[0]} ${p.t[1]})` : undefined}
        />
      ))}
    </>
  );
}

/** Full lockup: excavator, rock, GENESIS, EXCAVATION & DEMOLITION. */
export function Logo({
  surface = "dark",
  className,
  title = "Genesis Excavation & Demolition",
}: {
  surface?: Surface;
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox={LOCKUP_VIEWBOX}
      className={className}
      style={SURFACE[surface]}
      role="img"
      aria-label={title}
    >
      <Paths paths={MARK_PATHS} />
      <Paths paths={WORD_PATHS} />
    </svg>
  );
}

/** Excavator mark alone — mobile header, section marker, favicon. */
export function LogoMark({
  surface = "dark",
  className,
  title,
}: {
  surface?: Surface;
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      className={className}
      style={SURFACE[surface]}
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <Paths paths={MARK_PATHS} />
    </svg>
  );
}
