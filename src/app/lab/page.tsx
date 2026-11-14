import Link from "next/link";

import { SitePhoto } from "@/components/media/SitePhoto";
import { Container, Stratum } from "@/components/strata/Stratum";
import { home } from "@/content/home";
import { media } from "@/content/media";
import { services } from "@/content/services";

import { ServiceViewer } from "./ServiceViewer";

// Throwaway comparison page for the homepage "What we do" redesign. Not linked, not committed.
export const metadata = { robots: { index: false } };

const items = services.map((s) => ({
  slug: s.slug,
  title: s.title,
  blurb: s.blurb,
  items: s.items,
  photo: media[s.photo],
}));

export default function Lab() {
  return (
    <main>
      {/* OPTION A — photo bands ----------------------------------------- */}
      <Stratum tone="mid" cut={false} className="pb-24 pt-20" id="a">
        <Container>
          <h2 className="type-display text-[clamp(2rem,5vw,3.5rem)]">{home.services.heading}</h2>
          <p className="type-body measure mt-5 text-chalk/80">{home.services.intro}</p>

          <ol className="mt-14 space-y-14 md:space-y-20">
            {items.map((s, i) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group grid gap-6 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:items-end md:gap-12"
                >
                  <SitePhoto
                    photo={s.photo}
                    sizes="(min-width: 768px) 55vw, 100vw"
                    className="h-56 w-full [clip-path:polygon(0_6%,100%_0,100%_100%,0_100%)] md:h-[22rem]"
                  />
                  <div className="md:pb-2">
                    <span className="type-figure text-sm text-aggregate">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="type-display mt-2 text-3xl underline-offset-8 group-hover:underline md:text-4xl">
                      {s.title}
                    </h3>
                    <p className="type-body mt-3 text-chalk/85">{s.blurb}</p>
                    <ul className="mt-5">
                      {s.items.slice(0, 3).map((it) => (
                        <li key={it} className="type-body border-t border-chalk/15 py-2 text-sm text-chalk/70">
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </Stratum>

      {/* OPTION B — index + photo viewer --------------------------------- */}
      <Stratum tone="mid" rule className="pb-24" id="b">
        <Container>
          <h2 className="type-display text-[clamp(2rem,5vw,3.5rem)]">{home.services.heading}</h2>
          <p className="type-body measure mt-5 text-chalk/80">{home.services.intro}</p>
          <ServiceViewer services={items} />
        </Container>
      </Stratum>
    </main>
  );
}
