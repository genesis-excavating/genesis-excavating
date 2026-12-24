import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SitePhoto } from "@/components/media/SitePhoto";
import { Container, Stratum } from "@/components/strata/Stratum";
import { CallToAction } from "@/components/ui/CallToAction";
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

      <Stratum tone="deep" rule className="pb-20">
        <Container>
          <h2 className="type-display text-[clamp(1.75rem,4vw,2.5rem)]">
            Let&apos;s talk about your project
          </h2>
          <p className="type-body measure mt-4 text-chalk/80">
            Send us the scope, plans or bid documents and we will get back to you
            to discuss how we would deliver the work.
          </p>
          <CallToAction className="mt-8" />
        </Container>
      </Stratum>
    </main>
  );
}
