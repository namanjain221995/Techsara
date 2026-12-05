import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { LinkedInIcon } from "@/components/ui/icons";
import { COMPANY, LEGAL_NAV, MAILTO_HREF } from "@/lib/content/site";
import { getService } from "@/lib/content/services";
import { SOLUTIONS } from "@/lib/content/solutions";
import styles from "./Footer.module.css";

/** Services surfaced in the footer; the full list lives on /services. */
const FOOTER_SERVICE_SLUGS = [
  "generative-ai",
  "ai-agents",
  "document-ai",
  "computer-vision",
  "mlops",
  "cloud-deployment",
  "on-premise",
];

const COMPANY_LINKS = [
  { label: "About", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/articles" },
  { label: "Careers", href: "/careers" },
  { label: "Life at Techsara", href: "/life-at-techsara" },
  { label: "Open roles", href: "/jobsearch" },
  { label: "Contact", href: "/contact" },
];

export default function SiteFooter() {
  // Rendered on the server, so the year is current as of the latest build or request.
  const year = new Date().getFullYear();
  const services = FOOTER_SERVICE_SLUGS.map((slug) => getService(slug)).filter(
    (service): service is NonNullable<typeof service> => Boolean(service),
  );

  return (
    <footer className={`site-footer surface-navy ${styles.footer}`} data-site-footer>
      <div className="container">
        <div className={styles.lead}>
          {/* One line of thought, set as two: the two halves of the business, then the
              point of both. Each sentence is kept whole, so on a phone it falls into three. */}
          <p className={styles.statement}>
            <span>The right talent.</span> <span>The right technology.</span> <em>Real business impact.</em>
          </p>
        </div>

        <nav className={styles.columns} aria-label="Footer">
          <div>
            <h2 className={styles.heading}>Staffing</h2>
            <ul className={styles.links}>
              {SOLUTIONS.map((solution) => (
                <li key={solution.slug}>
                  <Link href={`/solutions/${solution.slug}`}>{solution.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/solutions" className={styles.more}>
                  Compare models
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.heading}>AI services</h2>
            <ul className={styles.links}>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`}>{service.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/services" className={styles.more}>
                  All services
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.heading}>Company</h2>
            <ul className={styles.links}>
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.heading}>Offices</h2>
            <ul className={styles.offices}>
              {COMPANY.offices.map((office) => (
                <li key={office.city}>
                  <address>
                    <strong>
                      {office.city}, {office.region}
                    </strong>
                    {office.lines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                    <span>
                      {office.city}, {office.region} {office.postalCode}
                    </span>
                  </address>
                </li>
              ))}
              <li>
                <strong>India</strong>
                <span>{COMPANY.indiaLocations.join(" · ")}</span>
              </li>
            </ul>
            <ul className={`${styles.links} ${styles.contact}`}>
              <li>
                <a href={MAILTO_HREF}>{COMPANY.email}</a>
              </li>
              <li>
                <a href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a>
              </li>
            </ul>
          </div>
        </nav>

        <div className={styles.base}>
          <Link href="/" className={styles.baseLogo} aria-label="Techsara home">
            <Logo height={22} />
          </Link>
          <p className={styles.legal}>
            &copy; {COMPANY.founded}&ndash;{year} {COMPANY.legalName} All rights reserved.
          </p>
          <ul className={styles.baseLinks}>
            {LEGAL_NAV.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
            <li>
              <a
                href={COMPANY.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.social}
                aria-label="Techsara on LinkedIn (opens in a new tab)"
              >
                <LinkedInIcon size={18} />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
