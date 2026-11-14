"use client";

import Link from "next/link";
import { useState } from "react";

import { SitePhoto } from "@/components/media/SitePhoto";
import type { Photo } from "@/content/media";

type Item = { slug: string; title: string; blurb: string; items: string[]; photo: Photo };

/** Option B: an index of the five services beside one large photo that follows the active row. */
export function ServiceViewer({ services }: { services: Item[] }) {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <div className="mt-14 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-12">
      <ol className="border-t border-chalk/15">
        {services.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.slug} className="border-b border-chalk/15">
              {/* Mobile: every row carries its own photo strip. */}
              <div className="md:hidden">
                <SitePhoto photo={s.photo} sizes="100vw" className="mt-6 h-44 w-full" />
              </div>
              <Link
                href={`/services/${s.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group grid grid-cols-[3rem_1fr] gap-x-2 py-6 md:py-5 md:pl-4 md:border-l-2 ${
                  on ? "md:border-chalk" : "md:border-transparent"
                }`}
              >
                <span className="type-figure pt-1.5 text-sm text-aggregate">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span
                    className={`type-display block text-2xl md:text-[1.75rem] ${
                      on ? "" : "md:text-chalk/55"
                    } group-hover:underline underline-offset-8`}
                  >
                    {s.title}
                  </span>
                  <span className={`type-body mt-2 block text-chalk/80 ${on ? "" : "md:hidden"}`}>
                    {s.blurb}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      {/* Desktop: one big photo, swapped instantly (no fade) as the active row changes. */}
      <div className="hidden md:block">
        <div className="sticky top-28">
          <SitePhoto photo={current.photo} sizes="(min-width: 768px) 55vw, 100vw" className="h-[30rem] w-full" />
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
