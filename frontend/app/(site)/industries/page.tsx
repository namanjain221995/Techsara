import type { Metadata } from "next";
import Link from "next/link";
import IndustryIcon from "@/components/figures/IndustryIcon";
import IndustryOrbit from "@/components/figures/IndustryOrbit";
import ConsultationCta from "@/components/sections/ConsultationCta";
import PageHero from "@/components/sections/PageHero";
import { CheckList, NumberedGrid } from "@/components/ui/blocks";
import { ArrowRight } from "@/components/ui/icons";
import { INDUSTRIES } from "@/lib/content/industries";
import { getService } from "@/lib/content/services";
import { breadcrumbJsonLd, jsonLdScript, pageOpenGraph } from "@/lib/seo";
import styles from "./industries.module.css";

const title = "Industries | AI for Regulated and Operational Environments | Techsara";
const description =
  "How Techsara applies AI engineering in healthcare, financial services, manufacturing, software, the public sector, cybersecurity, energy and retail: use cases and the constraints we design for.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/industries" },
  openGraph: pageOpenGraph({ title, description, path: "/industries" }),
};

export default function IndustriesPage() {
  const jsonLd = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <PageHero
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ]}
        eyebrow="Industries"
        title="The same engineering discipline, shaped by your sector."
        lead="A sector changes what the data is, who may see it and where a model is allowed to run. These are the use cases we build for and the constraints we design around."
        actions={
          <Link href="/book" className="btn btn-primary btn-lg">
            Book a consultation
            <ArrowRight size={16} />
          </Link>
        }
        aside={<IndustryOrbit />}
      />

      <nav className={`surface-ink-900 ${styles.jump}`} aria-label="Industries on this page">
        <div className="container">
          <p className="label">On this page</p>
          <ul className="reveal stagger">
            {INDUSTRIES.map((industry) => (
              <li key={industry.slug}>
                <a href={`#${industry.slug}`}>{industry.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {INDUSTRIES.map((industry, index) => (
        <section
          key={industry.slug}
          id={industry.slug}
          className={`${index % 2 === 0 ? "surface-paper" : "surface-paper-deep"} section-tight`}
          aria-labelledby={`${industry.slug}-title`}
        >
          <div className={`container ${styles.industry}`}>
            <div className={`${styles.head} reveal`}>
              <IndustryIcon slug={industry.slug} />
              <p className={`num ${styles.index}`}>{String(index + 1).padStart(2, "0")}</p>
              <h2 id={`${industry.slug}-title`} className="h2">
                {industry.name}
              </h2>
              <p className={styles.context}>{industry.context}</p>
              <div className={styles.services}>
                <p className="label">Related services</p>
                <ul>
                  {industry.services.map((slug) => {
                    const service = getService(slug);
                    return service ? (
                      <li key={slug}>
                        <Link href={`/services/${slug}`}>{service.name}</Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              </div>
            </div>

            <div className={styles.body}>
              <h3 className={`label ${styles.subhead}`}>Use cases</h3>
              <NumberedGrid items={industry.useCases} columns={3} as="ul" headingLevel="h4" />
              <h3 className={`label ${styles.subhead}`}>What we design around</h3>
              <CheckList items={industry.constraints} />
            </div>
          </div>
        </section>
      ))}

      <ConsultationCta title="Tell us about the environment you work in." />
    </>
  );
}
