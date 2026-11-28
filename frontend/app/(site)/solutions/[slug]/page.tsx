import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ConsultationCta from "@/components/sections/ConsultationCta";
import DetailStrip from "@/components/sections/DetailStrip";
import Globe from "@/components/figures/Globe";
import { ProjectFigure, TalentFigure, TeamFigure } from "@/components/figures/SolutionFigures";
import PageHero from "@/components/sections/PageHero";
import ProcessSection from "@/components/sections/ProcessSection";
import Faq from "@/components/ui/Faq";
import SectionHeading from "@/components/ui/SectionHeading";
import StepTimeline from "@/components/ui/StepTimeline";
import { CheckList, LinkRows, Split } from "@/components/ui/blocks";
import { ArrowRight } from "@/components/ui/icons";
import { SOLUTIONS, SOLUTION_SLUGS, getSolution } from "@/lib/content/solutions";
import { breadcrumbJsonLd, faqPageJsonLd, jsonLdScript, pageOpenGraph, serviceJsonLd } from "@/lib/seo";
import styles from "@/components/sections/detail.module.css";

type Props = { params: { slug: string } };

/**
 * The figure that opens each page, drawn for that engagement model. International uses
 * the globe, which needs the browser and is rendered where it is used.
 */
const HERO_FIGURES: Record<string, JSX.Element> = {
  talent: <TalentFigure />,
  team: <TeamFigure />,
  project: <ProjectFigure />,
};

export function generateStaticParams() {
  return SOLUTION_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const solution = getSolution(params.slug);
  if (!solution) return { title: { absolute: "Solution Not Found | Techsara" } };
  const path = `/solutions/${solution.slug}`;
  return {
    title: { absolute: solution.metaTitle },
    description: solution.metaDescription,
    alternates: { canonical: path },
    openGraph: pageOpenGraph({ title: solution.metaTitle, description: solution.metaDescription, path }),
  };
}

export default function SolutionPage({ params }: Props) {
  const solution = getSolution(params.slug);
  if (!solution) notFound();

  const path = `/solutions/${solution.slug}`;
  const others = SOLUTIONS.filter((candidate) => candidate.slug !== solution.slug);

  const jsonLd = [
    serviceJsonLd({
      name: solution.name,
      description: solution.metaDescription,
      path,
      category: "Engagement model",
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Staffing", path: "/solutions" },
      { name: solution.name, path },
    ]),
    faqPageJsonLd(solution.faqs),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <PageHero
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Staffing", path: "/solutions" },
          { name: solution.name, path },
        ]}
        eyebrow={solution.name}
        title={solution.headline}
        lead={solution.intro}
        actions={
          <>
            <Link href="/book" className="btn btn-primary btn-lg">
              Book a consultation
              <ArrowRight size={16} />
            </Link>
            <button type="button" className="btn btn-ghost btn-lg" data-action="open-contact">
              Ask a question
            </button>
          </>
        }
        aside={
          solution.slug === "international" ? (
            <div className={styles.heroFigure}>
              <Globe
                variant="network"
                label="A turning globe. Lines travel from points around the world to the United States, illustrating international hiring. Techsara's own locations are named: Frisco, Texas and Warren, New Jersey, and Ahmedabad and Noida in India."
              />
            </div>
          ) : (
            <div className={styles.heroFigure}>{HERO_FIGURES[solution.slug]}</div>
          )
        }
      />

      <DetailStrip
        id="structure-title"
        label="How the engagement is structured"
        items={solution.structure.map((row) => ({ term: row.label, detail: row.value }))}
      />

      <section className="surface-paper section" aria-labelledby="for-title">
        <div className={`container ${styles.pair}`}>
          <div className="reveal">
            <p className="eyebrow">Who it is for</p>
            <h2 id="for-title" className={`h2 ${styles.pairTitle}`}>
              When this model fits.
            </h2>
            <CheckList items={solution.whoFor} />
          </div>
          <div className="reveal">
            <p className="eyebrow">What you receive</p>
            <h2 className={`h2 ${styles.pairTitle}`}>What is included.</h2>
            <CheckList items={solution.youGet} />
          </div>
        </div>
      </section>

      <section className="surface-paper-deep section" aria-labelledby="ownership-title">
        <div className="container">
          <SectionHeading
            id="ownership-title"
            eyebrow="Delivery ownership"
            title="Who is accountable for what."
            lead="Stated up front, so there is no ambiguity once the work is under way."
          />
          <dl className={`${styles.ownership} reveal`}>
            <div>
              <dt>You own</dt>
              <dd>{solution.ownership.you}</dd>
            </div>
            <div>
              <dt>Techsara owns</dt>
              <dd>{solution.ownership.techsara}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="surface-paper section" aria-labelledby="onboarding-title">
        <div className="container">
          <SectionHeading
            id="onboarding-title"
            eyebrow="Onboarding"
            title="How an engagement starts."
            lead="Four steps from the first conversation to work under way."
          />
          <StepTimeline steps={solution.onboarding} />
        </div>
      </section>

      <section className="surface-ink section" aria-labelledby="timezone-title">
        <div className={`container ${styles.pair}`}>
          <div className="reveal">
            <p className="eyebrow">Time zones</p>
            <h2 id="timezone-title" className={`h2 ${styles.pairTitle}`}>
              Working hours, agreed in advance.
            </h2>
            <p className="lead">{solution.timeZones}</p>
          </div>
          <div className="reveal">
            <p className="eyebrow">Security</p>
            <h2 className={`h2 ${styles.pairTitle}`}>Your policies apply.</h2>
            <CheckList items={solution.security} />
          </div>
        </div>
      </section>

      {solution.slug === "project" ? <ProcessSection title="The delivery method behind every project." /> : null}

      <section className="surface-paper section" aria-labelledby="faq-title">
        <div className="container">
          <Split
            heading={
              <>
                <p className="eyebrow">Questions</p>
                <h2 id="faq-title" className="h2">
                  What clients ask first.
                </h2>
              </>
            }
          >
            <Faq items={solution.faqs} />
          </Split>
        </div>
      </section>

      <section className="surface-paper-deep section-tight" aria-labelledby="others-title">
        <div className="container">
          <SectionHeading
            id="others-title"
            eyebrow="Other engagement models"
            title="If this is not quite the fit."
            layout="stacked"
            className={styles.headGap}
          />
          <LinkRows
            columns={3}
            items={others.map((other) => ({
              href: `/solutions/${other.slug}`,
              title: other.name,
              text: other.summary,
            }))}
          />
        </div>
      </section>

      <ConsultationCta title="Tell us what you need to staff or deliver." />
    </>
  );
}
