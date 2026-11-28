/**
 * Engagement models: one entry per /solutions/[slug] page.
 *
 * These describe how Techsara works with a client. The earlier copy on these pages was
 * largely generic and carried figures that could not be tied to Techsara (see
 * docs/content-trust-audit.md), so it has been rewritten around what each model includes.
 * No placement-speed promises, counts or rankings appear here.
 */

export type SolutionSlug = "talent" | "team" | "project" | "international";

export type Solution = {
  slug: SolutionSlug;
  name: string;
  /** One-word handle used in the comparison table and navigation. */
  shortName: string;
  /** What the model is, in a phrase. */
  model: string;
  summary: string;
  headline: string;
  intro: string;
  whoFor: string[];
  youGet: string[];
  /** Typical engagement structure, as label/value rows. */
  structure: { label: string; value: string }[];
  /** Who is accountable for what. */
  ownership: { you: string; techsara: string };
  onboarding: { title: string; desc: string }[];
  timeZones: string;
  security: string[];
  faqs: { question: string; answer: string }[];
  /** Row in the "which model fits" comparison. */
  comparison: { need: string; provide: string; keep: string };
  metaTitle: string;
  metaDescription: string;
};

export const SOLUTIONS: Solution[] = [
  {
    slug: "talent",
    name: "Talent Solutions",
    shortName: "Talent",
    model: "Individual professionals who join your team",
    summary: "Contract, contract-to-hire and direct-hire professionals, screened before you interview.",
    headline: "The person you need, screened before you spend an interview on them.",
    intro:
      "Talent Solutions is our recruiting and staffing service. We place individual professionals on your team: technology roles such as AI, data, cloud and software engineering, and healthcare and other professional roles. We screen before you meet anyone, and for contract roles we handle employment and onboarding paperwork so the person can start contributing.",
    whoFor: [
      "Hiring managers with an open role that is holding up a plan.",
      "Teams that need a specialist skill for a defined period.",
      "Talent acquisition teams that want a screen they can rely on, or help running the process.",
    ],
    youGet: [
      "A short list of candidates matched to the role, your environment and seniority.",
      "Skills screening and reference checks completed before your interviews.",
      "Contract, contract-to-hire or direct-hire terms.",
      "Employment, payroll and onboarding paperwork handled by Techsara for contract engagements.",
      "A named Techsara contact for the length of the engagement.",
    ],
    structure: [
      { label: "Engagement types", value: "Contract, contract-to-hire and direct hire." },
      { label: "Who directs the work", value: "Your managers. The person joins your team and your rituals." },
      { label: "Employment", value: "Contract staff are employed by Techsara on W-2. Direct hires join your payroll." },
      { label: "Changing scope", value: "Add, extend or end roles as the work changes." },
    ],
    ownership: {
      you: "Priorities, architecture and delivery.",
      techsara: "Finding the right person, employing them where applicable, and supporting them in the role.",
    },
    onboarding: [
      { title: "Scope the role", desc: "We learn the role, your team and the outcome you are hiring for." },
      { title: "Source and screen", desc: "We search our network and the market, and vet each candidate." },
      { title: "Interview and select", desc: "You meet a short list of pre-qualified candidates and choose." },
      { title: "Onboard and support", desc: "We handle the paperwork and stay close through the engagement." },
    ],
    timeZones:
      "People we place work the hours your team works. Any offshore placement is agreed with an explicit overlap window before it starts.",
    security: [
      "People we place follow your access, device and data-handling policies.",
      "Confidentiality and IP assignment are part of the engagement paperwork.",
      "We complete the screening steps your onboarding policy requires before a start date.",
    ],
    faqs: [
      {
        question: "Which roles do you place?",
        answer:
          "Technology roles, including AI and ML engineers, data engineers and data scientists, MLOps and platform engineers, cloud architects and software engineers. We also recruit for healthcare employers and for professional, operations and support roles outside technology.",
      },
      {
        question: "Can a contractor become a full-time employee?",
        answer:
          "Yes. Contract-to-hire terms are agreed at the start, so both sides know how and when a conversion can happen.",
      },
      {
        question: "How quickly can someone start?",
        answer:
          "It depends on the role, the seniority and your interview process. After the scoping call we give you a realistic timeline for that specific search rather than a general promise.",
      },
    ],
    comparison: {
      need: "A specific skill or an extra person on an existing team.",
      provide: "Screened individuals on contract, contract-to-hire or direct-hire terms.",
      keep: "Day-to-day direction and delivery ownership.",
    },
    metaTitle: "IT, Healthcare and Professional Staffing | Techsara",
    metaDescription:
      "Techsara recruits and places screened technology, healthcare and professional talent with US employers on contract, contract-to-hire and direct-hire terms.",
  },
  {
    slug: "team",
    name: "Team Solutions",
    shortName: "Team",
    model: "A dedicated team that works to your roadmap",
    summary: "A managed engineering team, employed by Techsara, working inside your backlog and rituals.",
    headline: "A dedicated engineering team, without the hiring and retention overhead.",
    intro:
      "Team Solutions gives you a managed group of engineers, assembled and employed by Techsara, that works inside your backlog and ceremonies. You keep strategic control. We handle recruitment, retention and day-to-day people management.",
    whoFor: [
      "Product and engineering leaders who need durable capacity, not individual contractors.",
      "Organizations starting an AI or platform initiative without the team to staff it.",
      "Teams that want one accountable partner for both delivery and staffing.",
    ],
    youGet: [
      "A team shaped to the initiative: data, ML, platform, application and QA skills as needed.",
      "A Techsara delivery lead as a single point of accountability.",
      "Shared backlog, stand-ups and reviews with your in-house team.",
      "The ability to grow or reduce the team as priorities change.",
      "Continuity: if someone leaves, replacing them is our responsibility.",
    ],
    structure: [
      { label: "Team shape", value: "A delivery lead plus engineers across the disciplines the initiative needs." },
      { label: "Who sets priorities", value: "Your product and engineering leaders." },
      { label: "Who manages the team", value: "Techsara, including hiring, performance and retention." },
      { label: "Changing size", value: "Ramp up or down with notice agreed in the engagement terms." },
    ],
    ownership: {
      you: "Roadmap, priorities and product decisions.",
      techsara: "Team composition, people management and delivery against the agreed plan.",
    },
    onboarding: [
      { title: "Define the team", desc: "We map the roles, skills and capacity the initiative needs." },
      { title: "Assemble", desc: "We staff the team and set it up in your tools and environments." },
      { title: "Run together", desc: "Shared stand-ups, backlog and reviews keep delivery aligned." },
      { title: "Adjust", desc: "We change the team's size and mix as the roadmap moves." },
    ],
    timeZones:
      "Onshore and offshore engineers collaborate across time zones, with an agreed overlap with your working day for stand-ups, reviews and handoffs.",
    security: [
      "The team works in your repositories and environments, under your access controls.",
      "Access is granted per role and removed when someone rolls off.",
      "Confidentiality and IP assignment cover every team member.",
    ],
    faqs: [
      {
        question: "How is this different from hiring contractors?",
        answer:
          "With contractors you manage each person. With a dedicated team, Techsara manages the people and is accountable for the team's delivery, while you set the priorities.",
      },
      {
        question: "Can the team work with our existing engineers?",
        answer:
          "Yes. That is the usual arrangement. The team joins your ceremonies and works from the same backlog as your in-house engineers.",
      },
      {
        question: "What happens when the initiative ends?",
        answer:
          "We plan the handover with you: documentation, knowledge transfer and, if you want it, a smaller team that stays on for support.",
      },
    ],
    comparison: {
      need: "Ongoing capacity for a product or platform, beyond a single hire.",
      provide: "A managed team with a delivery lead, employed and supported by Techsara.",
      keep: "Roadmap and priorities.",
    },
    metaTitle: "Dedicated Engineering Teams | Techsara",
    metaDescription:
      "Techsara assembles and manages dedicated AI, data and software engineering teams that work inside your backlog, with one accountable delivery lead.",
  },
  {
    slug: "project",
    name: "Project Solutions",
    shortName: "Project",
    model: "Fixed-scope delivery, owned end to end",
    summary: "A defined outcome delivered to an agreed scope, acceptance criteria and timeline.",
    headline: "A defined outcome, delivered to an agreed scope and timeline.",
    intro:
      "Project Solutions is for work with a clear finish line. We agree the scope, acceptance criteria and timeline with you, then take responsibility for delivery from discovery through handover.",
    whoFor: [
      "Leaders with a specific system to build and no spare team to build it.",
      "Organizations that want a fixed commitment rather than open-ended capacity.",
      "Teams moving an AI proof of concept into production.",
    ],
    youGet: [
      "A written scope with acceptance criteria agreed before build starts.",
      "A delivery team led by a senior engineer.",
      "Working software in your environment, not a slide deck.",
      "Evaluation and test evidence for what was built.",
      "Code, infrastructure definitions, runbooks and knowledge transfer at handover.",
    ],
    structure: [
      { label: "Scope", value: "Fixed, with a change process for anything new." },
      { label: "Who owns delivery", value: "Techsara. You own acceptance." },
      { label: "Checkpoints", value: "A demo at the end of each iteration and an evaluation gate before anything ships." },
      { label: "Handover", value: "Everything needed for your team to run and extend the system." },
    ],
    ownership: {
      you: "The business outcome, acceptance and access to the people and data the project needs.",
      techsara: "Planning, engineering, quality and delivery to the agreed scope.",
    },
    onboarding: [
      { title: "Discovery", desc: "We define the problem, the constraints and what done means." },
      { title: "Scope and plan", desc: "We write the scope, acceptance criteria and timeline for your sign-off." },
      { title: "Build and review", desc: "Short iterations, each ending in a demo and a check against the criteria." },
      { title: "Deploy and hand over", desc: "We ship to production and transfer the system to your team." },
    ],
    timeZones:
      "A senior lead is available in your working hours. Engineering continues across time zones, with handoffs documented at the end of each day.",
    security: [
      "We build in your cloud accounts or on your infrastructure wherever possible.",
      "A security and governance review is a planned step before production, not an afterthought.",
      "Production data stays in your environment unless you agree otherwise in writing.",
    ],
    faqs: [
      {
        question: "What if requirements change during the project?",
        answer:
          "They often do. Changes go through a simple change process so you can see the effect on scope, timeline and cost before deciding.",
      },
      {
        question: "Do you take on projects that are only partly defined?",
        answer:
          "Yes, by starting with a short discovery phase. Its output is a scope both sides can commit to. If discovery shows the project should not go ahead, we will say so.",
      },
      {
        question: "Who supports the system after launch?",
        answer:
          "Your team, after a structured handover. If you would rather we stay involved, a team or support arrangement can follow the project.",
      },
    ],
    comparison: {
      need: "A specific system or outcome with a clear finish line.",
      provide: "A delivery team that owns scope, quality and timeline.",
      keep: "Acceptance and the business outcome.",
    },
    metaTitle: "Fixed-Scope AI and Software Project Delivery | Techsara",
    metaDescription:
      "Techsara delivers AI and software projects to an agreed scope, acceptance criteria and timeline, from discovery through production deployment and handover.",
  },
  {
    slug: "international",
    name: "International Talent Solutions",
    shortName: "International",
    model: "Global talent, with employment and immigration handled",
    summary: "Onshore and offshore engineers, with sponsorship and employment paperwork managed by Techsara.",
    headline: "Specialist engineers from a wider talent pool, with the paperwork handled.",
    intro:
      "International Talent Solutions connects US companies with onshore and offshore engineers. Techsara manages employment, visa sponsorship for eligible candidates and the coordination a distributed team needs.",
    whoFor: [
      "US companies that cannot find a specialist skill locally.",
      "Teams that want offshore capacity with a US-based point of accountability.",
      "Organizations that do not want to build their own immigration and global HR function.",
    ],
    youGet: [
      "Onshore and offshore engineers matched to your stack.",
      "Visa sponsorship and immigration coordination for eligible candidates, including H-1B, F-1 OPT and CPT.",
      "W-2 employment of onshore consultants by Techsara.",
      "Guidance on which roles suit onshore, offshore or a mix of both.",
      "Ongoing support for the engineer and for your managers.",
    ],
    structure: [
      { label: "Where engineers are", value: "In the United States, or with our delivery teams in Ahmedabad and Noida, India." },
      { label: "Employment", value: "Engineers are employed by Techsara. You engage Techsara, not each individual." },
      { label: "Sponsorship", value: "Handled by Techsara for eligible candidates we place." },
      { label: "Who directs the work", value: "Your managers, or a Techsara lead under a team engagement." },
    ],
    ownership: {
      you: "The work itself and day-to-day direction.",
      techsara: "Employment, sponsorship, onboarding and continuity.",
    },
    onboarding: [
      { title: "Assess the need", desc: "We define the roles and whether onshore, offshore or a mix fits." },
      { title: "Source", desc: "We match engineers from our onshore and offshore network." },
      { title: "Sponsor and onboard", desc: "We handle employment, sponsorship where it applies and onboarding." },
      { title: "Support", desc: "We stay involved with the engineer and your managers through the engagement." },
    ],
    timeZones:
      "Offshore engineers in India agree an overlap window with your US working day. Onshore engineers work your team's hours.",
    security: [
      "The same access, device and data-handling policies apply wherever an engineer sits.",
      "Data residency requirements are settled before any offshore access is granted.",
      "Confidentiality and IP assignment cover every engineer.",
    ],
    faqs: [
      {
        question: "Do you provide immigration legal advice?",
        answer:
          "No. We manage sponsorship and employment for the engineers we place. Questions about your own company's immigration obligations should go to your counsel.",
      },
      {
        question: "Can we combine onshore and offshore engineers?",
        answer:
          "Yes. A common arrangement is a lead onshore with additional engineers offshore, sharing an agreed overlap window each day.",
      },
      {
        question: "Where are your offshore teams?",
        answer: "Our delivery teams in India are in Ahmedabad and Noida.",
      },
    ],
    comparison: {
      need: "Specialist skills that are hard to hire locally, or offshore capacity.",
      provide: "Onshore and offshore engineers, with employment and sponsorship handled.",
      keep: "Direction of the work.",
    },
    metaTitle: "International Talent Solutions | Techsara",
    metaDescription:
      "Techsara connects US companies with onshore and offshore engineers and manages employment, visa sponsorship for eligible candidates and onboarding.",
  },
];

export function getSolution(slug: string): Solution | undefined {
  return SOLUTIONS.find((solution) => solution.slug === slug);
}

export const SOLUTION_SLUGS: string[] = SOLUTIONS.map((solution) => solution.slug);
