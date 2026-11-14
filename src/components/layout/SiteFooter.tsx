import Link from "next/link";

import { Logo } from "@/components/media/Logo";
import { SocialIcon, type SocialNetwork } from "@/components/media/SocialIcon";
import { Container, Stratum } from "@/components/strata/Stratum";
import { company } from "@/content/company";
import { services } from "@/content/services";

const PAGES = [
  { href: "/service-areas", label: "Service locations" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

const PROFILES: { network: SocialNetwork; label: string }[] = [
  { network: "instagram", label: "Instagram" },
  { network: "facebook", label: "Facebook" },
  { network: "yelp", label: "Yelp" },
];

export function SiteFooter() {
  return (
    <Stratum tone="deep" as="footer" cut rule className="pb-28 lg:pb-16">
      <Container>
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-[1.2fr_1fr_1fr] md:gap-12">
          <div className="col-span-2 md:col-span-1">
            <Logo surface="dark" className="h-14 w-auto" />
            <address className="type-body mt-6 text-sm not-italic text-aggregate">
              {company.address.street}, {company.address.city},{" "}
              {company.address.state} {company.address.zip}
              <br />
              <a href={`mailto:${company.email}`} className="hover:text-chalk hover:underline">
                {company.email}
              </a>
            </address>
            <ul className="-ml-3 mt-4 flex gap-1">
              {PROFILES.map(({ network, label }) => (
                <li key={network}>
                  <a
                    href={company.profiles[network]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${company.shortName} on ${label}`}
                    className="flex h-11 w-11 items-center justify-center text-aggregate hover:text-chalk"
                  >
                    <SocialIcon network={network} className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Services">
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="type-body text-sm hover:underline">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Site">
            <ul className="space-y-2">
              {PAGES.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="type-body text-sm hover:underline">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="type-body mt-14 text-xs text-aggregate">
          &copy; {new Date().getFullYear()} {company.name}
        </p>
      </Container>
    </Stratum>
  );
}
