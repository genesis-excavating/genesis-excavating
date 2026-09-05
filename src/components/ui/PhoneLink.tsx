import { company } from "@/content/company";

/**
 * The phone number, always as a tel: link. Most of this traffic is someone
 * standing on a site with a problem, so it has to be one tap everywhere.
 */
export function PhoneLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={company.phone.href}
      className={`type-figure whitespace-nowrap hover:underline underline-offset-4 ${className}`}
    >
      {company.phone.display}
    </a>
  );
}
