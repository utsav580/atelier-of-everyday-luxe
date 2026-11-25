import { ArrowRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/atelier/project-card";
import { SectionHeading } from "@/components/atelier/section-heading";
import { projects } from "@/data/atelier-content";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
  head: () => ({
    meta: [
      { title: "Selected Projects — ATELIER SPACES" },
      {
        name: "description",
        content: "Explore six illustrative residential and commercial interior project concepts from ATELIER SPACES.",
      },
      { property: "og:title", content: "Selected Projects — ATELIER SPACES" },
      { property: "og:description", content: "Six fictional interior design concepts in Chandigarh, India." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function ProjectsPage() {
  return (
    <>
      <section className="bg-secondary py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">The portfolio · Chandigarh, India</p>
          <h1 className="mt-5 max-w-5xl font-display text-5xl leading-[0.95] text-foreground sm:text-6xl md:text-8xl">SELECTED WORKS</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
            A collection of fictional interior concepts exploring light, material and the everyday experience of home and work.
          </p>
        </div>
      </section>
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <SectionHeading eyebrow="Portfolio concepts" title="ROOM TO LIVE, WORK AND GATHER." />
          <div className="mt-12 grid gap-x-7 gap-y-14 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
          <p className="mt-12 text-xs leading-5 text-muted-foreground">
            All projects, clients and photographs are illustrative portfolio content.
          </p>
          <Button asChild variant="link" className="mt-6 h-auto rounded-none px-0 text-foreground">
            <Link to="/contact">
              Start a conversation <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}