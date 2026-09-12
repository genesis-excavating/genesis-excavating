import type { Metadata } from "next";

import { SitePhoto } from "@/components/media/SitePhoto";
import { Container, Stratum } from "@/components/strata/Stratum";
import { CallToAction } from "@/components/ui/CallToAction";
import { media } from "@/content/media";
import { jobShapes, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "The kinds of excavation and demolition jobs Genesis takes on around Puget Sound, and what actually decides the price on each.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const hasWork = projects.length > 0;

  return (
    <main>
      <Stratum tone="deep" cut={false} className="pb-16 pt-16">
        <Container>
          <h1 className="type-display text-[clamp(2.5rem,7vw,5rem)]">
            {hasWork ? "Work" : "The jobs we take on"}
          </h1>
          <p className="type-body measure mt-6 text-lg text-chalk/85">
            {hasWork
              ? "Jobs we have finished, what each one involved, and what made it awkward."
              : "Genesis has not finished a job we can photograph yet, so there is nothing here pretending to be one. What is here is the work itself — the situations we get called to, and what actually moves the number on each."}
          </p>
        </Container>
      </Stratum>

      <div className="relative">
        <SitePhoto
          photo={media.groundCut}
          sizes="100vw"
          className="h-[30svh] min-h-48 w-full md:h-[40svh]"
        />
      </div>

      {/* Real jobs lead as soon as content/projects.ts has any. */}
      {hasWork && (
        <Stratum tone="chalk" rule className="pb-20">
          <Container>
            <ul>
              {projects.map((project) => (
                <li
                  key={project.slug}
                  className="border-b border-soil-deep/15 py-10 first:pt-0"
                >
                  <div className="md:grid md:grid-cols-[minmax(0,20rem)_1fr] md:gap-12">
                    <div>
                      <h2 className="type-display text-2xl md:text-3xl">
                        {project.title}
                      </h2>
                      <p className="type-figure mt-2 text-xs text-soil-mid">
                        {project.location}
                      </p>
                      <p className="type-figure text-xs text-soil-mid">
                        {project.completed}
                      </p>
                    </div>
                    <div className="mt-5 md:mt-0">
                      <p className="type-body measure text-soil-mid">
                        {project.summary}
                      </p>
                      <ul className="mt-5 border-t border-soil-deep/15">
                        {project.scope.map((line) => (
                          <li
                            key={line}
                            className="type-body border-b border-soil-deep/15 py-2 text-sm text-soil-mid"
                          >
                            {line}
                          </li>
                        ))}
                      </ul>
                      {project.notes && (
                        <p className="type-body measure mt-5 text-soil-mid">
                          {project.notes}
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </Stratum>
      )}

      <Stratum
        tone={hasWork ? "mid" : "chalk"}
        rule
        contour={hasWork}
        className="pb-20"
      >
        <Container>
          <h2 className="type-display text-[clamp(1.75rem,4vw,2.5rem)]">
            {hasWork ? "The kinds of jobs we take on" : "Six shapes of job"}
          </h2>
          <p
            className={`type-body measure mt-4 ${hasWork ? "text-chalk/80" : "text-soil-mid"}`}
          >
            Most of what we do falls into one of these. The list under each is
            what we look at when we price it, so you can tell from here whether
            we understand your site.
          </p>

          <div className="mt-12 border-t border-current/15">
            {jobShapes.map((shape) => (
              <article
                key={shape.title}
                className="grid gap-5 border-b border-current/15 py-9 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-12"
              >
                <h3 className="type-display text-xl md:text-2xl">
                  {shape.title}
                </h3>
                <div>
                  <p
                    className={`type-body measure ${hasWork ? "text-chalk/80" : "text-soil-mid"}`}
                  >
                    {shape.body}
                  </p>
                  <p
                    className={`type-figure mt-5 text-xs ${hasWork ? "text-aggregate" : "text-soil-mid"}`}
                  >
                    WHAT DECIDES THE PRICE
                  </p>
                  <ul className="mt-2">
                    {shape.drivers.map((driver) => (
                      <li
                        key={driver}
                        className={`type-body border-t border-current/15 py-2 text-sm ${hasWork ? "text-chalk/75" : "text-soil-mid"}`}
                      >
                        {driver}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Stratum>

      <Stratum tone="deep" rule className="pb-20">
        <Container>
          {!hasWork && (
            <>
              <h2 className="type-display text-[clamp(1.75rem,4vw,2.5rem)]">
                Photographs go up here as jobs finish
              </h2>
              <p className="type-body measure mt-4 text-chalk/80">
                Every photograph on this site is licensed stock standing in
                until there are pictures of our own. None of it is our work and
                none of it is captioned as though it were. When a job is done
                and the client is happy for us to show it, it goes here with the
                scope and what it involved.
              </p>
            </>
          )}
          <div className={hasWork ? "" : "mt-12 border-t border-chalk/15 pt-10"}>
            <h2 className="type-display text-[clamp(1.75rem,4vw,2.5rem)]">
              Got one of these?
            </h2>
            <p className="type-body measure mt-4 text-chalk/80">
              Tell us what the site is and what has to come out. We would rather
              look at it than price it off a drawing.
            </p>
            <CallToAction className="mt-8" />
          </div>
        </Container>
      </Stratum>
    </main>
  );
}
