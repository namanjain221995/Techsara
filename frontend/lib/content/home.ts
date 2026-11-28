/**
 * Homepage content that is not owned by another module.
 */

export type SystemPattern = {
  title: string;
  runs: string;
  problem: string;
  build: string;
  measured: string;
  services: string[];
};

/**
 * Representative systems. These are patterns of work, not client case studies: no approved
 * case study exists in the repository, so nothing here names a customer or reports a result.
 * "Measured by" lists what an engagement would track, not what was achieved.
 */
export const SYSTEM_PATTERNS: SystemPattern[] = [
  {
    title: "Knowledge assistant over internal documents",
    runs: "Cloud or on-premise",
    problem:
      "Staff lose time searching policies, contracts and engineering records, and the answer depends on who is asked.",
    build:
      "Retrieval over permissioned sources, answers cited to the passage they came from, and an evaluation set drawn from real questions.",
    measured: "Answer correctness on the evaluation set, citation accuracy and the share of routine questions resolved.",
    services: ["generative-ai", "mlops"],
  },
  {
    title: "Document intake pipeline",
    runs: "Cloud or on-premise",
    problem: "Forms, invoices or claims are keyed by hand, and exceptions pile up behind the people who process them.",
    build:
      "Classification and field extraction with confidence scores, a review queue for uncertain fields, and integration with the system of record.",
    measured: "Field-level accuracy, the share of documents processed without review and turnaround time.",
    services: ["document-ai", "ai-agents"],
  },
  {
    title: "Visual inspection at the line",
    runs: "Edge, trained in cloud",
    problem: "Manual inspection varies between shifts and cannot keep pace with the line.",
    build:
      "A detection model trained on your imagery and sized for the camera and compute at the station, with borderline parts routed to a person.",
    measured: "Detection and false-reject rates on a held-out set, and inference time against cycle time.",
    services: ["computer-vision", "hybrid-edge"],
  },
  {
    title: "Workflow agent with approval gates",
    runs: "Cloud or on-premise",
    problem: "A multi-step back-office process depends on people copying information between systems.",
    build:
      "An agent that plans the task, calls your APIs and drafts the action, with human approval where the risk sits and a trace of every step.",
    measured: "Task completion on test cases, the share of steps needing correction and handling time.",
    services: ["ai-agents", "generative-ai"],
  },
  {
    title: "Forecasting and risk scoring service",
    runs: "Cloud",
    problem: "Planning runs on spreadsheets and judgment, with no stated measure of uncertainty.",
    build:
      "Models built from documented features, backtested against history and served through an API, with monitoring for drift.",
    measured: "Backtest error against the current method, stability over time and calibration of the uncertainty range.",
    services: ["predictive-ml", "mlops"],
  },
];

export type ProcessStep = { title: string; text: string };

/** The delivery method. Also published as HowTo structured data on the homepage. */
export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Discovery and problem definition",
    text: "We agree the business problem, the success measures, the data available and the constraints on security, compliance and deployment before any build begins.",
  },
  {
    title: "Architecture and evaluation design",
    text: "We choose the approach, define an evaluation set with explicit acceptance criteria, and plan where the system will run.",
  },
  {
    title: "Iterative build and validation",
    text: "We build in short cycles and test each one against the evaluation set, so quality is measured as the work proceeds.",
  },
  {
    title: "Security and governance review",
    text: "We apply the controls your environment requires and document how data is handled, including where frameworks such as HIPAA or SOC 2 apply to you.",
  },
  {
    title: "Production deployment and observability",
    text: "We ship with monitoring, tracing, a release pipeline for models and visibility of running cost.",
  },
  {
    title: "Handover and ongoing support",
    text: "The engineers who scoped the work hand it over, with documentation, knowledge transfer and the option of continued support.",
  },
];
