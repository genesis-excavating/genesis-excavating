import type { Metadata } from "next";
import Link from "next/link";

import { SitePhoto } from "@/components/media/SitePhoto";
import { Container, Stratum } from "@/components/strata/Stratum";
import { citiesNorthToSouth, otherAreas } from "@/content/cities";
import { company } from "@/content/company";
import { media } from "@/content/media";

export const metadata: Metadata = {
  title: "Service locations",
  description:
    "Genesis delivers demolition, excavation, site development and utility work across King, Pierce, Snohomish and Thurston counties, from Marysville to Olympia.",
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
              Genesis delivers public and commercial projects along the I-5
              corridor, from Marysville in the north to Olympia in the south.
              Each city below has its own page on the soil conditions,
              groundwater and site access that shape work there.
            </p>
            <p className="type-body measure mt-5 text-chalk/80">
              Ground conditions change sharply across this corridor, from dense
              glacial till to saturated valley fill. We review the geotechnical
              data and walk the site before we bid, so the method and the price
              fit the ground.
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

          <div className="mt-16 grid gap-6 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-10">
            <h2 className="type-display text-2xl md:text-3xl">
              Also serving
            </h2>
            <div>
              <p className="type-body measure text-soil-mid">
                We take on projects throughout the corridor between the cities
                above, including {[...otherAreas]
                  .sort((a, b) => a.mile - b.mile)
                  .map((a) => a.name)
                  .join(", ")
                  .replace(/, ([^,]*)$/, " and $1")}
                .
              </p>
            </div>
          </div>
        </Container>
      </Stratum>
    </main>
  );
}
