/**
 * Industries Techsara builds for, with the use cases and constraints that shape the work.
 *
 * This is a description of where the services apply. It deliberately contains no client
 * names, counts or outcomes; none are documented in the repository.
 */

export type Industry = {
  /** Anchor id on /industries. */
  slug: string;
  name: string;
  /** One or two sentences on what makes AI delivery different in this sector. */
  context: string;
  /** Three representative use cases. */
  useCases: { title: string; desc: string }[];
  /** Two or three constraints the architecture is designed around. */
  constraints: string[];
  /** Related service slugs from lib/content/services.ts. */
  services: string[];
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare and life sciences",
    context:
      "Clinical and operational data is sensitive, fragmented across systems and heavily regulated, so where a model runs matters as much as what it does.",
    useCases: [
      {
        title: "Clinical documentation support",
        desc: "Summaries and structured fields drafted from notes and transcripts, reviewed by a clinician before anything is filed.",
      },
      {
        title: "Document intake",
        desc: "Referrals, claims and lab reports classified and extracted into the systems of record, with low-confidence fields routed to a person.",
      },
      {
        title: "Imaging and inspection models",
        desc: "Computer vision that flags images for specialist review, deployed where the imaging data already lives.",
      },
    ],
    constraints: [
      "Architectures designed to support HIPAA obligations, including access logging and minimum-necessary data handling.",
      "On-premise or private-cloud deployment when protected health information cannot leave the organization.",
      "A human reviewer in the loop for anything that informs care.",
    ],
    services: ["document-ai", "nlp", "on-premise"],
  },
  {
    slug: "financial-services",
    name: "Financial services",
    context:
      "A model that touches credit, payments or onboarding will be challenged by validators, auditors and regulators, so how a decision was reached has to be recorded as carefully as the decision itself.",
    useCases: [
      {
        title: "Fraud and anomaly detection",
        desc: "Transaction and account activity scored against customer history and known fraud patterns, with the contributing signals shown so an investigator can see why a case was raised.",
      },
      {
        title: "Onboarding and KYC documents",
        desc: "Identity documents, bank statements and company filings read into structured fields and cross-checked against the application, with discrepancies queued for an onboarding analyst.",
      },
      {
        title: "Risk modeling",
        desc: "Credit and early-warning models built from documented features, tested on out-of-time samples and delivered with the evidence a validation team needs to reproduce them.",
      },
    ],
    constraints: [
      "Development records, validation evidence and change history kept in a form that fits the organization's model risk management process.",
      "Explanations at the level of the individual decision, such as reason codes, wherever an outcome affects a customer or may be disputed.",
      "Training and inference kept inside the jurisdiction, cloud region or data center that residency rules require.",
    ],
    services: ["predictive-ml", "document-ai", "mlops"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    context:
      "Production lines run on fixed cycle times, equipment of mixed age and plant networks with little outside connectivity, so a model has to be engineered for the shop floor, not only the lab.",
    useCases: [
      {
        title: "Visual inspection",
        desc: "Vision models at the line that flag surface, assembly and labeling defects within the cycle time, with borderline parts diverted to manual inspection.",
      },
      {
        title: "Predictive maintenance",
        desc: "Vibration, temperature and current signals from machines monitored for early signs of wear, giving maintenance planners evidence to schedule work during a planned stop.",
      },
      {
        title: "Demand forecasting",
        desc: "Order history, shipments and supplier lead times combined into forecasts by product family and plant, with a stated range of uncertainty for production planning and purchasing.",
      },
    ],
    constraints: [
      "Operation on segmented plant networks with restricted or unreliable links, so inference stays on site and only summaries and selected images are sent upstream.",
      "Models sized for industrial edge hardware at the line, within the space, power and thermal limits of a control cabinet.",
      "Model outputs kept outside safety-rated control functions, so interlocks and emergency stops behave the same whether or not the model is running.",
    ],
    services: ["computer-vision", "predictive-ml", "hybrid-edge"],
  },
  {
    slug: "software",
    name: "Software and cloud platforms",
    context:
      "An AI feature inside a product inherits the product's obligations: tenant isolation, response times users will tolerate and a cost per request the pricing can carry.",
    useCases: [
      {
        title: "In-product AI features",
        desc: "Search, summarization and assistant features built into an existing application, using the product's own permissions model and designed to degrade gracefully when a model call fails.",
      },
      {
        title: "LLM integration layer",
        desc: "A shared gateway between product services and model providers that handles routing, retries, caching, rate limits and per-tenant usage accounting in one place.",
      },
      {
        title: "Evaluation and MLOps",
        desc: "Evaluation sets, regression checks in the build pipeline and production tracing, so a prompt or model change is tested like any other release.",
      },
    ],
    constraints: [
      "Tenant isolation carried through retrieval indexes, caches, logs and any fine-tuning data, not only the application database.",
      "Latency budgets set per feature, with streaming, caching and smaller models used where users expect an interactive response.",
      "Unit cost tracked per request and per tenant from the first release, so model choice and context size are decided against the product's margins.",
    ],
    services: ["generative-ai", "mlops", "cloud-deployment"],
  },
  {
    slug: "public-sector",
    name: "Government and public sector",
    context:
      "Public bodies hold large volumes of sensitive, long-lived records, often on networks with no route to the internet. Systems are bought through formal procurement and audited afterwards, which shapes the design from the start.",
    useCases: [
      {
        title: "Document processing",
        desc: "Scanned and digital forms, applications and correspondence turned into structured case records, with uncertain fields held back until a caseworker has confirmed them.",
      },
      {
        title: "Search over records",
        desc: "Plain-language search across archives, policies and case files that returns passages cited to the source record and applies each record's existing access restrictions.",
      },
      {
        title: "Operational analytics",
        desc: "Demand forecasts and anomaly reports built on service and program data, helping analysts see backlogs, shifts in workload and unusual patterns that merit a closer look.",
      },
    ],
    constraints: [
      "Deployment into isolated or air-gapped networks, with open-weight models and dependencies packaged for installation and updates without internet access.",
      "Component inventories, license terms and architecture documents prepared in the form that procurement and security review teams ask for.",
      "Audit records of who queried what, which sources were used and what was returned, retained under the organization's own records policy.",
    ],
    services: ["document-ai", "generative-ai", "on-premise"],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    context:
      "Security telemetry is high in volume, sensitive and partly shaped by the attacker, so any model that reads it has to be designed as a component that can itself be probed and misled.",
    useCases: [
      {
        title: "Alert triage",
        desc: "Related alerts grouped into cases, enriched with asset and identity context and ranked, with the evidence summarized so an analyst can confirm or dismiss each one.",
      },
      {
        title: "Behavioral anomaly detection",
        desc: "Baselines of normal behavior for users, hosts and network flows, with deviations scored and explained in terms an analyst can check against the raw events.",
      },
      {
        title: "Analyst assistant",
        desc: "A natural-language interface to logs, cases and threat intelligence that shows the queries it ran and cites the events behind each answer.",
      },
    ],
    constraints: [
      "Log fields, email bodies and file contents treated as untrusted input, with testing for prompt injection and evasion before release.",
      "Telemetry processed inside the security team's own environment, since logs carry credentials, personal data and details of the network.",
      "Containment and remediation actions proposed by the system and approved by an analyst, with every recommendation traceable to its evidence.",
    ],
    services: ["ai-agents", "predictive-ml", "on-premise"],
  },
  {
    slug: "energy",
    name: "Energy and utilities",
    context:
      "Assets stay in service for decades, sit at remote sites and are operated over deliberately isolated control networks, so models have to fit the equipment and procedures already in place.",
    useCases: [
      {
        title: "Asset monitoring",
        desc: "Sensor and inspection data from turbines, transformers, pipelines and substations analyzed for signs of degradation, with findings prioritized for the asset management team.",
      },
      {
        title: "Load and demand forecasting",
        desc: "Short-term and long-term forecasts of load, generation and demand built from metering, weather and calendar data, for use in scheduling, trading and network planning.",
      },
      {
        title: "Field document processing",
        desc: "Inspection reports, work orders, permits and engineering drawings extracted into maintenance and asset systems, including handwritten forms and photographs captured on site.",
      },
    ],
    constraints: [
      "The boundary between operational technology and IT networks kept intact, with data leaving control systems in one direction only and no model writing back to them.",
      "Models able to run at substations, plants and other remote sites on intermittent links, buffering data locally and synchronizing when a connection is available.",
      "Models and data pipelines documented and versioned to outlast the hardware refreshes, sensor replacements and supplier changes that occur over an asset's service life.",
    ],
    services: ["predictive-ml", "document-ai", "hybrid-edge"],
  },
  {
    slug: "retail",
    name: "Retail and e-commerce",
    context:
      "Buying patterns shift with seasons, promotions and stock levels, so models age quickly and a change is best judged by a controlled experiment, not by offline metrics alone.",
    useCases: [
      {
        title: "Recommendations",
        desc: "Ranked suggestions for home, product and basket pages built from browsing and purchase history, with rules for stock, margin and merchandising applied on top.",
      },
      {
        title: "Demand planning",
        desc: "Store and channel forecasts at item level that account for promotions, holidays and new lines, used to plan replenishment, allocation and markdowns.",
      },
      {
        title: "Search and catalog enrichment",
        desc: "Product attributes extracted and normalized from supplier feeds, descriptions and images, so site search can match synonyms, misspellings and loosely worded queries.",
      },
    ],
    constraints: [
      "Seasonal peaks, promotions and stock-outs handled explicitly in training data and backtests, with capacity and retraining planned around the trading calendar.",
      "Ranking, recommendation and search changes released through controlled experiments, with success and guardrail metrics agreed before the test starts.",
      "Personalization designed to support privacy obligations, honouring consent choices and deletion requests and keeping direct identifiers out of model features.",
    ],
    services: ["recommendations", "predictive-ml", "nlp"],
  },
];
