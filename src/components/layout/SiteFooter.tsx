import { Logo } from "@/components/media/Logo";
import { SocialIcon, type SocialNetwork } from "@/components/media/SocialIcon";
import { Container, Stratum } from "@/components/strata/Stratum";
import { company } from "@/content/company";

const PROFILES: { network: SocialNetwork; label: string }[] = [
  { network: "instagram", label: "Instagram" },
  { network: "facebook", label: "Facebook" },
  { network: "yelp", label: "Yelp" },
];

/**
 * Deliberately minimal: identity, address, profiles. The header carries every
 * page link and stays pinned while scrolling, and the mobile menu is always
 * mounted, so every page already links to every service without a footer list.
 */
export function SiteFooter() {
  return (
    <Stratum tone="deep" as="footer" cut rule className="pb-28 lg:pb-16">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Logo surface="dark" className="h-14 w-auto" />
            <address className="type-body mt-6 text-sm not-italic text-aggregate">
              {company.address.street}, {company.address.city},{" "}
              {company.address.state} {company.address.zip}
              <br />
              <a href={`mailto:${company.email}`} className="link-underline hover:text-chalk">
                {company.email}
              </a>
            </address>
          </div>
          <ul className="-ml-3 flex gap-1 md:-mr-3 md:ml-0">
            {PROFILES.map(({ network, label }) => (
              <li key={network}>
                <a
                  href={company.profiles[network]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${company.shortName} on ${label}`}
                  className="flex h-11 w-11 items-center justify-center text-aggregate transition-colors hover:text-chalk"
                >
                  <SocialIcon network={network} className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="type-body mt-12 text-xs text-aggregate">
          &copy; {new Date().getFullYear()} {company.name}
        </p>
      </Container>
    </Stratum>
  );
}
