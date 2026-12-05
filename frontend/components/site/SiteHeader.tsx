import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ArrowRight } from "@/components/ui/icons";
import { PRIMARY_NAV } from "@/lib/content/site";
import { SERVICE_GROUPS, getServicesByGroup } from "@/lib/content/services";
import { SOLUTIONS } from "@/lib/content/solutions";
import HeaderNav, { type MenuData } from "./HeaderNav";
import styles from "./Header.module.css";

/**
 * The one site header. It replaces fifteen hand-copied navigation blocks (five React
 * components and ten legacy HTML files), so a navigation change is now made here once.
 *
 * The bar itself is a server component; only the menus and the mobile sheet are a client
 * island (HeaderNav), fed with plain data so no content module ships to the browser twice.
 */
export default function SiteHeader() {
  const menus: MenuData = {
    services: {
      intro: {
        title: "AI services",
        text: "AI engineering from first evaluation to production operations.",
        href: "/services",
        cta: "All services",
      },
      columns: SERVICE_GROUPS.map((group) => ({
        heading: group.label,
        links: getServicesByGroup(group.id).map((service) => ({
          label: service.name,
          href: `/services/${service.slug}`,
        })),
      })),
    },
    solutions: {
      intro: {
        title: "Recruiting and staffing",
        text: "Technology, healthcare and professional roles, from one hire to a managed team.",
        href: "/solutions",
        cta: "Compare engagement models",
      },
      columns: [
        {
          heading: "For employers",
          links: SOLUTIONS.map((solution) => ({
            label: solution.name,
            href: `/solutions/${solution.slug}`,
            note: solution.model,
          })),
        },
        {
          heading: "For job seekers",
          links: [
            { label: "Open roles", href: "/jobsearch", note: "Search current openings" },
            { label: "Careers", href: "/careers", note: "Working with Techsara" },
            { label: "Life at Techsara", href: "/life-at-techsara", note: "Culture and values" },
          ],
        },
      ],
    },
  };

  return (
    <header className={`site-header surface-navy ${styles.header}`}>
      <div className={`container ${styles.bar}`}>
        <Link href="/" className={styles.brand} aria-label="Techsara home">
          <Logo height={36} />
        </Link>

        <HeaderNav items={PRIMARY_NAV} menus={menus} />

        <Link href="/book" className={`btn btn-primary btn-sm ${styles.cta}`}>
          Book a consultation
          <ArrowRight size={14} />
        </Link>
      </div>
      {/* Reading progress, drawn by CSS from the scroll position. Decorative. */}
      <span className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
