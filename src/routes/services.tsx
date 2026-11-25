import { ArrowRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/atelier/section-heading";
import { studioServices } from "@/data/atelier-content";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => ({
    meta: [
      { title: "Interior Design Services — ATELIER SPACES" },
      {
        name: "description",
        content: "Residential, villa, kitchen, living-space, commercial and renovation design concepts from ATELIER SPACES.",
      },
      { property: "og:title", content: "Interior Design Services — ATELIER SPACES" },
      { property: "og:description", content: "Considered interior design services for home and work in Chandigarh." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function ServicesPage() {
  return (
    <>
      <section className="bg-secondary py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">Interior design · Chandigarh</p>
          <h1 className="mt-5 max-w-5xl font-display text-5xl leading-[0.95] text-foreground sm:text-6xl md:text-8xl">WHAT WE CREATE</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
            Thoughtful design for the spaces where life happens: considered, functional and made to feel personal.
          </p>
        </div>
      </section>
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <SectionHeading eyebrow="Our services" title="A CLEARER WAY TO SHAPE YOUR SPACE." />
          <div className="mt-12 border-t border-border">
            {studioServices.map((service, index) => (
              <article key={service.title} className="grid gap-5 border-b border-border py-7 md:grid-cols-[78px_0.8fr_1.2fr] md:items-center md:gap-10 md:py-9">
                <span className="text-xs uppercase tracking-[0.1em] text-muted-foreground">0{index + 1}</span>
                <h2 className="font-display text-2xl leading-tight text-foreground md:text-3xl">{service.title}</h2>
                <p className="max-w-xl text-sm leading-7 text-muted-foreground md:text-base">{service.description}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-xs leading-5 text-muted-foreground">
            Service descriptions are illustrative and do not represent a currently operating business.
          </p>
          <Button asChild variant="link" className="mt-6 h-auto rounded-none px-0 text-foreground">
            <Link to="/contact">
              Discuss your space <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}