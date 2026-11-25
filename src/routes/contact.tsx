import { ArrowUpRight } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { EnquiryForm } from "@/components/atelier/enquiry-form";
import { MapPlaceholder } from "@/components/atelier/map-placeholder";
import { SectionHeading } from "@/components/atelier/section-heading";
import { contactDetails } from "@/data/atelier-content";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact & Project Enquiry — ATELIER SPACES" },
      {
        name: "description",
        content: "Share your interior project brief with the fictional ATELIER SPACES studio in Chandigarh, India.",
      },
      { property: "og:title", content: "Contact & Project Enquiry — ATELIER SPACES" },
      { property: "og:description", content: "Begin a conversation about your space with ATELIER SPACES." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function ContactPage() {
  return (
    <>
      <section className="bg-secondary py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">A considered beginning</p>
          <h1 className="mt-5 max-w-5xl font-display text-5xl leading-[0.95] text-foreground sm:text-6xl md:text-8xl">LET’S TALK ABOUT YOUR SPACE.</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
            Tell us what you are imagining. A few details are a good place to start.
          </p>
        </div>
      </section>
      <section className="bg-foreground py-16 text-background md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              eyebrow="Project enquiry"
              title="LET’S DESIGN YOUR DREAM SPACE."
              description="Have a project in mind? Tell us about your space and let’s start a conversation."
              inverse
            />
            <div className="mt-10 border-t border-background/20 pt-9">
              <EnquiryForm tone="dark" />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-16 md:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">A place to begin</p>
            <h2 className="mt-4 font-display text-4xl text-foreground md:text-5xl">Chandigarh, India</h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
              The studio location is intentionally city-level only; no physical business address is represented here.
            </p>
            <div className="mt-8 grid gap-4 text-sm text-foreground">
              <a href={`tel:${contactDetails.phone.replaceAll(" ", "")}`} className="w-fit">
                {contactDetails.phone} <span className="text-muted-foreground">· placeholder</span>
              </a>
              <a href={`mailto:${contactDetails.email}`} className="w-fit">{contactDetails.email}</a>
              <a
                href={contactDetails.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-2"
              >
                {contactDetails.instagram} · placeholder <ArrowUpRight aria-hidden="true" size={15} />
              </a>
              <a
                href={contactDetails.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-2"
              >
                WhatsApp enquiry · placeholder number <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            </div>
          </div>
          <MapPlaceholder />
        </div>
      </section>
    </>
  );
}