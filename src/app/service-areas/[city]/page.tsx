import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SitePhoto } from "@/components/media/SitePhoto";
import { Container, Stratum } from "@/components/strata/Stratum";
import { CallToAction } from "@/components/ui/CallToAction";
import { cities, cityBySlug } from "@/content/cities";
import { media } from "@/content/media";
import { serviceBySlug } from "@/content/services";

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata(
  props: PageProps<"/service-areas/[city]">,
): Promise<Metadata> {
  const { city: slug } = await props.params;
  const city = cityBySlug(slug);
  if (!city) return {};
  return {
    title: { absolute: city.metaTitle },
    description: city.metaDescription,
    alternates: { canonical: `/service-areas/${city.slug}` },
  };
}

export default async function CityPage(
  props: PageProps<"/service-areas/[city]">,
) {
  const { city: slug } = await props.params;
  const city = cityBySlug(slug);
  if (!city) notFound();

  const emphasis = city.emphasis
    .map((s) => serviceBySlug(s))
    .filter((s) => s !== undefined);

  return (
    <main>
      <Stratum tone="deep" cut={false} className="pb-16 pt-16">
        <Container>
          <p className="type-figure text-xs text-aggregate">
            <Link href="/service-areas" className="hover:underline">
              Service locations
            </Link>
          </p>
          <h1 className="type-display mt-4 text-[clamp(2.5rem,7vw,5rem)]">
            Excavation and demolition in {city.name}
          </h1>
          <p className="type-figure mt-4 text-sm text-aggregate">
            {city.county}
            {city.distance ? ` — ${city.distance}` : ""}
          </p>
          <p className="type-body measure mt-6 text-lg text-chalk/85">
            {city.blurb}
          </p>
        </Container>
      </Stratum>

      <div className="relative">
        <SitePhoto
          photo={media[city.photo]}
          sizes="100vw"
          className="h-[34svh] min-h-56 w-full md:h-[46svh]"
        />
      </div>

      {/* The ground. This is the part that genuinely differs city to city. */}
      <Stratum tone="chalk" rule className="pb-20">
        <Container>
          <div className="md:grid md:grid-cols-[minmax(0,22rem)_1fr] md:gap-16">
            <h2 className="type-display text-[clamp(1.75rem,4vw,2.5rem)]">
              The ground in {city.name}
            </h2>
            <div className="mt-6 md:mt-2">
              {city.ground.map((para) => (
                <p
                  key={para}
                  className="type-body measure mt-5 text-soil-mid first:mt-0"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </Stratum>

      {/* Neighbourhood detail — what each area does to a job. */}
      <Stratum tone="mid" rule contour className="pb-20">
        <Container>
          <h2 className="type-display text-[clamp(1.75rem,4vw,2.5rem)]">
            Areas we work in {city.name}
          </h2>
          <p className="type-body measure mt-4 text-chalk/80">
            Access and terrain change a job more than anything else does. These
            are the parts of {city.name} we get called to and what each one
            usually means for the work.
          </p>
          <dl className="mt-10 border-t border-chalk/15">
            {city.areas.map((area) => (
              <div
                key={area.name}
                className="grid gap-2 border-b border-chalk/15 py-6 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-10"
              >
                <dt className="type-display text-xl">{area.name}</dt>
                <dd className="type-body measure text-chalk/80">{area.note}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Stratum>

      <Stratum tone="deep" rule className="pb-20">
        <Container>
          <h2 className="type-display text-[clamp(1.75rem,4vw,2.5rem)]">
            What {city.name} usually needs
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {emphasis.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="block border-t border-chalk/25 pt-4 hover:border-chalk"
                >
                  <span className="type-display text-xl">{service.title}</span>
                  <span className="type-body mt-2 block text-sm text-aggregate">
                    {service.blurb}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-14 border-t border-chalk/15 pt-10">
            <h2 className="type-display text-[clamp(1.75rem,4vw,2.5rem)]">
              Working in {city.name}?
            </h2>
            <p className="type-body measure mt-4 text-chalk/80">
              Tell us what the site is and what has to come out. We would rather
              look at it than price it off a drawing.
            </p>
            <CallToAction className="mt-8" />
          </div>
        </Container>
      </Stratum>
    </main>
  );
}
