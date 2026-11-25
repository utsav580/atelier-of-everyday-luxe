import { ArrowRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/atelier/section-heading";
import { designSteps, studioImages, studioPrinciples } from "@/data/atelier-content";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About the Studio — ATELIER SPACES" },
      {
        name: "description",
        content: "The design approach behind ATELIER SPACES, a fictional interior studio portfolio concept in Chandigarh, India.",
      },
      { property: "og:title", content: "About the Studio — ATELIER SPACES" },
      { property: "og:description", content: "Thoughtful planning, refined aesthetics and functional design." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function AboutPage() {
  return (
    <>
      <section className="bg-secondary py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">An approach to living well</p>
          <h1 className="mt-5 max-w-5xl font-display text-5xl leading-[0.95] text-foreground sm:text-6xl md:text-8xl">DESIGNING SPACES. CREATING EXPERIENCES.</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
            Every space has a story. Design begins by listening to the people who will make it their own.
          </p>
        </div>
      </section>
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-16 md:px-10">
          <img
            src={studioImages.story}
            alt="A light-filled contemporary interior opening onto the garden"
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover md:aspect-[0.95/1]"
          />
          <div>
            <SectionHeading
              eyebrow="The studio point of view"
              title="MADE FOR THE WAY YOU LIVE."
              description="Our approach combines thoughtful planning, refined aesthetics and functional design to create interiors that reflect the people who live and work in them."
            />
            <p className="mt-6 max-w-xl text-sm leading-7 text-muted-foreground">
              ATELIER SPACES is a fictional portfolio concept based in Chandigarh, India. Its projects, client stories and contact details are presented for demonstration only.
            </p>
            <Button asChild variant="link" className="mt-5 h-auto rounded-none px-0 text-foreground">
              <Link to="/contact">
                Begin a conversation <ArrowRight aria-hidden="true" size={17} />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="bg-secondary py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <SectionHeading eyebrow="What guides us" title="THE THOUGHT BEHIND EVERY DETAIL." />
          <ul className="mt-12 grid gap-x-12 border-t border-border sm:grid-cols-2">
            {studioPrinciples.map((principle, index) => (
              <li key={principle} className="flex gap-5 border-b border-border py-6 md:py-8">
                <span className="mt-1 text-xs uppercase tracking-[0.1em] text-muted-foreground">0{index + 1}</span>
                <span className="font-display text-2xl text-foreground md:text-3xl">{principle}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <SectionHeading eyebrow="How we work" title="A CONSIDERED PROCESS, STEP BY STEP." />
          <div className="mt-12 grid gap-8 border-t border-border pt-8 sm:grid-cols-2 xl:grid-cols-4">
            {designSteps.map((step) => (
              <article key={step.number}>
                <span className="font-display text-4xl text-bronze">{step.number}</span>
                <h2 className="mt-4 font-display text-2xl text-foreground">{step.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}