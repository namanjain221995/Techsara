"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "@/components/ui/icons";
import { APPLYABLE_STATUSES, type PublicJob } from "@/lib/job-types";
import { formatJobDate, jobHref } from "./job-format";

const PAGE_SIZE = 10;

/** Count occurrences of a key across all jobs (for facet labels). Skips blanks. */
function countBy(jobs: PublicJob[], pick: (job: PublicJob) => string): Record<string, number> {
  const out: Record<string, number> = {};
  for (const job of jobs) {
    const key = pick(job);
    if (!key) continue;
    out[key] = (out[key] ?? 0) + 1;
  }
  return out;
}

type SortField = "postedDate" | "jobTitle";
type SortDir = "asc" | "desc";

const isHighPriority = (priority: string) => priority === "Urgent" || priority === "Critical" || priority === "High";

function JobRow({ job }: { job: PublicJob }) {
  const facts = [job.location, job.workMode, job.employmentType, job.duration].filter(Boolean);
  return (
    <li className="job-row">
      <Link href={jobHref(job)} className="job-row-link">
        <div className="job-row-main">
          <p className="job-row-ref num">
            {job.jobRequirementName}
            {isHighPriority(job.priority) ? <span className="job-flag">{job.priority} priority</span> : null}
          </p>
          <h3 className="job-row-title">{job.jobTitle}</h3>
          {job.clientName ? <p className="job-row-client">{job.clientName}</p> : null}
          {facts.length ? <p className="job-row-facts">{facts.join(" · ")}</p> : null}
        </div>
        <ul className="job-row-meta">
          {job.numberOfOpenings > 1 ? <li>{job.numberOfOpenings} openings</li> : null}
          {job.requiredVisaStatus.length ? <li>{job.requiredVisaStatus.join(", ")}</li> : null}
          {job.postedDate ? <li>Posted {formatJobDate(job.postedDate)}</li> : null}
          {job.submissionDeadline ? <li>Apply by {formatJobDate(job.submissionDeadline)}</li> : null}
        </ul>
        <span className="job-row-cta">
          View role
          <ArrowRight size={15} />
        </span>
      </Link>
    </li>
  );
}

export default function JobSearchClient({ jobs }: { jobs: PublicJob[] }) {
  const [keyword, setKeyword] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [employmentTypes, setEmploymentTypes] = useState<Set<string>>(new Set());
  const [locations, setLocations] = useState<Set<string>>(new Set());
  const [modes, setModes] = useState<Set<string>>(new Set());
  const [sortField, setSortField] = useState<SortField>("postedDate");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  // The list grows as the reader scrolls; this is how many roles are rendered.
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const loaderRef = useRef<HTMLDivElement>(null);
  const [showAllLocations, setShowAllLocations] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Facet counts come from the full set (mirrors the Salesforce filter params).
  const employmentCounts = useMemo(() => countBy(jobs, (job) => job.employmentType), [jobs]);
  const locationCounts = useMemo(() => countBy(jobs, (job) => job.location), [jobs]);
  const modeCounts = useMemo(() => countBy(jobs, (job) => job.workMode), [jobs]);

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    const loc = locationQuery.trim().toLowerCase();
    const list = jobs.filter((job) => {
      if (employmentTypes.size && !employmentTypes.has(job.employmentType)) return false;
      if (locations.size && !locations.has(job.location)) return false;
      if (modes.size && !modes.has(job.workMode)) return false;
      if (loc && !job.location.toLowerCase().includes(loc)) return false;
      if (kw) {
        const haystack = [job.jobTitle, job.jobRequirementName, ...job.primarySkills].join(" ").toLowerCase();
        if (!haystack.includes(kw)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      const cmp =
        sortField === "jobTitle" ? a.jobTitle.localeCompare(b.jobTitle) : a.postedDate.localeCompare(b.postedDate);
      return sortDir === "asc" ? cmp : -cmp;
    });
    return list;
  }, [jobs, keyword, locationQuery, employmentTypes, locations, modes, sortField, sortDir]);

  // Any filter or sort change starts again from the first batch.
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [keyword, locationQuery, employmentTypes, locations, modes, sortField, sortDir]);

  const pageJobs = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  // Reveal the next batch when the sentinel nears the viewport.
  useEffect(() => {
    if (!hasMore) return;
    const el = loaderRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setVisibleCount((count) => Math.min(count + PAGE_SIZE, filtered.length));
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, visibleCount, filtered.length]);

  const openCount = jobs.filter((job) => APPLYABLE_STATUSES.includes(job.jobStatus)).length;
  const locationCount = Object.keys(locationCounts).length;

  function toggle(set: Set<string>, setter: (next: Set<string>) => void, value: string) {
    const next = new Set(set);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    setter(next);
  }

  function clearAll() {
    setKeyword("");
    setLocationQuery("");
    setEmploymentTypes(new Set());
    setLocations(new Set());
    setModes(new Set());
  }

  const activeFilterCount =
    (keyword ? 1 : 0) + (locationQuery ? 1 : 0) + employmentTypes.size + locations.size + modes.size;
  const hasFilters = activeFilterCount > 0;

  const locationEntries = Object.entries(locationCounts).sort((a, b) => b[1] - a[1]);
  const visibleLocations = showAllLocations ? locationEntries : locationEntries.slice(0, 6);

  return (
    <>
      <section className="surface-ink jobs-hero" aria-labelledby="jobs-title">
        <div className="container jobs-hero-inner">
          <nav aria-label="Breadcrumb" className="jobs-crumbs">
            <Link href="/careers">Careers</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Open roles</span>
          </nav>
          <p className="eyebrow">Open roles</p>
          <h1 id="jobs-title" className="h1">
            Find your next role.
          </h1>
          <p className="lead">
            Every role here is a live requirement. Apply in a few minutes; our recruiters review each application and
            contact you about next steps.
          </p>

          <div className="jobs-search" role="search">
            <label className="jobs-search-field">
              <span className="sr-only">Search by keyword, title or skill</span>
              <input
                type="search"
                placeholder="Keyword, title or skill"
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
              />
            </label>
            <label className="jobs-search-field">
              <span className="sr-only">Search by location</span>
              <input
                type="search"
                placeholder="Location"
                value={locationQuery}
                onChange={(event) => setLocationQuery(event.target.value)}
              />
            </label>
          </div>

          {/* Live counts from the job data, not marketing figures. */}
          <dl className="jobs-counts">
            <div>
              <dt>Open now</dt>
              <dd className="num">{openCount}</dd>
            </div>
            <div>
              <dt>Locations</dt>
              <dd className="num">{locationCount}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="surface-paper jobs-body" id="positions" aria-label="Open positions">
        <div className="container jobs-layout">
          <button
            type="button"
            className="jobs-filter-toggle"
            aria-expanded={filtersOpen}
            aria-controls="jobs-filters"
            onClick={() => setFiltersOpen((open) => !open)}
          >
            <span>Filters{activeFilterCount ? ` (${activeFilterCount})` : ""}</span>
            <ChevronDown size={16} />
          </button>

          <aside id="jobs-filters" className={`jobs-sidebar${filtersOpen ? " is-open" : ""}`} aria-label="Filter roles">
            <div className="jobs-sidebar-head">
              <h2>Filters</h2>
              {hasFilters ? (
                <button type="button" className="jobs-clear" onClick={clearAll}>
                  Clear all
                </button>
              ) : null}
            </div>

            <FacetGroup
              title="Employment type"
              entries={Object.entries(employmentCounts).sort((a, b) => b[1] - a[1])}
              selected={employmentTypes}
              onToggle={(value) => toggle(employmentTypes, setEmploymentTypes, value)}
            />
            <FacetGroup
              title="Work mode"
              entries={Object.entries(modeCounts).sort((a, b) => b[1] - a[1])}
              selected={modes}
              onToggle={(value) => toggle(modes, setModes, value)}
            />
            <FacetGroup
              title="Location"
              entries={visibleLocations}
              selected={locations}
              onToggle={(value) => toggle(locations, setLocations, value)}
            >
              {locationEntries.length > 6 ? (
                <button type="button" className="facet-more" onClick={() => setShowAllLocations((show) => !show)}>
                  {showAllLocations ? "Show fewer" : `See all ${locationEntries.length} locations`}
                </button>
              ) : null}
            </FacetGroup>
          </aside>

          <div className="jobs-results">
            <div className="jobs-results-bar">
              <p className="jobs-results-count" role="status" aria-live="polite">
                {jobs.length === 0 ? (
                  "No open roles"
                ) : filtered.length === 0 ? (
                  "No matching roles"
                ) : (
                  <>
                    Showing <strong>{pageJobs.length}</strong> of {filtered.length} roles
                  </>
                )}
              </p>
              <div className="jobs-sort">
                <label>
                  <span>Sort by</span>
                  <select value={sortField} onChange={(event) => setSortField(event.target.value as SortField)}>
                    <option value="postedDate">Posting date</option>
                    <option value="jobTitle">Job title</option>
                  </select>
                </label>
                <label>
                  <span className="sr-only">Sort direction</span>
                  <select value={sortDir} onChange={(event) => setSortDir(event.target.value as SortDir)}>
                    <option value="desc">Newest first</option>
                    <option value="asc">Oldest first</option>
                  </select>
                </label>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="jobs-empty">
                <h3>{jobs.length === 0 ? "There are no open roles right now." : "No roles match those filters."}</h3>
                <p>
                  {jobs.length === 0
                    ? "New requirements are added as they open. You can also send us your details and we will keep them on file."
                    : "Try removing a filter or searching for a broader term."}
                </p>
                {jobs.length === 0 ? (
                  <Link href="/contact" className="btn btn-ghost">
                    Contact the team
                  </Link>
                ) : (
                  <button type="button" className="btn btn-ghost" onClick={clearAll}>
                    Clear filters
                  </button>
                )}
              </div>
            ) : (
              <ul className="jobs-list">
                {pageJobs.map((job) => (
                  <JobRow job={job} key={job.id} />
                ))}
              </ul>
            )}

            {hasMore ? (
              <div ref={loaderRef} className="jobs-loader">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setVisibleCount((count) => Math.min(count + PAGE_SIZE, filtered.length))}
                >
                  Show more roles
                </button>
              </div>
            ) : filtered.length > PAGE_SIZE ? (
              <p className="jobs-end">That is all {filtered.length} roles.</p>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}

function FacetGroup({
  title,
  entries,
  selected,
  onToggle,
  children,
}: {
  title: string;
  entries: [string, number][];
  selected: Set<string>;
  onToggle: (value: string) => void;
  children?: React.ReactNode;
}) {
  if (entries.length === 0) return null;
  return (
    <fieldset className="facet">
      <legend className="facet-title">{title}</legend>
      <ul className="facet-list">
        {entries.map(([value, count]) => (
          <li key={value}>
            <label className="facet-item">
              <input type="checkbox" checked={selected.has(value)} onChange={() => onToggle(value)} />
              <span className="facet-name">{value}</span>
              <span className="facet-count num">{count}</span>
            </label>
          </li>
        ))}
      </ul>
      {children}
    </fieldset>
  );
}
