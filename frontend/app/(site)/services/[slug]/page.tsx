import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ConsultationCta from "@/components/sections/ConsultationCta";
import DetailStrip from "@/components/sections/DetailStrip";
import FlowFigure from "@/components/figures/FlowFigure";
import PageHero from "@/components/sections/PageHero";
import ProcessSection from "@/components/sections/ProcessSection";
import Faq from "@/components/ui/Faq";
import SectionHeading from "@/components/ui/SectionHeading";
import { CheckList, LinkRows, NumberedGrid, SpecRows, Split, StatementList, Tags } from "@/components/ui/blocks";
import { ArrowRight } from "@/components/ui/icons";
import { DEPLOYMENT_OPTIONS } from "@/lib/content/deployment";
import { getServiceFlow } from "@/lib/content/service-flows";
import { DEPLOYMENT_LABELS, SERVICE_GROUPS, getService, getServiceSlugs } from "@/lib/content/services";
import { breadcrumbJsonLd, faqPageJsonLd, jsonLdScript, pageOpenGraph, serviceJsonLd } from "@/lib/seo";
import styles from "@/components/sections/detail.module.css";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return getServiceSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const service = getService(params.slug);
  if (!service) return { title: { absolute: "Service Not Found | Techsara" } };
  const path = `/services/${service.slug}`;
  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    alternates: { canonical: path },
    openGraph: pageOpenGraph({ title: service.metaTitle, description: service.metaDescription, path }),
  };
}

export default function ServicePage({ params }: Props) {
  const service = getService(params.slug);
  if (!service) notFound();
  const flow = getServiceFlow(service.slug);

  const path = `/services/${service.slug}`;
  const group = SERVICE_GROUPS.find((candidate) => candidate.id === service.group);
  // Advisory services are not deployed anywhere; their targets are what the advice covers.
  const isAdvisory = service.group === "advise";
  const targets = DEPLOYMENT_OPTIONS.filter((option) => service.deployment.includes(option.id));
  const related = service.related
    .map((slug) => getService(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const jsonLd = [
    serviceJsonLd({ name: service.fullName, description: service.metaDescription, path, category: group?.label }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "AI Services", path: "/services" },
      { name: service.fullName, path },
    ]),
    faqPageJsonLd(service.faqs),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <PageHero
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "AI Services", path: "/services" },
          { name: service.name, path },
        ]}
        eyebrow={service.fullName}
        title={service.headline}
        lead={service.intro}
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
          flow ? (
            <div className={styles.heroFigure}>
              <FlowFigure
                id={`flow-${service.slug}`}
                name={service.name}
                steps={flow.steps}
                loop={flow.loop}
                layout="vertical"
              />
            </div>
          ) : undefined
        }
      />

      <DetailStrip
        id="glance-title"
        label="At a glance"
        items={[
          {
            term: isAdvisory ? "Covers" : "Runs on",
            detail: <Tags items={service.deployment.map((target) => DEPLOYMENT_LABELS[target])} />,
          },
          {
            term: "Engage as",
            detail: (
              <>
                <Link href="/solutions/project" className="link">
                  A fixed-scope project
                </Link>{" "}
                or with{" "}
                <Link href="/solutions/team" className="link">
                  a dedicated team
                </Link>
              </>
            ),
          },
          { term: "You receive", detail: `${service.deliverables.length} defined deliverables, listed below` },
        ]}
      />

      <section className="surface-paper section" aria-labelledby="problems-title">
        <div className="container">
          <SectionHeading
            id="problems-title"
            eyebrow="Where this starts"
            title="Situations you may recognize."
            layout="stacked"
            className={styles.headGap}
          />
          <StatementList items={service.problems} />
        </div>
      </section>

      <section className="surface-paper-deep section" aria-labelledby="capabilities-title">
        <div className="container">
          <SectionHeading
            id="capabilities-title"
            eyebrow="Capabilities"
            title="What the engagement can include."
            lead="Scoped to your data, your domain and where the system has to run."
          />
          <NumberedGrid items={service.capabilities} columns={2} />
        </div>
      </section>

      <section className="surface-paper section" aria-labelledby="usecases-title">
        <div className="container">
          <SectionHeading
            id="usecases-title"
            eyebrow="Representative use cases"
            title="Systems this work produces."
            lead="Described generically. We share customer work only with permission."
          />
          <NumberedGrid items={service.useCases} columns={3} as="ul" />
        </div>
      </section>

      <section className="surface-ink section" aria-labelledby="governance-title">
        <div className={`container ${styles.pair}`}>
          <div className="reveal">
            <p className="eyebrow">Security and governance</p>
            <h2 id="governance-title" className={`h2 ${styles.pairTitle}`}>
              Controls designed in, not added later.
            </h2>
            <CheckList items={service.governance} />
          </div>
          <div className="reveal">
            <p className="eyebrow">{isAdvisory ? "Scope" : "Deployment options"}</p>
            <h2 className={`h2 ${styles.pairTitle}`}>
              {isAdvisory ? "Environments the advice covers." : "Where it can run."}
            </h2>
            <SpecRows rows={targets.map((target) => ({ label: target.label, value: target.summary }))} />
          </div>
        </div>
      </section>

      <section className="surface-paper section" aria-labelledby="deliverables-title">
        <div className={`container ${styles.pair}`}>
          <div className="reveal">
            <p className="eyebrow">Deliverables</p>
            <h2 id="deliverables-title" className={`h2 ${styles.pairTitle}`}>
              What you have at the end.
            </h2>
            <CheckList items={service.deliverables} />
          </div>
          <div className="reveal">
            <p className="eyebrow">{isAdvisory ? "Methods and references" : "Technology"}</p>
            <h2 className={`h2 ${styles.pairTitle}`}>
              {isAdvisory ? "How the work is done." : "Tools we commonly use."}
            </h2>
            <dl className={styles.tech}>
              {service.technology.map((group) => (
                <div key={group.purpose}>
                  <dt>{group.purpose}</dt>
                  <dd>
                    <Tags items={group.tools} />
                  </dd>
                </div>
              ))}
            </dl>
            {isAdvisory ? null : (
              <p className={styles.techNote}>
                The stack is chosen per engagement, to fit what you already run. These are tools the work most often
                calls for.
              </p>
            )}
          </div>
        </div>
      </section>

      <ProcessSection title="How we deliver it." />

      <section className="surface-paper section" aria-labelledby="faq-title">
        <div className="container">
          <Split
            heading={
              <>
                <p className="eyebrow">Questions</p>
                <h2 id="faq-title" className="h2">
                  What buyers ask first.
                </h2>
              </>
            }
          >
            <Faq items={service.faqs} />
          </Split>
        </div>
      </section>

      <section className="surface-paper-deep section-tight" aria-labelledby="related-title">
        <div className="container">
          <SectionHeading
            id="related-title"
            eyebrow="Related services"
            title="Often delivered together."
            layout="stacked"
            className={styles.headGap}
          />
          <LinkRows
            columns={3}
            items={related.map((item) => ({
              href: `/services/${item.slug}`,
              title: item.name,
              text: item.summary,
            }))}
          />
        </div>
      </section>

      <ConsultationCta title="Talk it through with a senior engineer." />
    </>
  );
}
