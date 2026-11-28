import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/sections/PageHero";
import { ArrowRight } from "@/components/ui/icons";
import { COMPANY, MAILTO_HREF } from "@/lib/content/site";
import { breadcrumbJsonLd, jsonLdScript, pageOpenGraph } from "@/lib/seo";
import styles from "./contact.module.css";

const title = "Contact Techsara | AI Engineering and Technology Talent";
const description =
  "Contact Techsara by form, email or phone. Offices in Frisco, Texas and Warren, New Jersey, with delivery teams in Ahmedabad and Noida, India. A Techsara lead replies within one business day.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/contact" },
  openGraph: pageOpenGraph({ title, description, path: "/contact" }),
};

export default function ContactPage() {
  const jsonLd = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <PageHero
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
        eyebrow="Contact"
        title="Talk to the team."
        lead="Tell us what you are working on, or ask a question about staffing or AI delivery. A Techsara lead replies within one business day."
      />

      <section className="surface-paper section" aria-label="Contact options">
        <div className={`container ${styles.layout}`}>
          <div className={styles.form}>
            <h2 className="h2">Send a message</h2>
            <p className={styles.formLead}>
              Your message goes to the Techsara team so that we can reply to you. The details help us route it to the
              right person.
            </p>
            <ContactForm variant="inline" />
          </div>

          <aside className={styles.side} aria-label="Other ways to reach us">
            <div className={styles.block}>
              <h2 className="label">Prefer to pick a time?</h2>
              <p>Book a 30-minute call with a senior engineer or solutions lead.</p>
              <Link href="/book" className="link-arrow">
                Book a consultation
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className={styles.block}>
              <h2 className="label">Email and phone</h2>
              <ul className={styles.direct}>
                <li>
                  <a href={MAILTO_HREF} className="link">
                    {COMPANY.email}
                  </a>
                </li>
                <li>
                  <a href={COMPANY.phoneHref} className="link">
                    {COMPANY.phoneDisplay}
                  </a>
                </li>
              </ul>
            </div>

            <div className={styles.block}>
              <h2 className="label">Offices</h2>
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
                      <span>{office.country}</span>
                    </address>
                  </li>
                ))}
                <li>
                  <strong>India</strong>
                  <span>Delivery teams in {COMPANY.indiaLocations.join(" and ")}</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
