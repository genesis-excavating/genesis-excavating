import Link from "next/link";

import { Logo } from "@/components/media/Logo";
import { company } from "@/content/company";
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
            <div className="mt-4">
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
            <h2 className="type-figure text-xs text-aggregate">MORE</h2>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/service-areas"
                  className="type-body text-sm hover:underline"
                >
                  All service locations
                </Link>
              </li>
              <li>
                <Link href="/projects" className="type-body text-sm hover:underline">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/about" className="type-body text-sm hover:underline">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="type-body text-sm hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {(
                [
                  ["Instagram", company.profiles.instagram],
                  ["Facebook", company.profiles.facebook],
                  ["Yelp", company.profiles.yelp],
                ] as const
              ).map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-body text-sm hover:underline"
                  >
                    {label}
                  </a>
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
