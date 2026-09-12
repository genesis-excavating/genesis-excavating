import { Button } from "@/components/ui/Button";

/**
 * The standard call to action, used at the foot of every page so the offer and
 * the wording never drift between them.
 *
 * One button, no phone number. The number is published on /contact and nowhere
 * else, so every CTA on the site funnels to that page rather than scattering
 * the NAP across twenty templates that then have to be kept in sync.
 *
 * `data-quote-anchor` is how StickyQuoteBar knows to stay out of the way: the
 * bar only slides in once no in-page quote button is on screen, so the two
 * never compete for the same tap.
 */
export function CallToAction({
  label = "Get a free quote",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={className} data-quote-anchor="">
      <Button href="/contact">{label}</Button>
    </div>
  );
}
