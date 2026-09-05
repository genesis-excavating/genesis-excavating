import type { Metadata } from "next";

import { Container, Stratum } from "@/components/strata/Stratum";
import { BidForm } from "@/components/ui/BidForm";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { addressOneLine, company } from "@/content/company";

export const metadata: Metadata = {
  title: "Free quote",
  description:
    "Call (253) 232-8481 or send the details of your site. Genesis Excavation & Demolition, 8445 1st Ave S, Seattle WA 98108.",
  alternates: { canonical: "/contact" },
};

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${company.name}, ${addressOneLine}`,
)}`;

export default function ContactPage() {
  return (
    <main>
      <Stratum tone="deep" cut={false} className="pb-16 pt-16">
        <Container>
          <h1 className="type-display text-[clamp(2.5rem,7vw,5rem)]">
            Get a free quote
          </h1>
          <p className="type-body measure mt-6 text-lg text-chalk/85">
            The fastest way to get a number is to call. If it is easier to write
            it down, use the form and we will come back to you.
          </p>
          <PhoneLink className="mt-8 block text-[clamp(2.25rem,7vw,4rem)]" />
        </Container>
      </Stratum>

      <Stratum tone="chalk" rule className="pb-24">
        <Container>
          <div className="md:grid md:grid-cols-[1fr_minmax(0,20rem)] md:gap-16">
            <BidForm />

            <div className="mt-14 md:mt-0">
              <h2 className="type-figure text-xs text-soil-mid">YARD</h2>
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
              <PhoneLink className="mt-2 block text-2xl" />

              <h2 className="type-figure mt-10 text-xs text-soil-mid">EMAIL</h2>
              <a
                href={`mailto:${company.email}`}
                className="type-body mt-2 block hover:underline"
              >
                {company.email}
              </a>

              <h2 className="type-figure mt-10 text-xs text-soil-mid">
                WHERE WE WORK
              </h2>
              <p className="type-body mt-2 text-soil-mid">
                {company.serviceArea.description}
                <br />
                {company.serviceArea.counties
                  .map((c) => `${c} County`)
                  .join(", ")}
                .
              </p>
            </div>
          </div>
        </Container>
      </Stratum>
    </main>
  );
}
