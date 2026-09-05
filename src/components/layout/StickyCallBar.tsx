import { company } from "@/content/company";

/**
 * Mobile only, every route. Most of this traffic is someone standing on a site
 * with a problem, and the fastest path from that to a phone call is the whole
 * point of the site.
 *
 * pb-safe keeps it clear of the iOS home indicator; the body gets matching
 * bottom padding so it never covers a form's submit button.
 */
export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
      <a
        href={company.phone.href}
        className="flex items-center justify-center gap-3 bg-orange px-6 py-4 text-soil-deep active:bg-iron active:text-chalk"
        style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="currentColor">
          <path d="M4.4 2.6a1.5 1.5 0 0 1 2.1.2l1.5 1.9a1.5 1.5 0 0 1-.1 2l-.9.9a10.5 10.5 0 0 0 4.4 4.4l.9-.9a1.5 1.5 0 0 1 2-.1l1.9 1.5a1.5 1.5 0 0 1 .2 2.1l-.9 1.1c-.6.7-1.6 1-2.4.7A16.5 16.5 0 0 1 2.8 5.9c-.3-.9 0-1.8.7-2.4z" />
        </svg>
        <span className="type-figure text-base uppercase tracking-wide">
          Call {company.phone.display}
        </span>
      </a>
    </div>
  );
}
