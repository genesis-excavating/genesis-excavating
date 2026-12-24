"use client";

import Link from "next/link";
import { useState } from "react";

import { SitePhoto } from "@/components/media/SitePhoto";
import type { Photo } from "@/content/media";

type Item = { slug: string; title: string; blurb: string; items: string[]; photo: Photo };

/**
 * Homepage "What we do". A numbered index of the services beside one large
 * photo of the active one, so the section is led by real work instead of a
 * wall of copy.
 *
 * Desktop: hovering or focusing a row makes it active and swaps the photo.
 * The new photo fades in over the old one — a control changing state, not a
 * reveal.
 * Phone and tablet: there is no hover, so every row carries its own photo strip and the
 * big viewer is not rendered.
 */
export function ServiceViewer({ services }: { services: Item[] }) {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <div className="mt-14 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12">
      <ol className="border-t border-chalk/15">
        {services.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.slug} className="border-b border-chalk/15">
              {/* Mobile: every row carries its own photo strip. */}
              <div className="lg:hidden">
                <SitePhoto photo={s.photo} sizes="100vw" className="mt-6 h-44 w-full md:h-72" />
              </div>
              <Link
                href={`/services/${s.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group grid grid-cols-[3rem_1fr] gap-x-2 py-6 lg:py-5 lg:pl-4 lg:border-l-2 transition-colors ${
                  on ? "lg:border-chalk" : "lg:border-transparent"
                }`}
              >
                <span className="type-figure pt-1.5 text-sm text-aggregate">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span
                    className={`type-display block text-2xl lg:text-[1.75rem] ${
                      on ? "" : "lg:text-chalk/65"
                    } link-underline underline-offset-8`}
                  >
                    {s.title}
                  </span>
                  <span className={`type-body mt-2 block text-chalk/80 ${on ? "" : "lg:hidden"}`}>
                    {s.blurb}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      {/* Desktop: all five photos are stacked and loaded up front; the active
          one is shown and the rest hidden. Swapping a src on hover would show
          an empty box while the next image loaded. The active photo fades in
          on top; the outgoing one waits underneath until that is done, so
          the pair never dips to the background. */}
      <div className="hidden lg:block">
        <div className="sticky top-28">
          <div className="relative h-[30rem]">
            {services.map((s, i) => (
              <div
                key={s.slug}
                aria-hidden={i !== active}
                className={`absolute inset-0 ${
                  i === active
                    ? "z-10 opacity-100 transition-opacity duration-200"
                    : "opacity-0 transition-opacity delay-200 duration-0"
                }`}
              >
                <SitePhoto photo={s.photo} sizes="55vw" className="h-full w-full" />
              </div>
            ))}
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-x-8">
            {current.items.slice(0, 4).map((it) => (
              <li key={it} className="type-body border-t border-chalk/15 py-3 text-sm text-chalk/80">
                {it}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
