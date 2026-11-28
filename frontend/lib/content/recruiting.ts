/**
 * Recruiting and staffing: the core of the business.
 *
 * The four practice areas are the company's own categories, taken from the topics it
 * asks visitors to choose between on the contact and booking forms. Descriptions say what
 * each area is and nothing more: no placement counts, fill rates or time-to-hire figures,
 * because none are documented.
 */

export type RecruitingArea = { title: string; desc: string };

export const RECRUITING_AREAS: RecruitingArea[] = [
  {
    title: "IT staffing",
    desc: "Software, data, cloud, AI and infrastructure professionals, from individual specialists to whole teams.",
  },
  {
    title: "Healthcare recruitment",
    desc: "Recruitment for healthcare employers and the roles their teams depend on.",
  },
  {
    title: "Non-IT staffing and recruitment",
    desc: "Professional, operations and support roles outside technology.",
  },
  {
    title: "Recruitment process outsourcing",
    desc: "We run part or all of your hiring process as an extension of your own talent team.",
  },
];

/** The terms a placement can be made on. */
export const HIRING_TERMS = ["Contract", "Contract-to-hire", "Direct hire", "International talent with sponsorship"];

/** How a search runs, from the first conversation to a start date. */
export const SEARCH_STEPS: RecruitingArea[] = [
  { title: "Role brief", desc: "We learn the role, the team and what a good hire looks like to you." },
  { title: "Source", desc: "We search our network and the market for people who fit." },
  { title: "Screen", desc: "We check skills and references before you spend time interviewing." },
  { title: "Place and support", desc: "You choose. We handle the paperwork and stay in touch after the start." },
];
