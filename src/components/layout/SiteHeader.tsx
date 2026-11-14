"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Logo } from "@/components/media/Logo";
import { Button } from "@/components/ui/Button";
import { services } from "@/content/services";

/**
 * Service locations are one plain link to the hub rather than a menu of city
 * names. The hub lists every city north to south and says why each one differs,
 * which a nav menu cannot. A list of place names in site chrome is a keyword
 * block wherever it sits.
 */
type MenuId = "services";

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
          {/* The lockup carries the name on every breakpoint. The mark alone
              left the mobile header anonymous, and there was 270px of empty
              header next to it doing nothing. */}
          <Logo surface="dark" className="h-11 w-auto sm:h-12 md:h-14" />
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

          <Link href="/service-areas" className={linkCls("/service-areas")}>
            Service locations
          </Link>

          <Link href="/projects" className={linkCls("/projects")}>
            Projects
          </Link>

          <Link href="/about" className={linkCls("/about")}>
            About
          </Link>
          <Link href="/contact" className={linkCls("/contact")}>
            Contact
          </Link>
        </nav>

        <div className="ml-auto hidden items-center gap-5 lg:ml-0 lg:flex">
          <Button href="/contact">Get free quote</Button>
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
          {/* Three bars that fold into a cross, so the toggle shows its state
              change rather than swapping one icon for another. */}
          <span aria-hidden="true" className="relative block h-7 w-7">
            {[
              mobileOpen ? "top-[13px] rotate-45" : "top-[8px]",
              mobileOpen ? "top-[13px] opacity-0" : "top-[13px]",
              mobileOpen ? "top-[13px] -rotate-45" : "top-[18px]",
            ].map((pos, i) => (
              <span
                key={i}
                className={`absolute left-1 h-0.5 w-5 bg-current transition-[top,transform,opacity] duration-300 ease-out motion-reduce:transition-none ${pos}`}
              />
            ))}
          </span>
        </button>
      </div>

      {/* Mobile panel --------------------------------------------------- */}
      {/* Always mounted so it can animate both ways. The grid-rows 0fr/1fr
          pair transitions to the panel's real height without measuring it;
          `inert` takes the closed panel out of the tab order and the
          accessibility tree. */}
      <div
        inert={!mobileOpen}
        className={`grid lg:hidden transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
          mobileOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
        <nav
          id="mobile-nav"
          className="max-h-[calc(100svh-4.5rem)] overflow-y-auto overscroll-contain border-t border-chalk/15 bg-soil-deep px-6 pb-8"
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

          <div className="mt-8 flex flex-col gap-3">
            <Link href="/service-areas" className="type-figure py-2">
              Service locations
            </Link>
            <Link href="/projects" className="type-figure py-2">
              Projects
            </Link>
            <Link href="/about" className="type-figure py-2">
              About
            </Link>
            <Link href="/contact" className="type-figure py-2">
              Contact
            </Link>
            <Button href="/contact" className="mt-2">
              Get free quote
            </Button>
          </div>
        </nav>
        </div>
      </div>
    </header>
  );
}
