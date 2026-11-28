/**
 * How each service works, as four steps and a loop.
 *
 * Drawn as the animated figure near the top of every /services/[slug] page. These are
 * plain descriptions of how such a system is put together, in the same terms the page
 * below uses; none is a result, a number or a claim about a client.
 *
 * Keep titles to 15 characters and notes to 20: they are set inside fixed boxes.
 */

export type FlowStep = { title: string; note: string };

export type ServiceFlow = {
  steps: [FlowStep, FlowStep, FlowStep, FlowStep];
  /** What travels back from the last step to the first. */
  loop: string;
};

export const SERVICE_FLOWS: Record<string, ServiceFlow> = {
  "generative-ai": {
    steps: [
      { title: "Your content", note: "documents, records" },
      { title: "Retrieve", note: "permissioned search" },
      { title: "Generate", note: "grounded, cited" },
      { title: "Evaluate", note: "every change tested" },
    ],
    loop: "feedback",
  },
  "ai-agents": {
    steps: [
      { title: "Request", note: "a task to complete" },
      { title: "Plan", note: "steps and tools" },
      { title: "Act", note: "across your systems" },
      { title: "Approve", note: "a person signs off" },
    ],
    loop: "audit trail",
  },
  "document-ai": {
    steps: [
      { title: "Scan or file", note: "forms, contracts" },
      { title: "Classify", note: "what kind it is" },
      { title: "Extract", note: "fields, confidence" },
      { title: "Review", note: "uncertain fields" },
    ],
    loop: "corrections",
  },
  "computer-vision": {
    steps: [
      { title: "Camera", note: "images, video" },
      { title: "Detect", note: "trained on yours" },
      { title: "Decide", note: "pass, flag, route" },
      { title: "Act", note: "at the line" },
    ],
    loop: "new examples",
  },
  nlp: {
    steps: [
      { title: "Text", note: "emails, notes" },
      { title: "Classify", note: "by topic, intent" },
      { title: "Extract", note: "names, terms" },
      { title: "Route", note: "to the right queue" },
    ],
    loop: "corrections",
  },
  "speech-ai": {
    steps: [
      { title: "Audio", note: "calls, dictation" },
      { title: "Transcribe", note: "your vocabulary" },
      { title: "Understand", note: "intent, summary" },
      { title: "Respond", note: "text or voice" },
    ],
    loop: "review",
  },
  chatbots: {
    steps: [
      { title: "Question", note: "customer or staff" },
      { title: "Retrieve", note: "approved content" },
      { title: "Answer", note: "with its source" },
      { title: "Hand over", note: "to a person" },
    ],
    loop: "feedback",
  },
  "predictive-ml": {
    steps: [
      { title: "Data", note: "history, signals" },
      { title: "Features", note: "what predicts" },
      { title: "Model", note: "validated" },
      { title: "Decision", note: "scored, explained" },
    ],
    loop: "outcomes",
  },
  recommendations: {
    steps: [
      { title: "Signals", note: "views, purchases" },
      { title: "Retrieve", note: "candidates" },
      { title: "Rank", note: "for this person" },
      { title: "Experiment", note: "controlled tests" },
    ],
    loop: "results",
  },
  mlops: {
    steps: [
      { title: "Commit", note: "code, data, model" },
      { title: "Evaluate", note: "against the gate" },
      { title: "Release", note: "staged rollout" },
      { title: "Monitor", note: "drift, cost" },
    ],
    loop: "feedback",
  },
  "cloud-deployment": {
    steps: [
      { title: "Code", note: "infrastructure too" },
      { title: "Provision", note: "in your account" },
      { title: "Deploy", note: "automated" },
      { title: "Observe", note: "cost, health" },
    ],
    loop: "tuning",
  },
  "on-premise": {
    steps: [
      { title: "Open weights", note: "chosen for the task" },
      { title: "Your GPUs", note: "your network" },
      { title: "Serve", note: "inside the perimeter" },
      { title: "Monitor", note: "local telemetry" },
    ],
    loop: "updates",
  },
  "hybrid-edge": {
    steps: [
      { title: "Train", note: "in the cloud" },
      { title: "Compress", note: "sized to the device" },
      { title: "Deploy", note: "to site or device" },
      { title: "Sync", note: "when connected" },
    ],
    loop: "new data",
  },
  "ai-strategy": {
    steps: [
      { title: "Assess", note: "data, platform" },
      { title: "Rank", note: "use cases by value" },
      { title: "Plan", note: "sequence, owners" },
      { title: "Pilot", note: "the first one" },
    ],
    loop: "what we learn",
  },
  "cloud-consulting": {
    steps: [
      { title: "Review", note: "architecture, spend" },
      { title: "Findings", note: "cost, risk, speed" },
      { title: "Roadmap", note: "ranked actions" },
      { title: "Implement", note: "with your team" },
    ],
    loop: "re-measure",
  },
};

export function getServiceFlow(slug: string): ServiceFlow | undefined {
  return SERVICE_FLOWS[slug];
}
