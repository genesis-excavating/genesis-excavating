import type { Metadata } from "next";

import { SitePhoto } from "@/components/media/SitePhoto";
import { Container } from "@/components/strata/Stratum";
import { Stratum } from "@/components/strata/Stratum";
import { BidForm } from "@/components/ui/BidForm";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { addressOneLine, company } from "@/content/company";
import { media } from "@/content/media";

export const metadata: Metadata = {
  title: "Free quote",
  description:
    "Send the details of your site and get a free quote. Genesis Excavation & Demolition, 8445 1st Ave S, Seattle WA 98108.",
  alternates: { canonical: "/contact" },
};

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${company.name}, ${addressOneLine}`,
)}`;

export default function ContactPage() {
  return (
    <main>
      {/* Photograph behind the heading rather than a wall of flat colour.
          Same treatment as the home hero, one step lighter. */}
      <section className="relative isolate flex min-h-[42svh] items-end overflow-hidden bg-soil-deep">
        <div className="absolute inset-0">
          <SitePhoto
            photo={media.machineDetail}
            intensity="hero"
            priority
            sizes="100vw"
            className="h-full w-full"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-soil-deep via-soil-deep/60 to-soil-deep/20"
        />
        <Container className="relative z-10 pb-14 pt-24">
          <h1 className="type-display text-[clamp(2.5rem,7vw,5rem)]">
            Get a free quote
          </h1>
          <p className="type-body measure mt-6 text-lg text-chalk/85">
            Tell us where the site is and what has to happen to it. We will come
            back to you with a number and what it does and does not cover.
          </p>
        </Container>
      </section>

      <Stratum tone="chalk" rule className="pb-24">
        <Container>
          <div className="md:grid md:grid-cols-[1fr_minmax(0,20rem)] md:gap-16">
            <BidForm />

            <div className="mt-14 md:mt-0">
              <h2 className="type-figure text-xs text-soil-mid">ADDRESS</h2>
              <address className="type-body mt-3 not-italic">
                {company.address.street}
                <br />
                {company.address.city}, {company.address.state}{" "}
                {company.address.zip}
              </address>
              <a
                href={mapsHref}
                className="type-body mt-2 inline-block text-sm text-soil-mid hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Maps
              </a>

              <h2 className="type-figure mt-10 text-xs text-soil-mid">PHONE</h2>
              <PhoneLink className="mt-2 block text-base" />

              <h2 className="type-figure mt-10 text-xs text-soil-mid">EMAIL</h2>
              <a
                href={`mailto:${company.email}`}
                className="type-body mt-2 block hover:underline"
              >
                {company.email}
              </a>
            </div>
          </div>
        </Container>
      </Stratum>
    </main>
  );
}
