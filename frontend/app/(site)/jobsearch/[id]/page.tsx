import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { APPLYABLE_STATUSES, getJobByRef, getPublicJobs, toPublicJob, type PublicJob } from "@/lib/jobs";
import { sanitizeAuthoredHtml, stripImages } from "@/lib/sanitize-html";
import { absoluteUrl, breadcrumbJsonLd, jobPostingJsonLd, jsonLdScript, pageOpenGraph } from "@/lib/seo";
import JobDetailClient from "./JobDetailClient";
import "../jobs.css";

// Roles come live from Salesforce on every request, never from a build-time snapshot.
export const dynamic = "force-dynamic";

type Props = { params: { id: string } };

/** Other published jobs that share the most primary skills with the current one. */
function getRecommended(current: PublicJob, all: PublicJob[], limit = 4): PublicJob[] {
  const wanted = new Set(current.primarySkills.map((skill) => skill.toLowerCase()));
  if (wanted.size === 0) return [];
  return all
    .filter((job) => job.id !== current.id)
    .map((job) => ({
      job,
      score: job.primarySkills.filter((skill) => wanted.has(skill.toLowerCase())).length,
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.job);
}

const plainText = (html: string) =>
  html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = await getJobByRef(decodeURIComponent(params.id));
  if (!job) return { title: { absolute: "Role Not Found | Techsara" } };
  const title = `${job.jobTitle} | Careers at Techsara`;
  const description = (plainText(job.jobDescription || "") || `Apply for ${job.jobTitle} at Techsara.`).slice(0, 160);
  const path = `/jobsearch/${params.id}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: pageOpenGraph({ title, description, path }),
  };
}

export default async function JobDetailPage({ params }: Props) {
  const job = await getJobByRef(decodeURIComponent(params.id));
  if (!job) notFound();

  const publicJob = toPublicJob(job);
  const path = `/jobsearch/${params.id}`;
  const descriptionHtml = stripImages(sanitizeAuthoredHtml((job.jobDescription || "").trim()));
  const recommended = getRecommended(publicJob, await getPublicJobs());

  const jsonLd: unknown[] = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Careers", path: "/careers" },
      { name: "Open roles", path: "/jobsearch" },
      { name: job.jobTitle, path },
    ]),
  ];
  // Only a role that is open, dated and described is advertised to search engines.
  if (APPLYABLE_STATUSES.includes(job.jobStatus) && job.postedDate && descriptionHtml) {
    jsonLd.push(
      jobPostingJsonLd({
        title: job.jobTitle,
        descriptionHtml,
        datePosted: job.postedDate,
        validThrough: job.submissionDeadline || undefined,
        employmentType: job.employmentType,
        location: job.location,
        workMode: job.workMode,
        identifier: job.jobRequirementName || job.id,
        url: absoluteUrl(path),
      }),
    );
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <JobDetailClient
        job={{ ...publicJob, jobDescription: "" }}
        descriptionHtml={descriptionHtml}
        recommended={recommended}
      />
    </>
  );
}
