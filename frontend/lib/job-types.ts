/**
 * Job types and constants that are safe to use in the browser.
 *
 * Kept apart from lib/jobs.ts on purpose: that module talks to Salesforce, and anything a
 * client component imports from it would drag the Salesforce client code into the browser
 * bundle. Nothing here imports server code.
 */

/** Full record. Mirrors the Salesforce "Job Requirement" object. Server-side only. */
export interface JobRequirement {
  /** Salesforce record id - used as the "Applied Job Requirement" id on apply. */
  id: string;
  /** Salesforce requirement number, e.g. "JR-00024". */
  jobRequirementName: string;
  externalJobId?: string;
  jobTitle: string;
  jobStatus: string;
  priority: string;
  /** YYYY-MM-DD - when the requirement was created/posted. */
  postedDate: string;
  /** YYYY-MM-DD - submission deadline. */
  submissionDeadline: string;
  location: string;
  workMode: string;
  employmentType: string;
  primarySkills: string[];
  jobDescription: string;
  duration: string;
  numberOfOpenings: number;
  rateType: string;
  requiredVisaStatus: string[];
  /** Public only when the requirement opts in (showClientNameOnWebsite). */
  clientName?: string;
  minimumExperience?: string | number | null;
  /** INTERNAL - never expose to the public. Stripped by toPublicJob(). */
  clientBillRate: string | number | null;
}

/** Public-safe shape sent to the browser (no internal bill rate). */
export type PublicJob = Omit<JobRequirement, "clientBillRate">;

/** Statuses that accept applications. */
export const APPLYABLE_STATUSES = ["Open", "New"];
