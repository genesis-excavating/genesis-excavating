import type { Metadata } from "next";

import { SitePhoto } from "@/components/media/SitePhoto";
import { Container, Stratum } from "@/components/strata/Stratum";
import { CallToAction } from "@/components/ui/CallToAction";
import { media } from "@/content/media";
import { jobShapes, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "The demolition, excavation, site development and utility work Genesis delivers in Western Washington, and the conditions that drive cost on each.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const hasWork = projects.length > 0;

  return (
    <main>
      <Stratum tone="deep" cut={false} className="pb-16 pt-16">
        <Container>
          <h1 className="type-display text-[clamp(2.5rem,7vw,5rem)]">
            {hasWork ? "Projects" : "Project types"}
          </h1>
          <p className="type-body measure mt-6 text-lg text-chalk/85">
            {hasWork
              ? "Completed work, the scope delivered on each, and the site conditions it was planned around."
              : "The types of project we deliver for agencies, general contractors and developers, and the site conditions that drive scope, schedule and cost on each."}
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
            {hasWork ? "Project types" : "Six common project types"}
          </h2>
          <p
            className={`type-body measure mt-4 ${hasWork ? "text-chalk/80" : "text-soil-mid"}`}
          >
            Most of our work falls into one of these categories. Under each are
            the conditions we assess during bid review, because they set the
            method, the schedule and the price.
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
                    WHAT DRIVES COST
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
                Project write-ups
              </h2>
              <p className="type-body measure mt-4 text-chalk/80">
                The photographs on this site are of our own work. Projects are
                published here with the owner&apos;s approval, with the scope
                delivered and the conditions it was planned around.
              </p>
            </>
          )}
          <div className={hasWork ? "" : "mt-12 border-t border-chalk/15 pt-10"}>
            <h2 className="type-display text-[clamp(1.75rem,4vw,2.5rem)]">
              Have a project out to bid?
            </h2>
            <p className="type-body measure mt-4 text-chalk/80">
              Send the plans, specifications or bid documents and we will
              review them and respond with a proposal.
            </p>
            <CallToAction className="mt-8" />
          </div>
        </Container>
      </Stratum>
    </main>
  );
}
