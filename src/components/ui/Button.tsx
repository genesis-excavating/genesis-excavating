import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Two variants only.
 *
 * `primary` is the single permitted orange fill on a page — one of orange's
 * four uses site-wide. `iron` is its pressed state, which is the only place
 * that token appears at all. Anything that is not the main action on the
 * screen uses `ghost`.
 */

const BASE =
  "inline-flex items-center justify-center px-6 py-3 type-figure text-sm uppercase tracking-wide transition-[color,background-color,border-color,translate] active:translate-y-px";

const VARIANT = {
  primary:
    "bg-orange text-soil-deep hover:bg-iron hover:text-chalk active:bg-iron active:text-chalk",
  ghost:
    "border border-current/40 hover:border-current hover:bg-current/10",
} as const;

type Variant = keyof typeof VARIANT;

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const cls = `${BASE} ${VARIANT[variant]} ${className}`;
  // tel: and mailto: are not app routes, so they stay plain anchors.
  if (href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
