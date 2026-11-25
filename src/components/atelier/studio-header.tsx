import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export function StudioHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-5 px-5 md:px-10">
        <Link
          to="/"
          aria-label="ATELIER SPACES home"
          className="flex min-w-0 flex-col leading-none text-foreground"
          onClick={() => setMenuOpen(false)}
        >
          <span className="font-display text-[22px] tracking-[0.06em] sm:text-2xl">ATELIER SPACES</span>
          <span className="mt-1.5 text-[9px] uppercase tracking-[0.15em] text-muted-foreground">
            Interior design studio · Chandigarh
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
            >
              {item.label}
            </Link>
          ))}
          <Button
            asChild
            size="default"
            className="h-11 rounded-none bg-foreground px-5 text-background shadow-none hover:bg-foreground/90"
          >
            <Link to="/contact">
              Start Your Project <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </Button>
        </nav>

        <Button
          type="button"
          variant="outline"
          size="icon"
          className="rounded-none lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          title={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border bg-background px-5 py-4 lg:hidden"
        >
          <div className="mx-auto grid max-w-[1440px] gap-1">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="border-b border-border/70 py-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
              >
                {item.label}
              </Link>
            ))}
            <Button
              asChild
              className="mt-3 h-11 w-full rounded-none bg-foreground text-background shadow-none hover:bg-foreground/90"
            >
              <Link to="/contact" onClick={() => setMenuOpen(false)}>
                Start Your Project <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}