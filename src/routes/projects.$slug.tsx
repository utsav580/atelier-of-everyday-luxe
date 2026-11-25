import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/atelier/project-card";
import { SectionHeading } from "@/components/atelier/section-heading";
import { projects } from "@/data/atelier-content";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((item) => item.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  component: ProjectDetailPage,
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Project Unavailable — ATELIER SPACES" },
          { name: "description", content: "This project concept could not be found." },
          { property: "og:title", content: "Project Unavailable — ATELIER SPACES" },
          { property: "og:description", content: "This project concept could not be found." },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ],
      };
    }

    return {
      meta: [
        { title: `${loaderData.title} — ATELIER SPACES` },
        { name: "description", content: `${loaderData.summary} A fictional interior design portfolio concept.` },
        { property: "og:title", content: `${loaderData.title} — ATELIER SPACES` },
        { property: "og:description", content: loaderData.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
});

function ProjectDetailPage() {
  const project = Route.useLoaderData();
  const relatedProjects = projects.filter((item) => item.slug !== project.slug).slice(0, 2);

  return (
    <>
      <section className="bg-secondary py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-foreground hover:text-primary">
            <ArrowLeft aria-hidden="true" size={16} /> All projects
          </Link>
          <div className="mt-10 grid gap-7 md:grid-cols-[1fr_0.7fr] md:items-end md:gap-14">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">{project.category} · Portfolio concept</p>
              <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[0.95] text-foreground sm:text-6xl md:text-8xl">{project.title}</h1>
            </div>
            <p className="max-w-xl text-base leading-7 text-muted-foreground">{project.summary}</p>
          </div>
        </div>
      </section>
      <section className="bg-background pb-16 md:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <img
            src={project.cover.src}
            alt={project.cover.alt}
            fetchPriority="high"
            decoding="async"
            className="aspect-[4/3] max-h-[78vh] w-full object-cover md:aspect-[1.9/1]"
          />
          <div className="grid gap-10 py-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16 md:py-16">
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">Concept notes</p>
              <ul className="mt-5 grid gap-3">
                {project.details.map((detail) => (
                  <li key={detail} className="border-b border-border pb-3 text-sm text-foreground">{detail}</li>
                ))}
              </ul>
            </div>
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl text-foreground md:text-4xl">A home, considered from every angle.</h2>
              <p className="mt-5 text-base leading-8 text-muted-foreground">{project.description}</p>
              <p className="mt-5 text-xs leading-5 text-muted-foreground">
                This project and its accompanying imagery are fictional portfolio content.
              </p>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {project.gallery.map((image) => (
              <figure key={image.src}>
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-secondary py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Continue exploring" title="MORE SPACES, MORE STORIES." />
            <Button asChild variant="link" className="h-auto rounded-none px-0 text-foreground">
              <Link to="/projects">
                All projects <ArrowRight aria-hidden="true" size={17} />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {relatedProjects.map((related) => (
              <ProjectCard key={related.slug} project={related} />
            ))}
          </div>
          <Button asChild variant="link" className="mt-8 h-auto rounded-none px-0 text-foreground">
            <Link to="/contact">
              Start your project <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}