import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { contactDetails, studioServices } from "@/data/atelier-content";

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export function StudioFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-16 md:px-10 md:pt-20">
        <div className="grid gap-12 border-b border-background/20 pb-12 md:grid-cols-2 xl:grid-cols-[1.4fr_0.7fr_1fr_0.9fr]">
          <div className="max-w-md">
            <Link to="/" className="font-display text-3xl tracking-[0.05em] text-background">
              ATELIER SPACES
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-background/70">
              Thoughtfully designed interiors. Timeless spaces. Exceptional experiences.
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.1em] text-background/55">
              A fictional portfolio concept · Chandigarh, India
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-bronze">Explore</h2>
            <nav aria-label="Footer navigation" className="mt-5 grid gap-3">
              {footerLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="w-fit text-sm text-background/75 transition-colors hover:text-background"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-bronze">What we create</h2>
            <ul className="mt-5 grid gap-3">
              {studioServices.slice(0, 4).map((service) => (
                <li key={service.title} className="text-sm leading-5 text-background/75">
                  {service.title}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-bronze">Find us</h2>
            <address className="mt-5 grid gap-3 not-italic text-sm text-background/75">
              <span>{contactDetails.location}</span>
              <a href={`tel:${contactDetails.phone.replaceAll(" ", "")}`} className="w-fit hover:text-background">
                {contactDetails.phone} <span className="text-background/45">(placeholder)</span>
              </a>
              <a href={`mailto:${contactDetails.email}`} className="w-fit hover:text-background">
                {contactDetails.email}
              </a>
              <a
                href={contactDetails.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex w-fit items-center gap-2 hover:text-background"
              >
                {contactDetails.instagram} · placeholder <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-background/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ATELIER SPACES. All rights reserved.</p>
          <p>Projects, testimonials and contact details are illustrative placeholders.</p>
        </div>
      </div>
    </footer>
  );
}