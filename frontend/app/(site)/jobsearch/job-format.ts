import type { PublicJob } from "@/lib/job-types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-03-04" -> "Mar 4, 2026". Returns the input unchanged if it is not an ISO date. */
export function formatJobDate(iso: string): string {
  if (!iso) return "";
  const [year, month, day] = iso.split("-");
  const monthIndex = Number(month) - 1;
  if (!year || monthIndex < 0 || monthIndex > 11 || !day) return iso;
  return `${MONTHS[monthIndex]} ${Number(day)}, ${year}`;
}

/** Roles are addressed by requirement number when there is one, otherwise by record id. */
export function jobHref(job: Pick<PublicJob, "jobRequirementName" | "id">): string {
  return `/jobsearch/${encodeURIComponent(job.jobRequirementName || job.id)}`;
}
