import type { Metadata } from "next";

import { SitePhoto } from "@/components/media/SitePhoto";
import { Container, Stratum } from "@/components/strata/Stratum";
import { CallToAction } from "@/components/ui/CallToAction";
import { about } from "@/content/about";
import { media } from "@/content/media";

export const metadata: Metadata = {
  title: { absolute: about.metaTitle },
  description: about.metaDescription,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main>
      <Stratum tone="deep" cut={false} className="pb-16 pt-16">
        <Container>
          <h1 className="type-display text-[clamp(2.5rem,7vw,5rem)]">
            {about.hero.headline}
          </h1>
          <p className="type-body measure mt-6 text-lg text-chalk/85">{about.hero.sub}</p>
        </Container>
      </Stratum>

      <div className="relative">
        <SitePhoto
          photo={media[about.photo]}
          sizes="100vw"
          className="h-[40svh] min-h-64 w-full md:h-[56svh]"
        />
      </div>

      {/* What it is like to hire us. Three plain statements, not cards. */}
      <Stratum tone="deep" rule className="pb-20">
        <Container>
          <h2 className="type-display text-[clamp(1.75rem,4vw,2.5rem)]">
            {about.expect.heading}
          </h2>
          <p className="type-body measure mt-5 text-chalk/80">{about.expect.intro}</p>
          <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
            {about.expect.items.map((item) => (
              <li key={item.title} className="border-t border-chalk/15 pt-6">
                <h3 className="type-display text-xl">{item.title}</h3>
                <p className="type-body mt-3 text-chalk/80">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Stratum>

      <Stratum tone="chalk" rule className="pb-20">
        <Container>
          <div className="md:grid md:grid-cols-[minmax(0,22rem)_1fr] md:gap-16">
            <h2 className="type-display text-[clamp(1.75rem,4vw,2.5rem)]">
              {about.how.heading}
            </h2>
            <ol className="mt-8 md:mt-2">
              {about.how.steps.map((item, i) => (
                <li
                  key={item.step}
                  className="grid gap-2 border-t border-soil-deep/15 py-6 first:border-t-0 first:pt-0 md:grid-cols-[minmax(0,14rem)_1fr] md:gap-10"
                >
                  <h3 className="type-display text-xl">
                    <span className="type-figure mr-3 text-sm text-soil-mid">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.step}
                  </h3>
                  <p className="type-body measure text-soil-mid">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Stratum>

      <Stratum tone="deep" rule className="pb-20">
        <Container>
          <h2 className="type-display text-[clamp(1.75rem,4vw,2.5rem)]">{about.cta.heading}</h2>
          <CallToAction className="mt-8" />
        </Container>
      </Stratum>
    </main>
  );
}
