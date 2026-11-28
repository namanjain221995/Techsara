import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import { CheckList, NumberedGrid, Split } from "@/components/ui/blocks";
import { ArrowRight } from "@/components/ui/icons";
import { PHOTOS } from "@/lib/content/photos";
import { COMPANY } from "@/lib/content/site";
import { breadcrumbJsonLd, jsonLdScript, pageOpenGraph } from "@/lib/seo";
import styles from "./life.module.css";

const title = "Life at Techsara | Culture, Values and How We Work";
const description =
  "Life at Techsara: the values we hold ourselves to, our commitment to equal opportunity and inclusion, and where and how our teams work in the United States and India.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/life-at-techsara" },
  openGraph: pageOpenGraph({ title, description, path: "/life-at-techsara" }),
};

/**
 * The culture page that sits beside /careers.
 *
 * The six values and the inclusion headline are the company's own, from the earlier
 * version of this page. They are statements of principle, so they are kept. What that
 * page also carried and this one does not: workforce percentages, a count of employee
 * groups, pay-audit and certification claims, and a list of office perks. None could be
 * verified (docs/content-trust-audit.md). The facilities section is replaced by where the
 * teams actually are, which is a matter of record. The one photograph is a credited stock
 * picture, shown as that and not as a picture of Techsara staff.
 */

const VALUES = [
  {
    title: "Excellence without ego",
    desc: "We hold ourselves to a high professional standard because good work is its own reward. We celebrate achievement quietly and lift each other loudly.",
  },
  {
    title: "Radical transparency",
    desc: "You should always know where you stand and what it takes to progress. No hidden agendas and no moving goalposts.",
  },
  {
    title: "Growth is non-negotiable",
    desc: "Standing still is the one thing we do not accept. We expect people to keep learning, and we support them in doing it.",
  },
  {
    title: "People before metrics",
    desc: "People are not resources. They are the point. Flexibility, wellbeing and ordinary kindness are responsibilities, not perks.",
  },
  {
    title: "Fairness without exception",
    desc: "The same opportunities, the same standards and the same respect, whatever your gender, religion, ethnicity, background, ability or age.",
  },
  {
    title: "Ownership and accountability",
    desc: "We work with people who take ownership of their work and its impact, and we give them the trust and room to make real decisions.",
  },
];

const INCLUSION = [
  "Roles described by what the work needs, not by a type of person.",
  "Candidates assessed on skills, experience and potential.",
  "Equal opportunity in hiring, placement and advancement.",
  "No tolerance for discrimination or harassment.",
];

export default function LifeAtTechsaraPage() {
  const jsonLd = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Careers", path: "/careers" },
    { name: "Life at Techsara", path: "/life-at-techsara" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <PageHero
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
          { name: "Life at Techsara", path: "/life-at-techsara" },
        ]}
        eyebrow="Our culture"
        title={
          <>
            Life at <em>Techsara.</em>
          </>
        }
        lead="Meaningful work, real connection and the support to do it well. This is how we try to work with each other, with our clients and with the people we place."
        actions={
          <>
            <Link href="/jobsearch" className="btn btn-primary btn-lg">
              View open roles
              <ArrowRight size={16} />
            </Link>
            <Link href="/careers" className="btn btn-ghost btn-lg">
              Careers at Techsara
            </Link>
          </>
        }
        aside={<Photo photo={PHOTOS.team} ratio="4 / 3" entrance="load" sizes="(min-width: 64rem) 36vw, 92vw" />}
      />

      <section className="surface-paper section" aria-labelledby="values-title">
        <div className="container">
          <SectionHeading
            id="values-title"
            eyebrow="Our values"
            title="The principles we hold ourselves to."
            lead="These are the standards our leadership sets for itself, and what we ask of everyone who works with us."
          />
          <NumberedGrid items={VALUES} columns={3} as="ul" />
        </div>
      </section>

      <section className="surface-navy section" aria-labelledby="inclusion-title">
        <div className="container">
          <Split
            heading={
              <>
                <p className="eyebrow">Diversity, equity and inclusion</p>
                <h2 id="inclusion-title" className={`h2 ${styles.inclusionTitle}`}>
                  <span>Every voice.</span>
                  <span>Every background.</span>
                  <span>
                    <em>Every person.</em>
                  </span>
                </h2>
                <Photo photo={PHOTOS.smiling} ratio="4 / 3" sizes="(min-width: 60rem) 30vw, 92vw" />
              </>
            }
          >
            <div className={styles.inclusion}>
              <p className={styles.inclusionLead}>
                Diversity is not a quota to be met. Teams built from people with different perspectives and experiences
                are more creative and more resilient, and those are the teams we want to build and to place.
              </p>
              <p className="label">What we commit to</p>
              <CheckList items={INCLUSION} />
            </div>
          </Split>
        </div>
      </section>

      <section className="surface-paper-deep section" aria-labelledby="where-title">
        <div className="container">
          <SectionHeading
            id="where-title"
            eyebrow="Where we work"
            title="Two countries, four locations."
            lead="Our US offices and our delivery teams in India work as one company. Roles are on-site, hybrid or remote, and every listing says which."
          />
          <ul className={`${styles.places} reveal stagger`}>
            {COMPANY.offices.map((office) => (
              <li key={office.city} className={styles.place}>
                <p className="label">United States</p>
                <h3 className={styles.placeName}>
                  {office.city}, {office.region}
                </h3>
                <address className={styles.placeText}>
                  {office.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                  <span>
                    {office.city}, {office.region} {office.postalCode}
                  </span>
                </address>
              </li>
            ))}
            {COMPANY.indiaLocations.map((city) => (
              <li key={city} className={styles.place}>
                <p className="label">India</p>
                <h3 className={styles.placeName}>{city}</h3>
                <p className={styles.placeText}>Delivery team</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`surface-ink ${styles.statement}`} aria-labelledby="statement-title">
        <div className="container reveal">
          <h2 id="statement-title" className={styles.statementText}>
            <span>The path is yours to choose.</span>
            <span>
              <em>The opportunity is yours to build.</em>
            </span>
          </h2>
          <div className="btn-row">
            <Link href="/jobsearch" className="btn btn-primary btn-lg">
              View open roles
              <ArrowRight size={16} />
            </Link>
            <Link href="/careers" className="btn btn-ghost btn-lg">
              Back to careers
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
