import type { DeploymentTarget } from "./services";

/**
 * The five places a system can run, described by where data stays and where models
 * execute. Used by the homepage deployment explorer and the services index.
 */

export type Zone = "site" | "network" | "cloud";

export type DeploymentOption = {
  id: DeploymentTarget;
  label: string;
  summary: string;
  dataStays: string;
  modelsRun: string;
  fitsWhen: string;
  weSetUp: string;
  /** Service page that covers this target. */
  serviceSlug: string;
  /** Schematic: which zones hold data and models, and how the zones are connected. */
  schematic: {
    data: Zone[];
    model: Zone[];
    links: { from: Zone; to: Zone; kind: "live" | "intermittent" }[];
    note: string;
  };
};

export const ZONE_LABELS: Record<Zone, string> = {
  site: "Site or device",
  network: "Your network",
  cloud: "Cloud account",
};

export const DEPLOYMENT_OPTIONS: DeploymentOption[] = [
  {
    id: "cloud",
    label: "Cloud",
    summary: "Elastic capacity in a cloud account you control.",
    dataStays: "In your cloud account, in the regions you choose.",
    modelsRun: "On managed model services or GPU instances inside your private network.",
    fitsWhen: "You already operate in AWS, Azure or GCP and want capacity that scales with demand.",
    weSetUp: "Infrastructure as code, private networking, autoscaling, and monitoring for quality and cost.",
    serviceSlug: "cloud-deployment",
    schematic: {
      data: ["cloud"],
      model: ["cloud"],
      links: [{ from: "network", to: "cloud", kind: "live" }],
      note: "Users reach the system over your existing private connectivity.",
    },
  },
  {
    id: "on-premise",
    label: "On-premise",
    summary: "Open-weight models on hardware you own.",
    dataStays: "On your own servers, inside your network perimeter.",
    modelsRun: "On your GPU servers, using open-weight models you host yourself.",
    fitsWhen: "Data may not leave the organization, or a steady workload justifies owned capacity.",
    weSetUp: "Cluster build, model serving, scheduling, monitoring and the runbooks to operate it.",
    serviceSlug: "on-premise",
    schematic: {
      data: ["network"],
      model: ["network"],
      links: [],
      note: "No data or prompts are sent to an outside model provider.",
    },
  },
  {
    id: "air-gapped",
    label: "Air-gapped",
    summary: "A fully isolated environment with no route to the internet.",
    dataStays: "On an isolated network that has no external connection.",
    modelsRun: "Entirely offline, from models and dependencies packaged in advance.",
    fitsWhen: "The environment is disconnected by policy, for security or safety reasons.",
    weSetUp: "Offline installation bundles, an update procedure by controlled media transfer, and local observability.",
    serviceSlug: "on-premise",
    schematic: {
      data: ["network"],
      model: ["network"],
      links: [],
      note: "Updates arrive as signed bundles through your transfer process, never over a live link.",
    },
  },
  {
    id: "hybrid",
    label: "Hybrid",
    summary: "Sensitive workloads on-premise, the rest in cloud.",
    dataStays: "Split by sensitivity: regulated data on-premise, everything else in cloud.",
    modelsRun: "Training and burst capacity in cloud, sensitive inference on your own hardware.",
    fitsWhen: "Some workloads need cloud scale while others carry strict residency rules.",
    weSetUp: "One release pipeline for both sides, consistent evaluation, and secure connectivity between them.",
    serviceSlug: "hybrid-edge",
    schematic: {
      data: ["network", "cloud"],
      model: ["network", "cloud"],
      links: [{ from: "network", to: "cloud", kind: "live" }],
      note: "Policy decides which requests may cross the boundary.",
    },
  },
  {
    id: "edge",
    label: "Edge",
    summary: "Models that run where the data is produced.",
    dataStays: "On the device or site where it is captured.",
    modelsRun: "As compressed models on gateways, cameras or embedded hardware.",
    fitsWhen: "Latency, bandwidth or unreliable connectivity rule out a round trip to a data center.",
    weSetUp: "Model optimization for the target hardware, staged over-the-air updates and fleet telemetry.",
    serviceSlug: "hybrid-edge",
    schematic: {
      data: ["site"],
      model: ["site"],
      links: [{ from: "site", to: "cloud", kind: "intermittent" }],
      note: "Devices keep working offline and sync updates and telemetry when a link is available.",
    },
  },
];
