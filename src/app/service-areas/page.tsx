import type { Metadata } from "next";
import Link from "next/link";

import { CorridorDiagram } from "@/components/media/CorridorDiagram";
import { SitePhoto } from "@/components/media/SitePhoto";
import { Container, Stratum } from "@/components/strata/Stratum";
import { cities } from "@/content/cities";
import { company } from "@/content/company";
import { media } from "@/content/media";

export const metadata: Metadata = {
  title: "Service areas",
  description:
    "Genesis works Seattle, Tacoma, Everett and Olympia — King, Pierce, Snohomish and Thurston counties — from a yard on 1st Ave S in Seattle.",
  alternates: { canonical: "/service-areas" },
};

export default function ServiceAreasPage() {
  return (
    <main>
      <Stratum tone="deep" cut={false} className="pb-20 pt-16">
        <Container>
          <h1 className="type-display text-[clamp(2.5rem,7vw,5rem)]">
            Where we work
          </h1>
          <div className="mt-10 md:grid md:grid-cols-[1fr_minmax(0,26rem)] md:gap-16">
            <div>
              <p className="type-body measure text-lg text-chalk/85">
                We work Seattle, Tacoma, Everett and Olympia, and the ground in
                between them along I-5. The yard is on 1st Ave S in Seattle, which
                puts most of that inside a short drive and the ends of it inside a
                comfortable one.
              </p>
              <p className="type-body measure mt-5 text-chalk/80">
                Distance matters on this kind of work. Getting a machine to a
                site and back is a real cost, and it is the reason we would
                rather be honest about where we are useful than claim the whole
                state.
              </p>
              <p className="type-body mt-6 text-sm text-aggregate">
                {company.serviceArea.counties.map((c) => `${c} County`).join(", ")}.
              </p>
            </div>
            <CorridorDiagram className="mt-12 md:mt-0" />
          </div>
        </Container>
      </Stratum>

      <div className="relative">
        <SitePhoto
          photo={media.clearingForest}
          sizes="100vw"
          className="h-[30svh] min-h-48 w-full md:h-[40svh]"
        />
      </div>

      <Stratum tone="chalk" rule className="pb-20">
        <Container>
          <ul>
            {cities.map((city) => (
              <li key={city.slug} className="border-b border-soil-deep/15">
                <Link
                  href={`/service-areas/${city.slug}`}
                  className="group grid gap-3 py-8 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-10"
                >
                  <div>
                    <h2 className="type-display text-2xl group-hover:underline underline-offset-8 md:text-3xl">
                      {city.name}
                    </h2>
                    <p className="type-figure mt-1 text-xs text-soil-mid">
                      {city.county}
                    </p>
                  </div>
                  <div>
                    <p className="type-body text-soil-mid">{city.blurb}</p>
                    <p className="type-body mt-3 text-sm text-soil-mid/80">
                      {city.areas.map((a) => a.name).join(", ")}.
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Stratum>
    </main>
  );
}
