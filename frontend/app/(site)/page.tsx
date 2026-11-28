import type { Metadata } from "next";
import CandidateBand from "@/components/home/CandidateBand";
import Capabilities from "@/components/home/Capabilities";
import DeploymentSection from "@/components/home/DeploymentSection";
import EngagementModels from "@/components/home/EngagementModels";
import FactsStrip from "@/components/home/FactsStrip";
import Hero from "@/components/home/Hero";
import IndustriesTeaser from "@/components/home/IndustriesTeaser";
import RecruitingSection from "@/components/home/RecruitingSection";
import TechsaraPositioningSection from "@/components/home/TechsaraPositioningSection";
import TypicalSystems from "@/components/home/TypicalSystems";
import ConsultationCta from "@/components/sections/ConsultationCta";
import { breadcrumbJsonLd, homeOfferCatalogJsonLd, homePageJsonLd, jsonLdScript, pageOpenGraph, SITE } from "@/lib/seo";

const title = "IT Staffing, Recruiting & AI Solutions Company USA | Techsara";
const description =
  "Techsara is a US recruiting and staffing firm with an AI and technology practice: technology, healthcare and professional staffing, plus enterprise AI from strategy to deployment.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: pageOpenGraph({ title, description, path: "/" }),
  twitter: {
    card: "summary_large_image",
    title,
    description,
    site: SITE.twitter,
    creator: SITE.twitter,
    images: [SITE.ogImage],
  },
  other: {
    "geo.region": "US-TX",
    "geo.placename": "Frisco, Texas",
  },
};

export default function HomePage() {
  const jsonLd = [
    homePageJsonLd({ title, description }),
    homeOfferCatalogJsonLd(),
    breadcrumbJsonLd([{ name: "Home", path: "/" }]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <Hero />
      <FactsStrip />
      <TechsaraPositioningSection />
      <RecruitingSection />
      <EngagementModels />
      <Capabilities />
      <DeploymentSection />
      <TypicalSystems />
      <IndustriesTeaser />
      <CandidateBand />
      <ConsultationCta withForm />
    </>
  );
}
