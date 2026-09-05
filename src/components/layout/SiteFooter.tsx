import Link from "next/link";

import { Logo } from "@/components/media/Logo";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { company } from "@/content/company";
import { cities } from "@/content/cities";
import { services } from "@/content/services";
import { Container, Stratum } from "@/components/strata/Stratum";

export function SiteFooter() {
  return (
    <Stratum tone="deep" as="footer" cut rule className="pb-28 lg:pb-16">
      <Container>
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            {/* Full lockup with the trade stated, per the brief. */}
            <Logo surface="dark" className="h-14 w-auto" />
            <address className="type-body mt-6 not-italic text-aggregate">
              {company.address.street}
              <br />
              {company.address.city}, {company.address.state} {company.address.zip}
            </address>
            <div className="mt-4 flex flex-col gap-1">
              <PhoneLink className="text-xl" />
              <a
                href={`mailto:${company.email}`}
                className="type-body text-sm text-aggregate hover:underline"
              >
                {company.email}
              </a>
            </div>
          </div>

          <div>
            <h2 className="type-figure text-xs text-aggregate">SERVICES</h2>
            <ul className="mt-4 space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="type-body text-sm hover:underline">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="type-figure text-xs text-aggregate">SERVICE AREAS</h2>
            <ul className="mt-4 space-y-2">
              {cities.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/service-areas/${c.slug}`}
                    className="type-body text-sm hover:underline"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="type-body mt-4 text-sm text-aggregate">
              {company.serviceArea.description}
            </p>
          </div>
        </div>

        <p className="type-body mt-16 text-xs text-aggregate">
          &copy; {new Date().getFullYear()} {company.name}
        </p>
      </Container>
    </Stratum>
  );
}
