"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Logo, LogoMark } from "@/components/media/Logo";
import { Button } from "@/components/ui/Button";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { cities } from "@/content/cities";
import { services } from "@/content/services";

/**
 * Service-area links live in this dropdown grouped by county, never in a
 * footer keyword block — a list of city names crammed into the footer is
 * itself read as spam, and the brief rules it out.
 */
const COUNTIES = [...new Set(cities.map((c) => c.county))];

type MenuId = "services" | "areas";

export function SiteHeader() {
  const pathname = usePathname();

  /**
   * Menu state is stamped with the path it was opened on. Navigating makes the
   * stamp stale, which closes everything during render — no effect needed, and
   * no cascading re-render on every route change.
   */
  const [nav, setNav] = useState<{
    path: string;
    menu: MenuId | null;
    mobile: boolean;
  }>({ path: pathname, menu: null, mobile: false });

  const fresh = nav.path === pathname;
  const open = fresh ? nav.menu : null;
  const mobileOpen = fresh ? nav.mobile : false;

  const setOpen = (menu: MenuId | null) =>
    setNav({ path: pathname, menu, mobile: false });
  const setMobileOpen = (mobile: boolean) =>
    setNav({ path: pathname, menu: null, mobile });

  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const closeAll = () =>
      setNav((n) => ({ ...n, menu: null, mobile: false }));

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeAll();
    }
    function onClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        closeAll();
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  /** The active underline is one of orange's four permitted uses. */
  const linkCls = (href: string) =>
    `relative py-2 type-figure text-sm uppercase tracking-wide after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:content-[''] ${
      isActive(href) ? "after:bg-orange" : "after:bg-transparent hover:after:bg-chalk/30"
    }`;

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 bg-soil-deep text-chalk"
    >
      <div className="mx-auto flex max-w-[1280px] items-center gap-6 px-6 py-4 md:px-12">
        <Link href="/" className="shrink-0" aria-label="Genesis Excavation and Demolition, home">
          <Logo surface="dark" className="hidden h-14 w-auto sm:block md:h-16" />
          <LogoMark surface="dark" className="h-9 w-auto sm:hidden" title="Genesis" />
        </Link>

        {/* Desktop nav ------------------------------------------------- */}
        <nav className="ml-auto hidden items-center gap-7 lg:flex">
          <div className="relative">
            <button
              type="button"
              aria-expanded={open === "services"}
              aria-controls="menu-services"
              onClick={() => setOpen(open === "services" ? null : "services")}
              className={linkCls("/services")}
            >
              Services
            </button>
            {open === "services" && (
              <div
                id="menu-services"
                className="absolute left-0 top-full w-80 border border-chalk/15 bg-soil-deep p-2 shadow-2xl"
              >
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="block px-4 py-3 hover:bg-soil-mid"
                  >
                    <span className="type-figure text-sm">{s.title}</span>
                    <span className="type-body mt-1 block text-xs text-aggregate">
                      {s.blurb}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              aria-expanded={open === "areas"}
              aria-controls="menu-areas"
              onClick={() => setOpen(open === "areas" ? null : "areas")}
              className={linkCls("/service-areas")}
            >
              Service areas
            </button>
            {open === "areas" && (
              <div
                id="menu-areas"
                className="absolute right-0 top-full flex w-[34rem] gap-2 border border-chalk/15 bg-soil-deep p-4 shadow-2xl"
              >
                {COUNTIES.map((county) => (
                  <div key={county} className="flex-1">
                    <p className="type-figure px-2 text-xs text-aggregate">
                      {county}
                    </p>
                    {cities
                      .filter((c) => c.county === county)
                      .map((c) => (
                        <Link
                          key={c.slug}
                          href={`/service-areas/${c.slug}`}
                          className="mt-1 block px-2 py-2 type-figure text-sm hover:bg-soil-mid"
                        >
                          {c.name}
                        </Link>
                      ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link href="/about" className={linkCls("/about")}>
            About
          </Link>
          <Link href="/contact" className={linkCls("/contact")}>
            Contact
          </Link>
        </nav>

        <div className="ml-auto hidden items-center gap-5 lg:ml-0 lg:flex">
          <PhoneLink className="text-lg" />
          <Button href="/contact">Request a bid</Button>
        </div>

        {/* Mobile toggle ----------------------------------------------- */}
        <button
          type="button"
          className="ml-auto lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
          <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
            {mobileOpen ? (
              <path d="M6 6 L22 22 M22 6 L6 22" stroke="currentColor" strokeWidth="2" />
            ) : (
              <path d="M4 9h20M4 15h20M4 21h20" stroke="currentColor" strokeWidth="2" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile panel --------------------------------------------------- */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          className="max-h-[calc(100svh-4.5rem)] overflow-y-auto overscroll-contain border-t border-chalk/15 bg-soil-deep px-6 pb-8 lg:hidden"
        >
          <p className="type-figure mt-6 text-xs text-aggregate">SERVICES</p>
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="block border-b border-chalk/10 py-3 type-figure"
            >
              {s.title}
            </Link>
          ))}

          <p className="type-figure mt-8 text-xs text-aggregate">SERVICE AREAS</p>
          {cities.map((c) => (
            <Link
              key={c.slug}
              href={`/service-areas/${c.slug}`}
              className="block border-b border-chalk/10 py-3 type-figure"
            >
              {c.name}
              <span className="ml-2 text-xs text-aggregate">{c.county}</span>
            </Link>
          ))}

          <div className="mt-8 flex flex-col gap-3">
            <Link href="/about" className="type-figure py-2">
              About
            </Link>
            <Link href="/contact" className="type-figure py-2">
              Contact
            </Link>
            <Button href="/contact" className="mt-2">
              Request a bid
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
