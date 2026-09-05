import type { Metadata } from "next";
import Link from "next/link";

import { SitePhoto } from "@/components/media/SitePhoto";
import { Container, Stratum } from "@/components/strata/Stratum";
import { Button } from "@/components/ui/Button";
import { media } from "@/content/media";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Demolition, excavation and earthwork, site preparation, underground utilities, trucking and hauling across Seattle, Tacoma, Everett and Olympia.",
};

export default function ServicesPage() {
  return (
    <main>
      <Stratum tone="deep" cut={false} className="pb-20 pt-16">
        <Container>
          <h1 className="type-display text-[clamp(2.5rem,7vw,5rem)]">
            What we do
          </h1>
          <p className="type-body measure mt-6 text-lg text-chalk/80">
            Five kinds of work, from clearing raw ground through to hauling the
            last of it away.
          </p>
        </Container>
      </Stratum>

      {/* One stratum per service, alternating tone. Not a grid of cards. */}
      {services.map((service, i) => {
        const tone = i % 2 === 0 ? "mid" : "deep";
        return (
          <Stratum
            key={service.slug}
            tone={tone}
            rule
            contour={tone === "mid"}
            className="pb-20"
          >
            <Container>
              <div className="md:grid md:grid-cols-2 md:gap-16">
                <div>
                  <h2 className="type-display text-[clamp(1.75rem,4vw,3rem)]">
                    {service.title}
                  </h2>
                  <p className="type-body measure mt-4 text-lg text-chalk/85">
                    {service.blurb}
                  </p>
                  <ul className="mt-8 space-y-2">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="type-body border-b border-chalk/15 pb-2 text-chalk/80"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button
                    href={`/services/${service.slug}`}
                    variant="ghost"
                    className="mt-8"
                  >
                    More on {service.title.toLowerCase()}
                  </Button>
                </div>

                <Link
                  href={`/services/${service.slug}`}
                  className="mt-10 block md:mt-0"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <SitePhoto
                    photo={media[service.photo]}
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="aspect-[4/3] w-full"
                  />
                </Link>
              </div>
            </Container>
          </Stratum>
        );
      })}
    </main>
  );
}
