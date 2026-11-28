import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/site/SiteShell";
import { ArrowRight } from "@/components/ui/icons";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Techsara" },
  description: "The page you are looking for does not exist or has moved.",
};

const DESTINATIONS = [
  { label: "Staffing", href: "/solutions", note: "Recruiting, dedicated teams and fixed-scope projects" },
  { label: "AI Services", href: "/services", note: "AI engineering, from evaluation to operations" },
  { label: "Open roles", href: "/jobsearch", note: "Search current openings" },
  { label: "Careers", href: "/careers", note: "Working with Techsara and how we hire" },
];

export default function NotFound() {
  return (
    <SiteShell>
      <section className={`surface-ink ${styles.wrap}`}>
        <div className={`container ${styles.inner}`}>
          <div className={styles.copy}>
            <p className="eyebrow">Error 404</p>
            <h1 className="h1">This page is not here.</h1>
            <p className="lead">
              The address may have changed, or the link that brought you here is out of date. These are the places
              people usually want.
            </p>
            <div className="btn-row">
              <Link href="/" className="btn btn-primary">
                Back to the homepage
                <ArrowRight size={15} />
              </Link>
              <Link href="/contact" className="btn btn-ghost">
                Contact us
              </Link>
            </div>
          </div>

          <ul className={styles.list}>
            {DESTINATIONS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.item}>
                  <span className={styles.itemLabel}>{item.label}</span>
                  <span className={styles.itemNote}>{item.note}</span>
                  <ArrowRight size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
