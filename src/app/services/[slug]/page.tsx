import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SitePhoto } from "@/components/media/SitePhoto";
import { Container, Stratum } from "@/components/strata/Stratum";
import { Button } from "@/components/ui/Button";
import { cities } from "@/content/cities";
import { company } from "@/content/company";
import { media } from "@/content/media";
import { serviceBySlug, services } from "@/content/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(
  props: PageProps<"/services/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const service = serviceBySlug(slug);
  if (!service) return {};
  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const service = serviceBySlug(slug);
  if (!service) notFound();

  // Cities that call this service out as one of their main needs.
  const relevant = cities.filter((c) => c.emphasis.includes(service.slug));

  return (
    <main>
      <Stratum tone="deep" cut={false} className="pb-16 pt-16">
        <Container>
          <p className="type-figure text-xs text-aggregate">
            <Link href="/services" className="hover:underline">
              Services
            </Link>
          </p>
          <h1 className="type-display mt-4 text-[clamp(2.5rem,7vw,5rem)]">
            {service.title}
          </h1>
          <p className="type-body measure mt-6 text-lg text-chalk/85">
            {service.blurb}
          </p>
        </Container>
      </Stratum>

      <div className="relative">
        <SitePhoto
          photo={media[service.photo]}
          sizes="100vw"
          className="h-[38svh] min-h-64 w-full md:h-[52svh]"
        />
      </div>

      <Stratum tone="chalk" rule className="pb-20">
        <Container>
          <div className="md:grid md:grid-cols-[1fr_minmax(0,20rem)] md:gap-16">
            <div>
              {service.body.map((para) => (
                <p key={para} className="type-body measure mt-5 text-soil-mid first:mt-0">
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-12 md:mt-0">
              <h2 className="type-figure text-xs text-soil-mid">
                WHAT THIS COVERS
              </h2>
              <ul className="mt-4">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="type-body border-b border-soil-deep/15 py-3 text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Stratum>

      {relevant.length > 0 && (
        <Stratum tone="mid" rule contour className="pb-20">
          <Container>
            <h2 className="type-display text-[clamp(1.75rem,4vw,2.5rem)]">
              Where this comes up
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relevant.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/service-areas/${city.slug}`}
                    className="block border-t border-chalk/25 pt-4 hover:border-chalk"
                  >
                    <span className="type-display text-xl">{city.name}</span>
                    <span className="type-figure mt-1 block text-xs text-aggregate">
                      {city.county}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Stratum>
      )}

      <Stratum tone="deep" rule className="pb-20">
        <Container>
          <h2 className="type-display text-[clamp(1.75rem,4vw,2.5rem)]">
            Get a price on {service.title.toLowerCase()}
          </h2>
          <p className="type-body measure mt-4 text-chalk/80">
            Tell us the site and what has to happen to it. If it is not work we
            should be doing, we will say so.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Button href={company.phone.href}>
              Call {company.phone.display}
            </Button>
            <Button href="/contact" variant="ghost">
              Request a bid
            </Button>
          </div>
        </Container>
      </Stratum>
    </main>
  );
}
