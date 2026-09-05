import type { Metadata } from "next";

import { SitePhoto } from "@/components/media/SitePhoto";
import { Container, Stratum } from "@/components/strata/Stratum";
import { Button } from "@/components/ui/Button";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { company } from "@/content/company";
import { media } from "@/content/media";

export const metadata: Metadata = {
  title: "About",
  description:
    "Genesis Excavation & Demolition is a small excavation and demolition outfit working Seattle, Tacoma, Everett and Olympia, from a yard on 1st Ave S in Seattle.",
  alternates: { canonical: "/about" },
};

/**
 * No founding date, no crew size, no equipment list, no job history — none of
 * that is confirmed, and inventing it is the fastest way to get caught out by a
 * GC who asks one follow-up question. This page sells the approach instead.
 */
const HOW = [
  {
    step: "You call",
    body: "Tell us where the site is and what has to happen to it. If it is not work we should be taking on, we will say so on the phone rather than after you have waited a week for a number.",
  },
  {
    step: "We walk it",
    body: "Ground around Puget Sound changes over short distances, and access decides more about the price than square footage does. Looking at a site is quicker than pricing it twice.",
  },
  {
    step: "You get a number",
    body: "Written down, with what is included and what is not. The things that most often turn into change orders — stumps, buried debris, unexpected depth — get flagged then, not later.",
  },
  {
    step: "We do the work",
    body: "Erosion control first, the dig in the right order, backfill compacted rather than pushed back in, and the site left clean enough for whoever is on next.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <Stratum tone="deep" cut={false} className="pb-16 pt-16">
        <Container>
          <h1 className="type-display text-[clamp(2.5rem,7vw,5rem)]">
            A small outfit out of south Seattle
          </h1>
          <p className="type-body measure mt-6 text-lg text-chalk/85">
            Genesis Excavation &amp; Demolition works out of a yard on 1st Ave S
            in Seattle, across Tacoma, Everett and Olympia. We dig, we take
            things down, and we haul them away.
          </p>
        </Container>
      </Stratum>

      <div className="relative">
        <SitePhoto
          photo={media.excavation}
          sizes="100vw"
          className="h-[36svh] min-h-56 w-full md:h-[48svh]"
        />
      </div>

      <Stratum tone="chalk" rule className="pb-20">
        <Container>
          <div className="md:grid md:grid-cols-[minmax(0,22rem)_1fr] md:gap-16">
            <h2 className="type-display text-[clamp(1.75rem,4vw,2.5rem)]">
              How a job runs
            </h2>
            <ol className="mt-8 md:mt-2">
              {HOW.map((item, i) => (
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

      <Stratum tone="mid" rule contour className="pb-20">
        <Container>
          <div className="md:max-w-3xl">
            <h2 className="type-display text-[clamp(1.75rem,4vw,2.5rem)]">
              You deal with Stan
            </h2>
            <p className="type-body measure mt-5 text-lg text-chalk/85">
              Genesis is small on purpose. The person who looks at your site is
              the person who prices it and the person who picks up when
              something changes on the job. There is no account manager in
              between.
            </p>
            <p className="type-body measure mt-4 text-chalk/80">
              That is the trade-off of hiring a small outfit, and we would rather
              be straight about it: you get someone who knows your job, and you
              get one phone number.
            </p>
            <PhoneLink className="mt-8 block text-[clamp(2rem,6vw,3.5rem)]" />
          </div>
        </Container>
      </Stratum>

      <Stratum tone="deep" rule className="pb-20">
        <Container>
          <h2 className="type-display text-[clamp(1.75rem,4vw,2.5rem)]">
            Tell us about the site
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-4">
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
