import { Button } from "@/components/ui/Button";
import { company } from "@/content/company";

/**
 * The standard call to action, used at the foot of every page so the offer and
 * the wording never drift between them.
 *
 * "Get a free quote" is the button because an offer converts better than a bare
 * phone number. The number stays directly underneath as a tel: link rather than
 * a second button — most of this traffic is on a phone, and calling has to stay
 * one tap.
 */
export function CallToAction({
  label = "Get a free quote",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <Button href="/contact">{label}</Button>
      <p className="type-body mt-4 text-sm opacity-80">
        Or call{" "}
        <a
          href={company.phone.href}
          className="type-figure underline underline-offset-4"
        >
          {company.phone.display}
        </a>
      </p>
    </div>
  );
}
