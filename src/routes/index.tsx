import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/atelier/enquiry-form";
import { MapPlaceholder } from "@/components/atelier/map-placeholder";
import { ProjectCard } from "@/components/atelier/project-card";
import { SectionHeading } from "@/components/atelier/section-heading";
import {
  contactDetails,
  designSteps,
  projects,
  studioImages,
  studioPrinciples,
  studioServices,
  testimonials,
} from "@/data/atelier-content";

const projectLayout = [
  "md:col-span-7 md:col-start-1",
  "md:col-span-5 md:col-start-8 md:mt-36",
  "md:col-span-5 md:col-start-2",
  "md:col-span-7 md:col-start-7 md:mt-28",
  "md:col-span-7 md:col-start-1",
  "md:col-span-5 md:col-start-8 md:mt-32",
];

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "ATELIER SPACES — Thoughtful Interior Design in Chandigarh" },
      {
        name: "description",
        content:
          "Discover the fictional portfolio concept of ATELIER SPACES: considered residential and commercial interiors in Chandigarh, India.",
      },
      { property: "og:title", content: "ATELIER SPACES — Spaces That Inspire Living" },
      {
        property: "og:description",
        content: "A fictional Chandigarh interior design studio portfolio concept.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  return (
    <>
      <section className="relative isolate flex min-h-[calc(92svh-76px)] items-end overflow-hidden bg-foreground text-background md:min-h-[calc(100svh-76px)]">
        <img
          src={studioImages.hero}
          alt="Warm contemporary living room with an ivory sofa, sculptural table and tall arched windows"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-foreground/90 via-foreground/55 to-foreground/5" />
        <div className="mx-auto w-full max-w-[1440px] px-5 pb-24 pt-24 md:px-10 md:pb-28 md:pt-28">
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.15em] text-background/75">
            <span className="h-px w-8 bg-bronze" /> Interior design · Chandigarh, India
          </p>
          <h1 className="mt-7 max-w-5xl font-display text-6xl leading-[0.88] text-background sm:text-7xl md:text-8xl lg:text-9xl">
            SPACES THAT
            <span className="mt-2 block">INSPIRE LIVING.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-background/80 md:text-lg md:leading-8">
            Thoughtfully designed interiors. Timeless spaces. Exceptional experiences.
          </p>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="mt-9 h-12 rounded-none border-background/70 bg-transparent px-6 text-background shadow-none hover:bg-background hover:text-foreground"
          >
            <a href="#selected-works">
              Explore Projects <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </Button>
        </div>
        <a
          href="#selected-works"
          className="absolute bottom-7 right-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.13em] text-background/75 md:right-10"
        >
          Scroll to explore <ArrowDown aria-hidden="true" size={14} />
        </a>
      </section>

      <section id="selected-works" className="scroll-mt-24 bg-background py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <SectionHeading
            eyebrow="A selection of imagined spaces"
            title="SELECTED WORKS"
            description="Residential and commercial concepts shaped by natural light, considered materials and the everyday rituals of living."
            action={
              <Button asChild variant="link" className="h-auto rounded-none px-0 text-foreground">
                <Link to="/projects">
                  View all projects <ArrowRight aria-hidden="true" size={17} />
                </Link>
              </Button>
            }
          />
          <div className="mt-12 grid gap-x-7 gap-y-12 md:grid-cols-12 md:gap-y-16">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                className={projectLayout[index] ?? "md:col-span-6"}
              />
            ))}
          </div>
          <p className="mt-10 text-xs leading-5 text-muted-foreground">
            All projects shown are fictional portfolio concepts; photographs are illustrative.
          </p>
        </div>
      </section>

      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-10">
          <div className="relative md:pr-8">
            <img
              src={studioImages.story}
              alt="Contemporary living room with a timber ceiling and garden-facing glazing"
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover md:aspect-[0.88/1]"
            />
            <span className="absolute bottom-5 left-5 bg-background/95 px-4 py-2 text-[10px] uppercase tracking-[0.12em] text-foreground">
              Studio point of view
            </span>
          </div>
          <div className="max-w-xl md:py-12">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">About the studio</p>
            <h2 className="mt-5 font-display text-4xl leading-[0.98] text-foreground sm:text-5xl md:text-6xl">
              DESIGNING SPACES. CREATING EXPERIENCES.
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">
              We believe every space has a story. Our approach combines thoughtful planning, refined aesthetics and functional design to create interiors that reflect the people who live and work in them.
            </p>
            <Button asChild variant="link" className="mt-7 h-auto rounded-none px-0 text-foreground">
              <Link to="/about">
                Discover Our Studio <ArrowRight aria-hidden="true" size={17} />
              </Link>
            </Button>
            <p className="mt-5 text-xs leading-5 text-muted-foreground">
              ATELIER SPACES is presented here as a fictional studio portfolio concept.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <SectionHeading
            eyebrow="Spaces with intention"
            title="WHAT WE CREATE"
            description="A considered approach from the first sketch to the details that make a space feel like yours."
            action={
              <Button asChild variant="link" className="h-auto rounded-none px-0 text-foreground">
                <Link to="/services">
                  Explore our services <ArrowRight aria-hidden="true" size={17} />
                </Link>
              </Button>
            }
          />
          <div className="mt-12 border-t border-border">
            {studioServices.map((service, index) => (
              <div key={service.title} className="grid gap-3 border-b border-border py-6 md:grid-cols-[70px_1fr_1.1fr] md:items-center md:gap-8 md:py-7">
                <span className="text-xs uppercase tracking-[0.1em] text-muted-foreground">0{index + 1}</span>
                <h3 className="font-display text-2xl leading-tight text-foreground md:text-3xl">{service.title}</h3>
                <p className="max-w-xl text-sm leading-6 text-muted-foreground md:justify-self-end">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <SectionHeading
            eyebrow="A thoughtful process"
            title="FROM FIRST CONVERSATION TO THE FINISHING TOUCH."
            description="Clear steps keep the work considered, collaborative and grounded in the needs of the space."
          />
          <div className="mt-12 grid gap-x-8 gap-y-10 border-t border-border pt-8 sm:grid-cols-2 xl:grid-cols-4">
            {designSteps.map((step) => (
              <article key={step.number} className="border-t border-foreground/25 pt-5">
                <span className="font-display text-4xl text-bronze">{step.number}</span>
                <h3 className="mt-5 font-display text-2xl text-foreground">{step.title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 md:grid-cols-[0.8fr_1.2fr] md:gap-20 md:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">The details matter</p>
            <h2 className="mt-5 font-display text-4xl leading-[0.98] text-foreground sm:text-5xl md:text-6xl">A BETTER WAY TO FEEL AT HOME.</h2>
            <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
              Good design is as much about the feeling of a room as the way it works. We keep both in view.
            </p>
          </div>
          <ul className="grid content-center border-t border-border sm:grid-cols-2">
            {studioPrinciples.map((principle, index) => (
              <li key={principle} className="flex gap-5 border-b border-border py-6 md:py-8">
                <span className="mt-1 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">0{index + 1}</span>
                <h3 className="max-w-xs font-display text-2xl leading-tight text-foreground md:text-3xl">{principle}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <SectionHeading
            eyebrow="Words from imagined homeowners"
            title="A SPACE THAT FEELS LIKE YOU."
            description="Illustrative client stories created for this fictional portfolio concept."
          />
          <div className="mt-12 grid gap-9 border-t border-border pt-7 md:grid-cols-3 md:gap-10">
            {testimonials.map((testimonial, index) => (
              <figure key={testimonial.name} className="flex h-full flex-col border-b border-border pb-8 md:border-b-0 md:border-r md:pr-8 last:md:border-r-0">
                <span className="font-display text-4xl text-bronze">0{index + 1}</span>
                <blockquote className="mt-5 flex-1 font-display text-2xl leading-snug text-foreground md:text-3xl">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-7 text-sm font-medium text-foreground">
                  {testimonial.name}
                  <span className="mt-1 block text-xs font-normal text-muted-foreground">{testimonial.detail}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-foreground py-20 text-background md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="grid gap-10 border-b border-background/20 pb-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16 md:pb-14">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-bronze">A considered beginning</p>
              <h2 className="mt-5 font-display text-4xl leading-[0.98] text-background sm:text-5xl md:text-6xl">
                LET’S DESIGN YOUR DREAM SPACE.
              </h2>
              <p className="mt-6 max-w-md text-base leading-7 text-background/75">
                Have a project in mind? Tell us about your space and let’s start a conversation.
              </p>
              <p className="mt-6 text-xs leading-5 text-background/55">
                Fictional portfolio concept · form submissions are not sent or stored.
              </p>
            </div>
            <EnquiryForm tone="dark" />
          </div>

          <div id="contact-details" className="scroll-mt-24 grid gap-10 pt-12 md:grid-cols-2 md:items-center md:pt-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-bronze">A place to begin</p>
              <h2 className="mt-4 font-display text-3xl text-background">Chandigarh, India</h2>
              <p className="mt-3 max-w-md text-sm leading-6 text-background/70">
                Studio location and contact methods shown here are placeholders for a fictional business.
              </p>
              <div className="mt-6 grid gap-3 text-sm text-background/80">
                <a href={`tel:${contactDetails.phone.replaceAll(" ", "")}`} className="w-fit hover:text-background">
                  {contactDetails.phone} · placeholder
                </a>
                <a href={`mailto:${contactDetails.email}`} className="w-fit hover:text-background">
                  {contactDetails.email}
                </a>
                <a
                  href={contactDetails.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit items-center gap-2 hover:text-background"
                >
                  WhatsApp enquiry · placeholder number <ArrowUpRight aria-hidden="true" size={15} />
                </a>
              </div>
            </div>
            <MapPlaceholder />
          </div>
        </div>
      </section>
    </>
  );
}