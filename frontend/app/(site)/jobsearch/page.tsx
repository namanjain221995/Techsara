import type { Metadata } from "next";
import { getPublicJobs } from "@/lib/jobs";
import { breadcrumbJsonLd, jsonLdScript, pageOpenGraph } from "@/lib/seo";
import JobSearchClient from "./JobSearchClient";
import "./jobs.css";

const title = "Open Roles | Careers at Techsara";
const description =
  "Browse open roles at Techsara: AI, ML, cloud, data and software engineering positions with Techsara and its clients. Apply in a few minutes and a recruiter will contact you about next steps.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/jobsearch" },
  openGraph: pageOpenGraph({ title, description, path: "/jobsearch" }),
};

// Roles come live from Salesforce on every request, never from a build-time snapshot.
export const dynamic = "force-dynamic";

export default async function JobSearchPage() {
  const jsonLd = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Careers", path: "/careers" },
    { name: "Open roles", path: "/jobsearch" },
  ]);

  // Fetched on the server; internal fields are stripped before anything reaches the browser.
  // Descriptions are not needed in the list, so they are dropped to keep the payload small.
  const jobs = (await getPublicJobs()).map((job) => ({ ...job, jobDescription: "" }));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <JobSearchClient jobs={jobs} />
    </>
  );
}
