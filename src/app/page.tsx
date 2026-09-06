import Link from "next/link";

import { CorridorDiagram } from "@/components/media/CorridorDiagram";
import { SitePhoto } from "@/components/media/SitePhoto";
import { Container, CutRule, Stratum } from "@/components/strata/Stratum";
import { Button } from "@/components/ui/Button";
import { CallToAction } from "@/components/ui/CallToAction";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { addressOneLine, company } from "@/content/company";
import { home } from "@/content/home";
import { media } from "@/content/media";
import { services } from "@/content/services";

export default function HomePage() {
  return (
    <main>
      {/* 1. Hero ------------------------------------------------------- */}
      <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-soil-deep">
        <div className="absolute inset-0">
          <SitePhoto
            photo={media.hero}
            intensity="hero"
            priority
            sizes="100vw"
            className="h-full w-full"
          />
        </div>
        {/* Legibility for the headline without washing the whole frame out. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-soil-deep via-soil-deep/55 to-soil-deep/5"
        />
        <Container className="relative z-10 pb-16 pt-32 md:pb-24">
          <h1 className="type-display max-w-[16ch] text-[clamp(2.75rem,8vw,6.5rem)]">
            {home.hero.headline}
          </h1>
          <p className="type-body measure mt-6 text-lg text-chalk/85">
            {home.hero.sub}
          </p>
          <CallToAction className="mt-10" />
        </Container>
      </section>

      {/* 2. What we do ------------------------------------------------- */}
      <Stratum tone="mid" rule contour className="pb-24">
        <Container>
          <h2 className="type-display text-[clamp(2rem,5vw,3.5rem)]">
            {home.services.heading}
          </h2>
          <p className="type-body measure mt-5 text-chalk/80">
            {home.services.intro}
          </p>

          {/* A real list with real sub-items, not a grid of identical cards. */}
          <ul className="mt-14 border-t border-chalk/15">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-chalk/15">
                <Link
                  href={`/services/${s.slug}`}
                  className="group grid gap-4 py-8 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-10"
                >
                  <h3 className="type-display text-2xl group-hover:underline underline-offset-8 md:text-3xl">
                    {s.title}
                  </h3>
                  <div>
                    <p className="type-body text-chalk/80">{s.blurb}</p>
                    <p className="type-body mt-3 text-sm text-aggregate">
                      {s.items.join(" · ").replace(/ · /g, ", ")}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Stratum>

      {/* Full-bleed breather between the two dense reading sections. Carries
          the same diagonal boundary as every other band. */}
      <section className="stratum-cut relative isolate">
        <SitePhoto
          photo={media.massExcavation}
          sizes="100vw"
          className="h-[46svh] min-h-64 w-full md:h-[58svh]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-soil-deep via-soil-deep/45 to-transparent"
        />
        {/* After the photo: both are positioned, so DOM order decides which
            paints on top and the rule has to come last to be visible. */}
        <CutRule />
        <Container className="absolute inset-x-0 bottom-0 pb-10 md:pb-16">
          <p className="type-display max-w-[20ch] text-[clamp(1.5rem,3.6vw,2.75rem)] text-chalk">
            {home.band.line}
          </p>
        </Container>
      </section>

      {/* 3. Capability -------------------------------------------------- */}
      <Stratum tone="chalk" rule className="pb-24">
        <Container>
          <div className="md:grid md:grid-cols-[minmax(0,28rem)_1fr] md:gap-16">
            <div>
              <h2 className="type-display text-[clamp(2rem,5vw,3.5rem)]">
                {home.capability.heading}
              </h2>
              <p className="type-body measure mt-5 text-soil-mid">
                {home.capability.intro}
              </p>
              {/* Fills the open column beside the condition list. */}
              <SitePhoto
                photo={media.groundCut}
                sizes="(max-width: 768px) 100vw, 28rem"
                className="mt-10 hidden aspect-[5/4] w-full md:block"
              />
            </div>

            <dl className="mt-12 md:mt-2">
              {home.capability.conditions.map((c) => (
                <div
                  key={c.title}
                  className="border-t border-soil-deep/15 py-6 first:border-t-0 first:pt-0"
                >
                  <dt className="type-display text-xl">{c.title}</dt>
                  <dd className="type-body measure mt-2 text-soil-mid">
                    {c.body}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-16 border-t-2 border-soil-deep pt-8 md:max-w-3xl">
            <h3 className="type-display text-2xl">
              {home.capability.outcome.heading}
            </h3>
            <p className="type-body mt-3 text-soil-mid">
              {home.capability.outcome.body}
            </p>
          </div>
        </Container>
      </Stratum>

      {/* 4. Where we work ---------------------------------------------- */}
      <Stratum tone="deep" rule className="pb-24">
        <Container>
          <div className="md:grid md:grid-cols-[1fr_minmax(0,26rem)] md:gap-16">
            <div>
              <h2 className="type-display text-[clamp(2rem,5vw,3.5rem)]">
                {home.where.heading}
              </h2>
              <p className="type-body measure mt-5 text-chalk/80">
                {home.where.body}
              </p>
              <p className="type-body mt-6 text-sm text-aggregate">
                {company.serviceArea.counties
                  .map((c) => `${c} County`)
                  .join(", ")}
                .
              </p>
              <Button href="/service-areas" variant="ghost" className="mt-8">
                All service areas
              </Button>
            </div>
            <CorridorDiagram className="mt-14 md:mt-0" />
          </div>
        </Container>
      </Stratum>

      {/* 5. Stan -------------------------------------------------------- */}
      <Stratum tone="mid" rule contour className="pb-24">
        <Container>
          <div className="md:grid md:grid-cols-[1fr_minmax(0,22rem)] md:items-center md:gap-16">
          <div>
            <h2 className="type-display text-[clamp(2rem,5vw,3.5rem)]">
              {home.owner.heading}
            </h2>
            <p className="type-body measure mt-5 text-lg text-chalk/85">
              {home.owner.body}
            </p>
            <p className="type-body measure mt-4 text-chalk/80">
              {home.owner.note}
            </p>
            <PhoneLink className="mt-8 block text-[clamp(2rem,6vw,3.5rem)]" />
          </div>
            <SitePhoto
              photo={media.machineDetail}
              sizes="(max-width: 768px) 100vw, 22rem"
              className="mt-10 aspect-[4/3] w-full md:mt-0"
            />
          </div>
        </Container>
      </Stratum>

      {/* 6. Contact ----------------------------------------------------- */}
      <Stratum tone="chalk" rule className="pb-24">
        <Container>
          <div className="md:grid md:grid-cols-2 md:gap-16">
            <div>
              <h2 className="type-display text-[clamp(2rem,5vw,3.5rem)]">
                {home.contact.heading}
              </h2>
              <p className="type-body measure mt-5 text-soil-mid">
                {home.contact.body}
              </p>
              <CallToAction className="mt-8" />
            </div>

            <dl className="mt-12 space-y-6 md:mt-0">
              <div>
                <dt className="type-figure text-xs text-soil-mid">PHONE</dt>
                <dd>
                  <PhoneLink className="text-3xl" />
                </dd>
              </div>
              <div>
                <dt className="type-figure text-xs text-soil-mid">EMAIL</dt>
                <dd className="type-body">
                  <a
                    href={`mailto:${company.email}`}
                    className="hover:underline"
                  >
                    {company.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="type-figure text-xs text-soil-mid">YARD</dt>
                <dd className="type-body">{addressOneLine}</dd>
              </div>
            </dl>
          </div>
        </Container>
      </Stratum>
    </main>
  );
}
