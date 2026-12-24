import { Reviews } from "@/components/home/Reviews";
import { ServiceViewer } from "@/components/home/ServiceViewer";
import { SitePhoto } from "@/components/media/SitePhoto";
import { Container, Stratum } from "@/components/strata/Stratum";
import { CallToAction } from "@/components/ui/CallToAction";
import { addressOneLine, company } from "@/content/company";
import { about } from "@/content/about";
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
          {/* Separated by thin rules, not middle dots. */}
          <ul className="mt-8 flex flex-col gap-y-1.5 text-sm text-chalk/85 sm:flex-row sm:flex-wrap">
            {home.hero.trust.map((item) => (
              <li
                key={item}
                className="type-figure sm:border-l sm:border-chalk/30 sm:px-4 sm:first:border-l-0 sm:first:pl-0"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Intro: who Genesis is and who it works for. */}
      <Stratum tone="chalk" rule className="pb-24">
        <Container>
          <div className="md:grid md:grid-cols-2 md:gap-16">
            <div>
              <h2 className="type-display text-[clamp(2rem,5vw,3.5rem)]">
                {home.intro.heading}
              </h2>
              {home.intro.body.map((p) => (
                <p key={p} className="type-body measure mt-5 text-soil-mid">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-12 border-t-2 border-soil-deep pt-6 md:mt-2">
              <h3 className="type-display text-2xl">{home.intro.secondaryHeading}</h3>
              <p className="type-body measure mt-4 text-soil-mid">{home.intro.secondary}</p>
            </div>
          </div>
        </Container>
      </Stratum>

      {/* 2. What we do ------------------------------------------------- */}
      <Stratum tone="deep" rule contour className="pb-24">
        <Container>
          <h2 className="type-display text-[clamp(2rem,5vw,3.5rem)]">
            {home.services.heading}
          </h2>

          <ServiceViewer
            services={services.map((s) => ({
              slug: s.slug,
              title: s.title,
              blurb: s.blurb,
              items: s.items,
              photo: media[s.photo],
            }))}
          />
        </Container>
      </Stratum>

      {/* 3. How we work --------------------------------------------- */}
      {/* The same four steps as /about, from one source, so the two never
          drift apart. Four columns on desktop, a numbered list on a phone. */}
      <Stratum tone="chalk" rule className="pb-24">
        <Container>
          <h2 className="type-display text-[clamp(2rem,5vw,3.5rem)]">
            {home.process.heading}
          </h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {about.how.steps.map((item, i) => (
              <li key={item.step} className="border-t-2 border-soil-deep pt-5">
                <span className="type-figure text-sm text-soil-mid">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="type-display mt-2 text-xl">{item.step}</h3>
                <p className="type-body mt-3 text-sm leading-relaxed text-soil-mid">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Stratum>

      {/* Reviews ---------------------------------------------------- */}
      <Reviews />

      {/* 4. Contact ----------------------------------------------------- */}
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
                <dt className="type-figure text-xs text-soil-mid">ADDRESS</dt>
                <dd className="type-body">{addressOneLine}</dd>
              </div>
            </dl>
          </div>
        </Container>
      </Stratum>
    </main>
  );
}
