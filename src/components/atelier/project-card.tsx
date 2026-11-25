import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";
import type { StudioProject } from "@/data/atelier-content";

type ProjectCardProps = {
  project: StudioProject;
  className?: string;
  imageClassName?: string;
};

export function ProjectCard({ project, className, imageClassName }: ProjectCardProps) {
  return (
    <article className={cn("group", className)}>
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        aria-label={`Explore ${project.title}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze focus-visible:ring-offset-4"
      >
        <div className={cn("relative aspect-[4/3] overflow-hidden bg-muted", imageClassName)}>
          <img
            src={project.cover.src}
            alt={project.cover.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/45 via-transparent to-transparent opacity-80" />
          <span className="absolute bottom-5 right-5 grid size-11 place-items-center rounded-full border border-background/70 bg-background/10 text-background backdrop-blur-sm transition-colors group-hover:bg-background group-hover:text-foreground">
            <ArrowUpRight aria-hidden="true" size={19} />
          </span>
        </div>
        <div className="flex items-start justify-between gap-5 border-b border-border py-5">
          <div>
            <p className="text-xs uppercase tracking-[0.1em] text-muted-foreground">{project.category}</p>
            <h3 className="mt-2 font-display text-2xl leading-tight text-foreground md:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">{project.summary}</p>
          </div>
          <span className="sr-only">View project</span>
        </div>
      </Link>
    </article>
  );
}