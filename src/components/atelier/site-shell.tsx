import type { ReactNode } from "react";

import { StudioFooter } from "@/components/atelier/studio-footer";
import { StudioHeader } from "@/components/atelier/studio-header";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <StudioHeader />
      <main>{children}</main>
      <StudioFooter />
    </div>
  );
}