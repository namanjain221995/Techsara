"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "@/components/ui/icons";
import { APPLYABLE_STATUSES, type PublicJob } from "@/lib/job-types";
import ApplyModal from "../ApplyModal";
import { formatJobDate, jobHref } from "../job-format";

type Props = {
  job: PublicJob;
  /** Job description, already sanitized on the server. */
  descriptionHtml: string;
  recommended?: PublicJob[];
};

const isFullTime = (employmentType: string) => /^full[\s-]?time$/i.test(employmentType);

export default function JobDetailClient({ job, descriptionHtml, recommended = [] }: Props) {
  const [applyOpen, setApplyOpen] = useState(false);
  const canApply = APPLYABLE_STATUSES.includes(job.jobStatus);
  const summary = [job.location, job.workMode, job.employmentType].filter(Boolean).join(" · ");

  const details: { label: string; value: string }[] = [
    { label: "Requisition ID", value: job.jobRequirementName },
    { label: "Location", value: job.location },
    { label: "Work mode", value: job.workMode },
    { label: "Employment type", value: job.employmentType },
    { label: "Duration", value: isFullTime(job.employmentType) ? "" : job.duration },
    { label: "Experience", value: job.minimumExperience != null ? String(job.minimumExperience) : "" },
    { label: "Openings", value: job.numberOfOpenings > 0 ? String(job.numberOfOpenings) : "" },
    { label: "Client", value: job.clientName ?? "" },
    { label: "Posted", value: formatJobDate(job.postedDate) },
    { label: "Apply by", value: formatJobDate(job.submissionDeadline) },
    { label: "Required visa status", value: job.requiredVisaStatus.join(", ") },
  ].filter((row) => row.value);

  const applyButton = (
    <button type="button" className="btn btn-primary btn-lg" disabled={!canApply} onClick={() => setApplyOpen(true)}>
      {canApply ? "Apply for this role" : "Not accepting applications"}
      {canApply ? <ArrowRight size={16} /> : null}
    </button>
  );

  return (
    <>
      <section className="surface-ink jobs-hero" aria-labelledby="job-title">
        <div className="container jobs-hero-inner">
          <nav aria-label="Breadcrumb" className="jobs-crumbs">
            <Link href="/careers">Careers</Link>
            <span aria-hidden="true">/</span>
            <Link href="/jobsearch">Open roles</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{job.jobRequirementName || job.jobTitle}</span>
          </nav>
          <p className="eyebrow">{job.clientName ? job.clientName : "Open role"}</p>
          <h1 id="job-title" className="h1">
            {job.jobTitle}
          </h1>
          {summary ? <p className="lead">{summary}</p> : null}
          <div className="btn-row">
            {applyButton}
            <Link href="/jobsearch" className="btn btn-ghost btn-lg">
              All open roles
            </Link>
          </div>
          {canApply ? (
            <p className="jobs-hero-note">
              The application takes a few minutes. Have your resume ready as a PDF or Word file.
            </p>
          ) : null}
        </div>
      </section>

      <section className="surface-paper jobs-body" aria-label="Role description">
        <div className="container jdp-grid">
          <div className="jdp-main">
            {descriptionHtml ? (
              <>
                <h2 className="jdp-heading">Job description</h2>
                <div className="prose jdp-desc" dangerouslySetInnerHTML={{ __html: descriptionHtml }} />
              </>
            ) : null}

            {job.primarySkills.length ? (
              <>
                <h2 className="jdp-heading">Primary skills</h2>
                <ul className="jdp-skills">
                  {job.primarySkills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </>
            ) : null}

            <div className="jdp-apply">{applyButton}</div>
          </div>

          <aside className="jdp-side" aria-labelledby="job-details-title">
            <h2 id="job-details-title" className="label">
              Role details
            </h2>
            <dl className="jdp-info">
              {details.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {recommended.length ? (
        <section className="surface-paper-deep section-tight" aria-labelledby="similar-title">
          <div className="container">
            <p className="eyebrow">Similar roles</p>
            <h2 id="similar-title" className="h2 jdp-similar-title">
              Other roles with matching skills.
            </h2>
            <ul className="jobs-list">
              {recommended.map((role) => (
                <li className="job-row" key={role.id}>
                  <Link href={jobHref(role)} className="job-row-link">
                    <div className="job-row-main">
                      <p className="job-row-ref num">{role.jobRequirementName}</p>
                      <h3 className="job-row-title">{role.jobTitle}</h3>
                      <p className="job-row-facts">
                        {[role.location, role.workMode, role.employmentType].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                    <ul className="job-row-meta">
                      {role.primarySkills.slice(0, 3).map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                    <span className="job-row-cta">
                      View role
                      <ArrowRight size={15} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {applyOpen ? <ApplyModal job={job} onClose={() => setApplyOpen(false)} /> : null}
    </>
  );
}
