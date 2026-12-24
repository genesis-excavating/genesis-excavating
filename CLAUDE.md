@AGENTS.md

# Genesis Excavation & Demolition — Marketing Site

## What this is
Marketing site for an excavation and demolition contractor based at
8445 1st Ave S, Seattle WA, working the I-5 corridor from Olympia to Everett
(Thurston, Pierce, King, Snohomish counties).
Phone: (253) 232-8481. Domain: genesisexcavating.com.
Audience: public agencies, municipalities, utility districts, general
contractors and developers — public and commercial work, not homeowners.
Primary job: get a project inquiry in. Every call to action reads "Contact us". No backend, no CMS, no auth.

## Stack
- Next.js App Router, TypeScript, deployed on Vercel
- Tailwind v4, CSS-first `@theme` in `src/app/globals.css`. No `tailwind.config.js`.
- `next/font` for typefaces, `next/image` for all images
- Content in `src/content/` as typed TS objects. No hardcoded copy in components.
- Do NOT configure `output: 'export'`.

## Design direction: Strata
The visual language is a cut section through ground. Excavation exposes layers —
the site should feel like that. Earth bands as section dividers, contour lines as
texture, diagonal cut edges on photos, real dig figures as design elements.

### Tokens — define once in @theme, never hardcode a hex
--color-soil-deep:  #221E1A
--color-soil-mid:   #4A3F35
--color-aggregate:  #8C8781
--color-chalk:      #E8E4DC
--color-orange:     #F17D04
--color-iron:       #B4451F

`soil-deep` and `soil-mid` carry most of the site — it runs dark. `chalk` is the
light surface for dense reading sections. `iron` is ONLY the hover and pressed
state on orange elements, never a fill or a text color in its own right.

ORANGE DISCIPLINE — the most important rule here. `orange` is the logo color and
appears in exactly four places: the logo, the primary CTA, the active nav
underline, and the horizontal cut line. Nowhere else. Never a section
background, never a large fill, never behind body text. Under 5% of any screen.
Bright construction orange used freely is the cliché this design exists to avoid.

### Logo
One asset, recoloured per surface. `src/components/media/Logo.tsx` renders
role-tagged paths whose fills come from CSS variables:
`--logo-ink` (wordmark and outlines), `--logo-mass` (rock), `--logo-notch`
(the highlight cut into the rock), `--logo-accent` (excavator arm).

- On `chalk`: ink `soil-deep`, mass `#3A3A3C`, notch `chalk`, accent `orange`.
- On dark surfaces: ink and mass `chalk`, notch `soil-deep`, accent `orange`.
  A full-black logo is invisible on `soil-deep` — always reverse it there.

The excavator mark alone works as favicon, section marker, and the OG card.
The header and footer use `Logo`, which is the mark over the GENESIS wordmark.

The "EXCAVATION & DEMOLITION" strap line is opt-in via `<Logo tagline />` and is
currently used nowhere but the styleguide. At header and footer sizes it sets a
few pixels tall and reads as dirt on the logo rather than as words, so it earns
its place only where the lockup is given real width. The trade is always stated
elsewhere on the page — the SVG's `aria-label`, the footer copyright line, and
the page copy — so nothing is lost by leaving it off.

### Type
ONE variable family carries everything. Archivo on Google Fonts is a single
variable font with `wdth` 62–125 and `wght` 100–900 — "Archivo Expanded" is not a
separate family, it is Archivo at wdth 125. Load it once with `axes: ['wdth']`.

- Display: `.type-display` — wdth 125, wght 800, leading 0.95
- Body: wdth 100, wght 400/500, max 70 characters per line
- Figures (depths, distances, phone): `.type-figure` — wdth 75, wght 600, tabular-nums
- BANNED: Inter, Poppins, Montserrat, Oswald, Bebas Neue

### Layout
- Left-aligned throughout. No centered body copy.
- Full-bleed photography. Photos are the structure, not decoration inside cards.
- Section edges are diagonal cut lines, not straight rules. Shallow — 1.5–3°,
  never 45° — and every cut falls the SAME direction. Consistent angle is what
  makes it read as bedding planes instead of zigzag decoration.
- Border radius: 0 everywhere except form inputs (2px).
- Generous vertical space between sections; dense within them.

### Motion
ONE orchestrated moment on the site: scrolling past the hero drives a horizontal
cut line down the page while strata bands shift. Native CSS scroll-driven
animation, no library.

The mobile quote bar is the one other moving part: it slides up once the reader
has scrolled half a screen and no in-page CTA is on screen, and retreats when one
comes back or they return to the top. That is a state change in a
control, not a reveal — the bar is reporting whether it is currently the only
way to act, and sliding is how it says so without a layout jump. It animates on
a first scroll, never on page load.

The homepage reviews are flat bordered cards in a swipeable strip. When the
cards do not all fit (a phone, or more reviews than fit on a desktop) it also
slides on to the next one every 7 seconds; when they fit, nothing moves. It pauses on hover, on focus, on touch, in a background
tab and from its own pause button, stops for good once the reader swipes, and
never auto-advances under `prefers-reduced-motion`. It is the only thing on
the site that moves without the reader doing something, so keep it to that band.

Everything else: no entrance animation, no fade-and-slide-up on section reveal,
no hover lift on cards. Motion only in response to a click, a tap, or a control
changing state. Respect `prefers-reduced-motion` — both moments do.

## Honesty constraints — these are not style preferences
- NO licence number, UBI, insurance carrier, equipment list, crew size, or
  years in business anywhere on the site. We do not have them. The owner has
  confirmed "experienced crews" and "company-owned fleet" in general terms;
  keep them general, with no counts or dates. The one exception
  is the plain line "Licensed, bonded & insured" in the homepage trust strip,
  which is Stan's own claim from his machine decal. Write copy that
  never depends on a number we cannot verify.
- There are no written-up jobs to show. Never invent a track record. Lean on scope
  of work and service area. The one exception is customer reviews in
  `content/reviews.ts`: real, quoted accurately, credited as on the listing,
  linked to it, undated, and never marked up as Review/AggregateRating schema. Do NOT write copy that advertises the company as new
  or small — that was cut; state what the work is, not how young the outfit is.
- The word "yard" appears nowhere in site copy. The 1st Ave S address is
  published on /contact and in the LocalBusiness schema and that is all — no
  depot, no "we are based here", no distances measured from it. City distances
  use Seattle as a plain map reference instead.
- No "You deal with Stan" section. `company.owner` is kept for the Business
  Profile but is not rendered. Reviews that name Stan are quoted as written.
- Photography is Genesis's own, from Stan's Lightroom album. Alt text and
  captions describe the work, never a place: a photo is a city page's banner,
  not a claim the job was in that city, unless Stan has said where it was.
- Photos showing the phone number (machine decals, vans, branded hoodies) are
  used on /contact only. Third-party signs and phone numbers are blurred.
- `/projects` exists, but `projects` in `content/projects.ts` is an EMPTY array
  and stays empty until Stan gives the place, date and scope for a specific
  job. The page renders job shapes — the kinds of work and what drives the
  price — until then. Never write a project title, location or scope around a
  photo on a guess: that invents a track record, and one follow-up question
  from a GC ends the bid.

## Hard bans — what makes AI-generated pages recognizable
- Safety yellow, hazard stripes, hard-hat or gear icons
- Orange used outside the four permitted places above
- Purple or blue gradients; any gradient used as decoration
- Content chopped into a grid of identical rounded cards with soft grey shadows
- Tracked-out ALL-CAPS eyebrow labels above headings
- Arrows appended to link text
- Meta strings joined with middle dots
- Emoji anywhere
- Placeholder or lorem copy — write real copy from the content files
- Stock-photo clichés: shaking hands, hard hat on a blueprint, smiling in PPE
  against white, a machine floating on a gradient

## SEO
- One page per service at /services/[slug]
- City pages at /service-areas/[city]. Seattle, Tacoma, Everett and Olympia are
  `featured: true` and carry the nav, the footer and the top of the hub. Every
  other city is hub-and-sitemap only — a nav or footer menu listing a dozen city
  names is a keyword block wherever it sits.
- Each city page must be 60–70% unique content. Never a template with the city
  name swapped — that is doorway abuse under Google's spam policy and gets pages
  deindexed. If there is no real local content for a city, do not create the page.
- Regional facts that apply to every city (asbestos survey before demolition)
  live ONCE on the demolition service page and are linked, never restated per city.
- The nav item is one plain link labelled "Service locations" pointing at the
  hub — no dropdown of city names. The hub ranks and explains them instead.
- Adding a city means writing its ground, its neighbourhoods and its own banner
  photo in `content/cities.ts`. If there is nothing specific to say about the
  ground or the access there, that city does not get a page.
- LocalBusiness schema with consistent NAP: Genesis Excavation & Demolition,
  8445 1st Ave S, Seattle WA 98108, (253) 232-8481
- Unique title tag under 60 chars and unique meta description per page

## Phone number — one page only
The number appears on /contact and nowhere else on the site. Not in the header,
not in the footer, not in a CTA, not in a meta description, not on the OG card.
Every call to action on every other page is the orange "Contact us" button
pointing at /contact, including the mobile sticky bar.

The one exception is `LocalBusinessSchema`, which keeps `telephone` — that is
structured data for the Business Profile and the NAP has to stay consistent
there. `PhoneLink` still exists and is still a `tel:` link; it is just only
rendered from /contact.

## Copy voice
Professional heavy civil contractor, in the register of earthworksolutions.com
(the owner's reference): written for agencies and GCs, not homeowners. Never copy
that site's wording; write our own. Plain, direct, competent.
No "solutions," no "leveraging," no "excellence." Short sentences. Real numbers
with real units. Active voice: "We clear the site," not "site clearing is provided."

## Images
- All through `next/image`. `priority` on the hero only.
- AVIF is enabled in `next.config.ts` and WebP sits behind it as the fallback.
  Files in `public/images/` are NEVER served to anyone — next/image re-encodes
  from them per request. So compressing the sources harder does not speed the
  site up, and it does harm output quality, because every artefact baked into a
  source gets re-encoded into every derivative. Leave them as clean as they are
  and tune `quality` instead.
- Explicit `sizes` on full-bleed images. `placeholder="blur"` everywhere.
- Sources in `public/images/`, roughly 400KB each. Keep the bytes as delivered
  where no edit is needed — re-encoding an already-compressed JPEG only adds a
  generation of artefacts.
- Never hotlink an external image URL. Record every source URL in `content/media.ts`.
- Every photo goes through `SitePhoto`, which applies the grading treatment that
  keeps yellow and orange machines, silt fence and cones from breaking the
  orange budget.

## Quality floor — verify before calling a page done
- Responsive from 375px, tested with Playwright at 375 / 768 / 1440
- Visible keyboard focus on every interactive element
- Real alt text on every image
- Lighthouse performance and accessibility both 90+
- Sticky "Contact us" button on mobile, every route except / and /contact. It
  hides while any `data-quote-anchor` (a `CallToAction`) is on screen, so no
  screen ever carries two quote buttons. New CTAs get that attribute for free
  by going through `CallToAction` rather than a bare `Button`.
- Phone number is a `tel:` link everywhere it appears (which is /contact only)
