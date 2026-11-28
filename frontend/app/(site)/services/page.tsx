import type { Metadata } from "next";
import Link from "next/link";
import DeploymentSection from "@/components/home/DeploymentSection";
import SystemDiagram from "@/components/home/SystemDiagram";
import ConsultationCta from "@/components/sections/ConsultationCta";
import PageHero from "@/components/sections/PageHero";
import ProcessSection from "@/components/sections/ProcessSection";
import { LinkRows } from "@/components/ui/blocks";
import { ArrowRight } from "@/components/ui/icons";
import { PROCESS_STEPS } from "@/lib/content/home";
import { SERVICE_GROUPS, getServicesByGroup } from "@/lib/content/services";
import { breadcrumbJsonLd, howToJsonLd, jsonLdScript, pageOpenGraph } from "@/lib/seo";
import styles from "./services.module.css";

const title = "Enterprise AI Services | Generative AI, MLOps & Deployment | Techsara";
const description =
  "Techsara's AI engineering services: generative AI and LLM systems, agents, computer vision, document AI, MLOps, and deployment to cloud, on-premise, air-gapped and edge environments.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/services" },
  openGraph: pageOpenGraph({ title, description, path: "/services" }),
};

export default function ServicesPage() {
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "AI Services", path: "/services" },
    ]),
    // The six steps are on this page, in the "How we deliver" section below.
    howToJsonLd({
      name: "How Techsara delivers an AI engagement",
      description: "The six-step delivery method Techsara follows on AI engineering engagements.",
      steps: PROCESS_STEPS.map((step) => ({ name: step.title, text: step.text })),
    }),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <PageHero
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "AI Services", path: "/services" },
        ]}
        eyebrow="AI services"
        title="AI engineering, from first evaluation to production operations."
        lead="Fifteen services in three groups. Each one is delivered by senior engineers, tested against an evaluation you agree to, and built to run where your data has to stay."
        actions={
          <>
            <Link href="/book" className="btn btn-primary btn-lg">
              Book a consultation
              <ArrowRight size={16} />
            </Link>
            <Link href="/solutions" className="btn btn-ghost btn-lg">
              See engagement models
            </Link>
          </>
        }
        aside={<SystemDiagram />}
        asideSize="wide"
      />

      {SERVICE_GROUPS.map((group, index) => (
        <section
          key={group.id}
          className={`${index % 2 === 0 ? "surface-paper" : "surface-paper-deep"} section-tight`}
          aria-labelledby={`group-${group.id}`}
        >
          <div className={`container ${styles.group}`}>
            <div className={`${styles.groupHead} reveal`}>
              <p className={`num ${styles.groupIndex}`}>{String(index + 1).padStart(2, "0")}</p>
              <h2 id={`group-${group.id}`} className="h2">
                {group.label}
              </h2>
              <p className="lead">{group.description}</p>
            </div>
            <div className={`${styles.groupBody} reveal`}>
              <LinkRows
                columns={2}
                items={getServicesByGroup(group.id).map((service) => ({
                  href: `/services/${service.slug}`,
                  title: service.name,
                  text: service.summary,
                }))}
              />
            </div>
          </div>
        </section>
      ))}

      <DeploymentSection />
      <ProcessSection surface="surface-paper" />
      <ConsultationCta />
    </>
  );
}
