/**
 * JOB REQUIREMENT DATA LAYER
 * ──────────────────────────
 * Single source of truth for job openings shown on /jobsearch.
 *
 * SOURCE: when Salesforce env vars are configured (.env.local), jobs are fetched
 * live from the Salesforce "Job Requirements" Apex REST API (see lib/salesforce.ts).
 * Otherwise - or if the API call fails - we fall back to MOCK_JOBS so local dev
 * never hard-breaks. The Salesforce team can post / edit / delete / extend jobs in
 * Salesforce and they flow straight through here; no front-end change needed.
 *
 * The string-typed enum-ish fields (jobStatus, priority, workMode, employmentType,
 * rateType) are intentionally plain `string` - Salesforce is the source of truth and
 * may add picklist values; facets derive their options from the data at runtime.
 *
 * SECURITY: `clientBillRate` (and any other internal field) is INTERNAL margin data.
 * It lives on JobRequirement (server-side) but is stripped by `toPublicJob()` before
 * anythingis aches the browser. Never pass a raw JobRequirement to a client component.
 */

// This module reads from Salesforce and must never be bundled for the browser. Client
// components take their types and constants from lib/job-types.ts instead.
import "server-only";
import { fetchSalesforceJobs, isSalesforceConfigured } from "@/lib/salesforce";
import type { JobRequirement, PublicJob } from "@/lib/job-types";

export { APPLYABLE_STATUSES } from "@/lib/job-types";
export type { JobRequirement, PublicJob } from "@/lib/job-types";

/** Strip internal-only fields before sending a job to the browser. */
export function toPublicJob(job: JobRequirement): PublicJob {
  const { clientBillRate: _clientBillRate, ...pub } = job;
  return pub;
}

/** All job requirements - live from Salesforce, or empty if unavailable. */
export async function getJobs(): Promise<JobRequirement[]> {
  if (isSalesforceConfigured()) {
    try {
      return await fetchSalesforceJobs();
    } catch (err) {
      console.error("[jobs] Salesforce fetch failed:", err);
      return [];
    }
  }
  return [];
}

/** Public-safe list for client rendering (no clientBillRate). */
export async function getPublicJobs(): Promise<PublicJob[]> {
  const jobs = await getJobs();
  return jobs.map(toPublicJob);
}

export async function getJobById(id: string): Promise<JobRequirement | null> {
  const jobs = await getJobs();
  return jobs.find((j) => j.id === id) ?? null;
}

/** Look up a job by its Salesforce id OR its requirement number (e.g. "JR-00074"). */
export async function getJobByRef(ref: string): Promise<JobRequirement | null> {
  const jobs = await getJobs();
  return jobs.find((j) => j.id === ref || j.jobRequirementName === ref) ?? null;
}
