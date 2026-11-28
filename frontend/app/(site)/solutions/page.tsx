import type { Metadata } from "next";
import Link from "next/link";
import EngagementModels from "@/components/home/EngagementModels";
import RecruitingSection from "@/components/home/RecruitingSection";
import ConsultationCta from "@/components/sections/ConsultationCta";
import PageHero from "@/components/sections/PageHero";
import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import { LinkRows } from "@/components/ui/blocks";
import { ArrowRight } from "@/components/ui/icons";
import { PHOTOS } from "@/lib/content/photos";
import { SOLUTIONS } from "@/lib/content/solutions";
import { breadcrumbJsonLd, jsonLdScript, pageOpenGraph } from "@/lib/seo";

const title = "Recruiting, IT Staffing & Dedicated Teams | Techsara";
const description =
  "Recruiting and staffing from Techsara: technology, healthcare and professional talent, dedicated teams, project delivery and international talent for US employers.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/solutions" },
  openGraph: pageOpenGraph({ title, description, path: "/solutions" }),
};

/** A plain-language starting point for each model, shown under the comparison table. */
const STARTING_POINTS: Record<string, string> = {
  talent: "You have the team and need one more specialist",
  team: "You have the roadmap but not the people",
  project: "You know the outcome and want it delivered",
  international: "The skills you need are hard to hire locally",
};

export default function SolutionsPage() {
  const jsonLd = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Staffing", path: "/solutions" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <PageHero
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Staffing", path: "/solutions" },
        ]}
        eyebrow="Recruiting and staffing"
        title="Talent, teams and delivered projects."
        lead="We recruit for technology, healthcare and professional roles, and offer four ways to engage. Start with the one that matches how much of the work you want us to own, and change it as your needs do."
        actions={
          <>
            <Link href="/book" className="btn btn-primary btn-lg">
              Book a consultation
              <ArrowRight size={16} />
            </Link>
            <Link href="/jobsearch" className="btn btn-ghost btn-lg">
              Looking for a role?
            </Link>
          </>
        }
        aside={<Photo photo={PHOTOS.colleagues} ratio="4 / 3" entrance="load" sizes="(min-width: 64rem) 36vw, 92vw" />}
      />

      <RecruitingSection primary={{ label: "Book a consultation", href: "/book" }} />

      <EngagementModels />

      <section className="surface-paper-deep section" aria-labelledby="choose-title">
        <div className="container">
          <SectionHeading
            id="choose-title"
            eyebrow="Where to start"
            title="Pick the sentence that sounds like you."
            lead="If more than one applies, that is normal. Many clients begin with one engineer or a project and move to a dedicated team."
          />
          <LinkRows
            columns={2}
            items={SOLUTIONS.map((solution) => ({
              href: `/solutions/${solution.slug}`,
              kicker: STARTING_POINTS[solution.slug],
              title: solution.name,
              text: solution.summary,
            }))}
          />
        </div>
      </section>

      <ConsultationCta title="Tell us what you need to staff or deliver." />
    </>
  );
}
