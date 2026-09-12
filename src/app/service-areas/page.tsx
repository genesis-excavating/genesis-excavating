import type { Metadata } from "next";
import Link from "next/link";

import { SitePhoto } from "@/components/media/SitePhoto";
import { Container, Stratum } from "@/components/strata/Stratum";
import { citiesNorthToSouth } from "@/content/cities";
import { company } from "@/content/company";
import { media } from "@/content/media";

export const metadata: Metadata = {
  title: "Service locations",
  description:
    "The towns and cities Genesis works, from Marysville down to Olympia — King, Pierce, Snohomish and Thurston counties, either side of I-5.",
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
          <div className="mt-10">
            <p className="type-body measure text-lg text-chalk/85">
              We work the towns and cities either side of I-5, from Marysville
              in the north down to Olympia. Every one of them below has its own
              page, because the ground and the access change enough between them
              to be worth saying out loud.
            </p>
            <p className="type-body measure mt-5 text-chalk/80">
              Distance matters on this kind of work. Getting a machine to a site
              and back is a real cost, and it is the reason we would rather be
              honest about where we are useful than claim the whole state.
            </p>
            <p className="type-body mt-6 text-sm text-aggregate">
              {company.serviceArea.counties.map((c) => `${c} County`).join(", ")}.
            </p>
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
            {citiesNorthToSouth.map((city) => (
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
                    {city.distance && (
                      <p className="type-figure mt-1 text-xs text-soil-mid/80">
                        {city.distance}
                      </p>
                    )}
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
