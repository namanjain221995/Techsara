import type { ReactNode } from "react";
import PageTransition from "@/components/site/PageTransition";
import SiteShell from "@/components/site/SiteShell";

/** Every public page shares the header, footer and skip link through this layout. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <SiteShell>
      <PageTransition>{children}</PageTransition>
    </SiteShell>
  );
}
