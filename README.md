# Genesis Excavation & Demolition — marketing site

Static marketing site for an excavation and demolition contractor working
Seattle, Tacoma, Everett and Olympia, out of a yard at 8445 1st Ave S, Seattle.

Its one job is to get the phone to ring. No backend, no CMS, no database.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind v4 · deployed on Vercel.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # all 21 routes prerender static
npm run lint
```

---

## Where things live

```
src/content/     All copy. Nothing is hardcoded in components.
  company.ts       NAP — name, address, phone. Single source of truth.
  services.ts      The five services.
  cities.ts        The four city pages, incl. neighbourhood detail.
  home.ts          Home page copy.
  media.ts         Photo registry with provenance.
src/components/
  strata/          Stratum, the banded section primitive.
  media/           Logo, SitePhoto, CorridorDiagram.
  layout/          Header, footer, sticky mobile call bar.
  ui/              Button, PhoneLink, BidForm.
src/app/         Routes.
```

Design rules — palette, orange discipline, type, the cut-edge geometry — are in
`CLAUDE.md`. Read that before changing anything visual.

`/styleguide` is an internal reference page showing the palette, type scale and
logo treatments. It is disallowed in `robots.ts` and absent from the sitemap.
Delete it whenever you like.

---

## Two things to set up before launch

**1. Verify the sending domain in Resend.** The bid form on `/contact` posts to
`/api/bid`, which sends through Resend. Locally the key is already in
`.env.local`; for production set both of these in the Vercel project:

| Variable | Notes |
| --- | --- |
| `RESEND_API_KEY` | Server-side secret. Never rename it `NEXT_PUBLIC_*` — that would inline it into the browser bundle and let anyone send mail from the account. |
| `BID_FROM_EMAIL` | The verified sender. |

`genesisexcavating.com` is verified at https://resend.com/domains, so
`BID_FROM_EMAIL` is an address on that domain. It needs no mailbox behind it.

Do not point it back at `onboarding@resend.dev`: with that sender Resend
delivers only to the address the Resend account is registered under and
returns `403 validation_error` for every other recipient, which looks exactly
like a broken form.

Replies go straight to whoever filled the form in: the route sets `reply_to` to
their address.

**2. Claim the Google Business Profile** at 8445 1st Ave S. For a new
contractor this will do more in the first six months than anything on this
site. The NAP in `src/content/company.ts` must match the profile exactly.

---

## The photographs are placeholders

Every image in `public/images/` is a CC0, Public Domain Mark or public-domain
stock photo standing in until Stan supplies his own. Sources are recorded in
`src/content/media.ts`. All are free for commercial use with no attribution
required, which is why the licence filter was set that way.

**None of them are Genesis's machines, crews or jobsites, and nothing on the
site presents them as such.** That is also why there is no `/projects` page and
no "selected work" section — stock cannot stand in for a portfolio without
making a false claim.

To swap one in: drop the real photo into `public/images/` under the same
filename, update `alt` to describe the actual site, and delete that entry's
`credit`. No component changes needed. Each entry has a `wanted` field
describing the shot it should become.

Shots worth getting, in priority order:

1. **Hero** — a wide shot of a machine mid-swing, dust or mud in the air.
2. The fleet, shot low and close so the machine fills the frame.
3. A finished pad or a completed dig, from the spoil pile.
4. An open trench with pipe bedded, before backfill.
5. A headshot of Stan, outdoors in shade. A phone camera is fine.
6. Before/after pairs from the same angle, once there are jobs to show.

An hour on one jobsite with a phone solves most of this, and it is the single
biggest quality difference available to the site.

---

## Still needed from Stan

- The photographs above.
- The Web3Forms key, or where bid requests should be emailed.
- **Confirm the five services are all work he actually performs.** Cut any he
  does not — a GC calling about work he can't do wastes both their time.
- Sign-off on the four city pages. The neighbourhood notes are written from
  general local knowledge and should read as true to someone who works there.
- Operating hours, if he wants them published. `company.hours` is `null` and
  nothing renders; guessing them would set an expectation he never agreed to.
- `stan@genesisexcavating.com` set up, with the old
  `stan@genesisexcavationwa.com` forwarding to it so nothing bounces.
- If he owns `genesisexcavationwa.com`, point it at this site as a 301.

### Deliberately not on the site

No licence number, UBI, bond, insurance carrier, equipment list, crew size,
years in business, or completed jobs. None of it was confirmed, and inventing
any of it is the fastest way to be caught out by one follow-up question. The
copy is written so nothing depends on a number we cannot stand behind. Add them
to `company.ts` and the relevant sections once Stan supplies them.

There is also no permitting or regulatory detail — notice periods, thresholds
and agency names go stale, and a wrong one becomes Stan's problem. The site says
we handle the notifications, without quoting the rules.

---

## Deploying

Push to `main`; Vercel builds it. Add the domain `genesisexcavating.com` in the
Vercel project, set `RESEND_API_KEY` and `BID_FROM_EMAIL`, then submit
`https://genesisexcavating.com/sitemap.xml` in Google Search Console.

Do not add `output: 'export'` — it disables `next/image`, and this is a
photo-driven site.

### Measured at build

Lighthouse on the home page: **100** performance / accessibility / best
practices / SEO on desktop, **95** performance on mobile. Zero axe-core WCAG
2.1 AA violations across all seven routes at 375px and 1440px.
