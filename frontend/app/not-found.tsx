import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

import SiteFooter from "@/components/SiteFooter";
export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Techsara" },
  robots: { index: false, follow: true },
};

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/solutions", label: "Solutions" },
  { href: "/articles", label: "Articles" },
  { href: "/about", label: "About" },
  { href: "/book", label: "Book a Consultation" },
];

export default function NotFound() {
  return (
    <main className="trends-page solutions-page">
      <SiteHeader />

      <section className="notfound">
        <div className="container notfound-inner">
          <p className="notfound-code" aria-hidden="true">404</p>
          <h1>This page took an unexpected detour.</h1>
          <p className="notfound-sub">
            The page you&apos;re looking for has moved or never existed. Let&apos;s get you back on
            track - here are a few good places to start.
          </p>
          <div className="notfound-links">
            {QUICK_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="notfound-link">
                {link.label}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
