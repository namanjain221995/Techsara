import type { ReactNode } from "react";
import { LogoDefs } from "@/components/brand/Logo";
import RevealController from "./RevealController";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

/**
 * The frame every public page sits in: skip link, header, <main>, footer.
 * Used by the (site) layout and by the not-found page, which renders outside that group.
 */
export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <LogoDefs />
      <SiteHeader />
      <main id="main" tabIndex={-1} data-site-main style={{ outline: "none" }}>
        {children}
      </main>
      <SiteFooter />
      <RevealController />
    </>
  );
}
