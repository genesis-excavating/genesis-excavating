@AGENTS.md

# Genesis Excavation & Demolition — Marketing Site

## What this is
Marketing site for an excavation and demolition contractor based at
8445 1st Ave S, Seattle WA, working the I-5 corridor from Olympia to Everett
(Thurston, Pierce, King, Snohomish counties).
Phone: (253) 232-8481. Domain: genesisexcavating.com.
Audience: general contractors, developers, and property owners who need a bid.
Primary job: get the phone to ring. No backend, no CMS, no auth.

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

The excavator mark alone works as favicon, mobile header, and section marker.
Keep the full lockup with "Excavation & Demolition" in the header, footer, and OG image.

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
Everything else: no entrance animation, no fade-and-slide-up on section reveal,
no hover lift on cards. Motion only in direct response to a click or tap.
Respect `prefers-reduced-motion`.

## Honesty constraints — these are not style preferences
- NO licence number, UBI, bond, insurance carrier, equipment list, crew size, or
  years in business anywhere on the site. We do not have them. Write copy that
  never depends on a number we cannot verify.
- Genesis is a young company with no completed jobs to show. Never imply a track
  record. Lean on scope of work, service area, and Stan himself.
- Photography is licensed stock standing in until Stan supplies his own. It must
  NEVER be captioned, framed, or implied to be Genesis's own work or equipment.
- No `/projects` page and no "selected work" section until real job photos exist.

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
- City pages at /service-areas/[city] — Seattle, Tacoma, Everett, Olympia only
- Each city page must be 60–70% unique content. Never a template with the city
  name swapped — that is doorway abuse under Google's spam policy and gets pages
  deindexed. If there is no real local content for a city, do not create the page.
- Regional facts that apply to every city (asbestos survey before demolition)
  live ONCE on the demolition service page and are linked, never restated per city.
- Link city pages from a /service-areas nav item, never from a footer keyword block
- LocalBusiness schema with consistent NAP: Genesis Excavation & Demolition,
  8445 1st Ave S, Seattle WA 98108, (253) 232-8481
- Unique title tag under 60 chars and unique meta description per page

## Copy voice
Plain, direct, competent. This trade is unglamorous and the writing should be too.
No "solutions," no "leveraging," no "excellence." Short sentences. Real numbers
with real units. Active voice: "We clear the site," not "site clearing is provided."

## Images
- All through `next/image`. `priority` on the hero only.
- Explicit `sizes` on full-bleed images. `placeholder="blur"` everywhere.
- Sources in `public/images/`, pre-compressed under 400KB each.
- Never hotlink an external image URL. Record every source URL in `content/media.ts`.
- Every photo goes through `SitePhoto`, which applies the grading treatment that
  keeps stock machine colours from breaking the orange budget.

## Quality floor — verify before calling a page done
- Responsive from 375px, tested with Playwright at 375 / 768 / 1440
- Visible keyboard focus on every interactive element
- Real alt text on every image
- Lighthouse performance and accessibility both 90+
- Sticky call button on mobile, every route
- Phone number is a `tel:` link everywhere it appears
