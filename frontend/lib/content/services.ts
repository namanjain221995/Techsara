/**
 * The service catalog: one entry per /services/[slug] page.
 *
 * Content rules for this file (see docs/content-trust-audit.md):
 *  - No statistics, benchmarks, percentages, customer names or outcome claims. None of the
 *    earlier figures on these pages could be traced to a documented engagement.
 *  - Compliance is described as something an architecture is designed to support, never as
 *    a certification Techsara holds.
 *  - Technology is named for the job it does, without version numbers that date the page.
 */

export type DeploymentTarget = "cloud" | "on-premise" | "air-gapped" | "hybrid" | "edge";

export type ServiceGroup = "build" | "run" | "advise";

export type Service = {
  slug: string;
  group: ServiceGroup;
  /** Short label for navigation, index rows and related links. */
  name: string;
  /** Full service name, used above the headline and in metadata. */
  fullName: string;
  /** One line, about 110 characters at most. */
  summary: string;
  /** The page headline: the outcome, stated plainly. */
  headline: string;
  intro: string;
  /** Situations a buyer will recognize. Three entries. */
  problems: string[];
  /** What the engagement can include. Four entries. */
  capabilities: { title: string; desc: string }[];
  /** Representative systems, described generically. Three entries. */
  useCases: { title: string; desc: string }[];
  /** Security and governance points specific to this service. Three entries. */
  governance: string[];
  deployment: DeploymentTarget[];
  deliverables: string[];
  /** Technology grouped by what it is used for. */
  technology: { purpose: string; tools: string[] }[];
  faqs: { question: string; answer: string }[];
  /** Three related service slugs. */
  related: string[];
  metaTitle: string;
  metaDescription: string;
};

export const SERVICE_GROUPS: { id: ServiceGroup; label: string; description: string }[] = [
  {
    id: "build",
    label: "Build",
    description: "AI systems designed around a specific workflow, dataset and acceptance test.",
  },
  {
    id: "run",
    label: "Deploy and operate",
    description: "The platform work that keeps a model reliable once it is in front of users.",
  },
  {
    id: "advise",
    label: "Advise",
    description: "Short, senior-led engagements that settle what to build and where to run it.",
  },
];

export const DEPLOYMENT_LABELS: Record<DeploymentTarget, string> = {
  cloud: "Cloud",
  "on-premise": "On-premise",
  "air-gapped": "Air-gapped",
  hybrid: "Hybrid",
  edge: "Edge",
};

export const SERVICES: Service[] = [
  {
    slug: "generative-ai",
    group: "build",
    name: "Generative AI and LLM systems",
    fullName: "Generative AI and LLM Development",
    summary: "Retrieval-grounded LLM applications with evaluation, guardrails and a path to production.",
    headline: "LLM systems that answer from your data and hold up under review.",
    intro:
      "We design and build generative AI applications on commercial and open-weight models. Each system is grounded in your own content, tested against an evaluation set you agree to, and shipped with the monitoring needed to run it.",
    problems: [
      "A pilot impressed in a demo, but nobody can say how often it is wrong.",
      "The data that would make the system useful cannot leave your network.",
      "Several teams are building their own assistants with no shared retrieval, access control or cost visibility.",
    ],
    capabilities: [
      {
        title: "Retrieval and enterprise knowledge systems",
        desc: "Ingestion, chunking, indexing and retrieval over documents, tickets and databases, with citations back to the source and respect for existing permissions.",
      },
      {
        title: "Model selection and adaptation",
        desc: "Choosing between hosted and open-weight models for the task, and fine-tuning or adapter training only where prompting and retrieval are not enough.",
      },
      {
        title: "Evaluation and red-teaming",
        desc: "A test set built from real questions, automated scoring that runs on every change, and adversarial probes for leakage, injection and unsafe output.",
      },
      {
        title: "Guardrails and observability",
        desc: "Input and output checks, PII handling, tracing of every request, and dashboards for quality, latency and spend.",
      },
    ],
    useCases: [
      {
        title: "Internal knowledge assistant",
        desc: "Staff ask questions in plain language and get answers cited to policy, product or engineering documents they are allowed to see.",
      },
      {
        title: "Drafting and summarization inside a workflow",
        desc: "First drafts of reports, case notes or responses generated in the tool people already use, with a reviewer in the loop.",
      },
      {
        title: "Structured extraction from unstructured text",
        desc: "Contracts, emails and free-text fields turned into validated records that feed downstream systems.",
      },
    ],
    governance: [
      "Access control is enforced at retrieval time, so the model only sees what the requesting user may see.",
      "Prompts, retrieved context and outputs are logged for audit, with retention you define.",
      "Where data cannot leave your environment, the full stack can run on open-weight models in your own cloud account or on your hardware.",
    ],
    deployment: ["cloud", "on-premise", "air-gapped", "hybrid"],
    deliverables: [
      "Architecture and data-flow documentation",
      "Application and API in your repository",
      "Evaluation set, scoring harness and baseline report",
      "Monitoring dashboards and alert rules",
      "Runbook and handover sessions for your team",
    ],
    technology: [
      { purpose: "Models", tools: ["Claude", "GPT", "Gemini", "Llama", "Mistral"] },
      { purpose: "Retrieval and orchestration", tools: ["pgvector", "OpenSearch", "LangGraph", "LlamaIndex"] },
      { purpose: "Evaluation and tracing", tools: ["Ragas", "Langfuse", "OpenTelemetry"] },
    ],
    faqs: [
      {
        question: "Do we need to fine-tune a model?",
        answer:
          "Usually not at the start. Most enterprise use cases are solved with good retrieval, clear prompts and evaluation. We recommend fine-tuning only when the evaluation shows a gap that those cannot close.",
      },
      {
        question: "Can this run without sending data to a third-party API?",
        answer:
          "Yes. We can deploy open-weight models inside your cloud account or on your own hardware, including fully air-gapped environments. The trade-offs in quality, cost and operations are part of the architecture discussion.",
      },
      {
        question: "How do you measure whether the system is good enough?",
        answer:
          "We agree an evaluation set and acceptance thresholds with you before building. The same tests run automatically on every change, so quality is tracked rather than assumed.",
      },
    ],
    related: ["ai-agents", "document-ai", "mlops"],
    metaTitle: "Generative AI and LLM Development | Techsara",
    metaDescription:
      "Techsara builds retrieval-grounded generative AI and LLM applications with evaluation, guardrails and monitoring, in the cloud or on your own infrastructure.",
  },
  {
    slug: "ai-agents",
    group: "build",
    name: "AI agents and workflow automation",
    fullName: "AI Agents and Workflow Automation",
    summary:
      "Tool-using agents that complete multi-step work across your systems, with approval gates and audit trails.",
    headline: "Agents that finish multi-step work and leave a record of every action.",
    intro:
      "We build agents that plan a task, call your APIs and databases, and stop for a person where judgment or sign-off is required. Each agent has defined tools and permissions, and every run is traced so it can be reviewed and replayed. Where data cannot leave your network, the same design runs on open-weight models you host.",
    problems: [
      "A prototype agent handles the happy path, but nobody can explain what it did when a run goes wrong.",
      "Work that crosses several systems still depends on people copying data from one screen to another.",
      "Security will not approve an agent that can write to production systems without a review step.",
    ],
    capabilities: [
      {
        title: "Tool and API integration",
        desc: "Typed tool definitions over your internal APIs, databases and SaaS systems, each with input validation, scoped credentials and explicit limits on what the agent may change.",
      },
      {
        title: "Human-in-the-loop approval gates",
        desc: "Checkpoints where the agent pauses, presents its proposed action with the supporting evidence, and waits for a named approver before anything irreversible is executed.",
      },
      {
        title: "Orchestration and durable state",
        desc: "Workflows that persist state between steps, retry failed calls safely, time out cleanly and resume after an interruption without repeating actions that already completed.",
      },
      {
        title: "Audit trails and replayable traces",
        desc: "A step-by-step record of each model call and tool invocation that can be replayed for debugging, plus scenario tests that run before a prompt, tool or model change ships.",
      },
    ],
    useCases: [
      {
        title: "Case and ticket triage",
        desc: "An agent reads an incoming request, gathers context from the systems involved, proposes a resolution and routes it to the right queue or approver.",
      },
      {
        title: "Back-office reconciliation",
        desc: "Records from two systems are compared, mismatches are investigated against source documents, and exceptions are queued for a person with the evidence attached.",
      },
      {
        title: "Operations runbook automation",
        desc: "Routine diagnostic and remediation steps are carried out by an agent under an on-call engineer's approval, with the full sequence written to the incident record.",
      },
    ],
    governance: [
      "Each tool runs with its own least-privilege credential, so an agent can only read or change what that tool explicitly allows.",
      "Actions that move money, alter records or contact customers can be held behind an approval step, with the approver recorded.",
      "Run traces capture each prompt, tool call and result, so a reviewer can reconstruct what the agent did and why.",
    ],
    deployment: ["cloud", "on-premise", "air-gapped", "hybrid"],
    deliverables: [
      "Agent design document with tool inventory and permission model",
      "Agent service and tool integrations in your repository",
      "Scenario test suite with recorded baseline runs",
      "Approval workflow and trace review interface",
      "Operating guide covering failure modes and escalation paths",
    ],
    technology: [
      { purpose: "Models", tools: ["Claude", "GPT", "Gemini", "Llama"] },
      { purpose: "Orchestration and tool access", tools: ["LangGraph", "Temporal", "Model Context Protocol"] },
      { purpose: "Tracing and evaluation", tools: ["Langfuse", "LangSmith", "OpenTelemetry"] },
    ],
    faqs: [
      {
        question: "Should this be an agent or a fixed workflow?",
        answer:
          "Often a fixed workflow with one or two model calls is the better answer: it is cheaper, faster and easier to test. We recommend an agent only where the steps cannot be known in advance.",
      },
      {
        question: "How do you stop an agent taking an action it should not?",
        answer:
          "Permissions are enforced in the tools, not in the prompt. The agent can only call the operations it has been given, write actions can require approval, and limits on steps and spend cut off runaway loops.",
      },
      {
        question: "What happens when a run fails halfway?",
        answer:
          "State is saved after each step, so a failed run can be inspected, corrected and resumed from the point of failure. Tool calls that change data are designed to be idempotent or to have a compensating action, which is what makes a retry safe.",
      },
    ],
    related: ["generative-ai", "chatbots", "mlops"],
    metaTitle: "AI Agents and Workflow Automation | Techsara",
    metaDescription:
      "Techsara builds tool-using AI agents that automate multi-step workflows across your APIs and databases, with approval gates, audit trails and replayable traces.",
  },
  {
    slug: "document-ai",
    group: "build",
    name: "Document AI and OCR",
    fullName: "Document AI and OCR Development",
    summary:
      "Extraction pipelines that turn scans, forms and contracts into validated data, with review where it is needed.",
    headline: "Structured, checked data from the documents your teams key in by hand.",
    intro:
      "We build pipelines that read forms, tables, contracts and scanned correspondence and write validated fields into your systems of record. Each extracted value carries a confidence score and a link to its place on the page, so uncertain fields go to a reviewer instead of straight into a database.",
    problems: [
      "Staff retype the same fields from PDFs and scans into an ERP or claims system every day.",
      "An off-the-shelf OCR tool works on clean samples and falls apart on faxes, phone photos and handwriting.",
      "Extraction errors are only discovered downstream, when a payment or filing is already wrong.",
    ],
    capabilities: [
      {
        title: "Form and table extraction",
        desc: "Key-value, line-item and table extraction from fixed and variable layouts, with schema validation and cross-field checks on totals, dates and identifiers.",
      },
      {
        title: "Contract analysis",
        desc: "Clause identification, extraction of parties, dates and obligations, and comparison against your standard terms, with each finding linked to the page and paragraph it came from.",
      },
      {
        title: "Low-quality scan handling",
        desc: "Preprocessing for skew, noise, stamps and low resolution, combined with model choices that cope with handwriting, multi-column pages and documents in more than one language.",
      },
      {
        title: "Confidence routing and system integration",
        desc: "Field-level thresholds that send uncertain values to a human review queue, and connectors that write approved records into your document management or ERP system.",
      },
    ],
    useCases: [
      {
        title: "Invoice and purchase order intake",
        desc: "Supplier documents are classified, line items are extracted and matched against orders, and exceptions are shown to accounts payable beside the source image.",
      },
      {
        title: "Claims and application processing",
        desc: "Submitted forms and supporting evidence are read into the case system, with missing or inconsistent information flagged before a handler opens the file.",
      },
      {
        title: "Contract review support",
        desc: "Agreements are searched for specified clauses and deviations from standard terms, giving reviewers a marked-up starting point.",
      },
    ],
    governance: [
      "Each extracted value keeps a reference to its source page and position, so a reviewer or auditor can check it against the original.",
      "Sensitive fields such as identifiers and account numbers can be masked in logs and review screens according to role.",
      "OCR and extraction models can run inside your own environment when documents may not be sent to an external service.",
    ],
    deployment: ["cloud", "on-premise", "air-gapped", "hybrid"],
    deliverables: [
      "Extraction schema and validation rules for each document type",
      "Processing pipeline and review interface in your repository",
      "Labeled test set with a field-level accuracy report",
      "Connectors to your document management, ERP or case system",
      "Operating procedures for the review queue and model updates",
    ],
    technology: [
      {
        purpose: "OCR and layout",
        tools: ["Tesseract", "PaddleOCR", "Docling", "Amazon Textract", "Azure Document Intelligence"],
      },
      { purpose: "Extraction models", tools: ["Claude", "GPT", "Gemini", "LayoutLM"] },
      { purpose: "Pipeline and review", tools: ["Apache Airflow", "PostgreSQL", "Label Studio"] },
    ],
    faqs: [
      {
        question: "Do we still need people to review documents?",
        answer:
          "Yes, for the fields the system is unsure about. The aim is to pass clean, high-confidence documents straight through and spend reviewer time on the exceptions. Where an error would be costly, we recommend keeping a person on those fields whatever the confidence score says.",
      },
      {
        question: "Will it cope with our poor scans and handwriting?",
        answer:
          "That depends on the documents, which is why we test on a sample of your real files before committing to a design. Printed text on poor scans is usually recoverable. Handwriting varies widely, and we will tell you which fields are not reliable enough to automate.",
      },
      {
        question: "Should we use a cloud document service or build our own pipeline?",
        answer:
          "If your documents are common types and may be processed by a cloud provider, a managed service is often the sensible choice and we will recommend it. A custom pipeline is worth the effort when layouts are unusual, the data must stay in your environment, or per-page pricing does not suit your volumes.",
      },
    ],
    related: ["nlp", "computer-vision", "on-premise"],
    metaTitle: "Document AI and OCR Development | Techsara",
    metaDescription:
      "Techsara builds document AI and OCR pipelines that extract validated data from forms, tables, contracts and poor scans, with confidence-based human review.",
  },
  {
    slug: "computer-vision",
    group: "build",
    name: "Computer vision",
    fullName: "Computer Vision Development",
    summary: "Detection, inspection and imaging models trained on your data and tuned for the hardware they run on.",
    headline: "Vision models that work on your cameras, lighting and target hardware.",
    intro:
      "We build computer vision systems for detection, tracking, inspection and image analysis. The work starts from your own images and operating conditions, because a public benchmark score says little about your line or your clinic. Models are evaluated per class and per condition, then optimized for the device that runs them.",
    problems: [
      "A model that worked in the lab misses defects once lighting, camera angle or product mix changes on the floor.",
      "There are plenty of images, but very few labeled examples of the rare cases that matter most.",
      "Accuracy is acceptable, but the model is too slow or too large for the device beside the camera.",
    ],
    capabilities: [
      {
        title: "Detection, segmentation and tracking",
        desc: "Models that locate, outline and follow objects across frames, trained on your footage and evaluated separately for each class, camera and operating condition.",
      },
      {
        title: "Defect and quality inspection",
        desc: "Supervised and anomaly-based inspection for surface, assembly and packaging faults, including methods that learn from good parts when examples of defects are scarce.",
      },
      {
        title: "Document and medical imaging",
        desc: "Classification, segmentation and measurement on scanned pages and on radiology or pathology images, built as decision support with a qualified reviewer making the final call.",
      },
      {
        title: "Optimization for edge devices",
        desc: "Conversion to runtimes such as TensorRT or OpenVINO, with resolution, batch size and numeric precision tuned until the model meets the frame rate the camera pipeline needs.",
      },
    ],
    useCases: [
      {
        title: "Inline quality inspection",
        desc: "Cameras on a production line flag suspect parts for removal or manual check, and images are stored for traceability and retraining.",
      },
      {
        title: "Site and safety monitoring",
        desc: "Video feeds are analyzed for events such as missing protective equipment or entry into a restricted zone, with alerts sent to a supervisor.",
      },
      {
        title: "Imaging triage support",
        desc: "Scans are prioritized or annotated to draw a specialist's attention to regions of interest, without replacing the specialist's reading.",
      },
    ],
    governance: [
      "Footage can be processed entirely on site, with faces and other identifying detail blurred or discarded at capture when identity is not needed.",
      "Images, labels and model versions are tracked together, so a prediction can be traced to the model and dataset that produced it.",
      "Models that inform medical or safety decisions are scoped as decision support, with a human reviewer and validation records kept for your own regulatory process.",
    ],
    deployment: ["cloud", "on-premise", "air-gapped", "hybrid", "edge"],
    deliverables: [
      "Labeling guidelines and a versioned image dataset",
      "Trained models with a per-class evaluation report",
      "Inference service or edge package for the target device",
      "Monitoring for shifts in image quality and predictions",
      "Retraining procedure and walkthrough for your engineers",
    ],
    technology: [
      { purpose: "Models and training", tools: ["PyTorch", "YOLO", "Segment Anything", "OpenCV"] },
      { purpose: "Labeling and data", tools: ["CVAT", "Label Studio", "FiftyOne"] },
      { purpose: "Optimization and serving", tools: ["ONNX Runtime", "TensorRT", "OpenVINO", "NVIDIA DeepStream"] },
    ],
    faqs: [
      {
        question: "How many labeled images do we need?",
        answer:
          "It depends on how varied the scene is, not on a fixed count. Pretrained models and anomaly-based methods reduce the labeling required, but the dataset still has to cover each condition and fault type the model will meet. We size the labeling effort after reviewing a sample of your images.",
      },
      {
        question: "Can the model run on a device next to the camera?",
        answer:
          "Often, provided the device is chosen with the model in mind. We profile on the actual hardware early, because the trade-off between accuracy, frame rate and hardware cost is settled there and not in a training notebook.",
      },
      {
        question: "Do we need a custom model at all?",
        answer:
          "Not for every problem. Reading a barcode, measuring a dimension or checking presence against a fixed template can be done with classical image processing, which is simpler to validate and maintain. We use learned models where variation in the scene makes rules impractical.",
      },
    ],
    related: ["document-ai", "hybrid-edge", "mlops"],
    metaTitle: "Computer Vision Development | Techsara",
    metaDescription:
      "Techsara builds computer vision systems for detection, tracking, defect inspection and medical or document imaging, optimized for the cloud or the edge.",
  },
  {
    slug: "nlp",
    group: "build",
    name: "NLP and language understanding",
    fullName: "Natural Language Processing and Understanding",
    summary: "Extraction, classification, summarization and redaction for the text your organization already holds.",
    headline: "Free text turned into labels, entities and summaries you can audit.",
    intro:
      "We build language systems that classify, extract, summarize and redact text at volume. For each task we choose between a small task-specific model and a large language model on measured quality, cost and latency. The result is a tested component that plugs into your existing data pipelines and applications.",
    problems: [
      "Important detail sits in free-text notes, emails and tickets that no report or dashboard can reach.",
      "Every classification request goes to a large language model, and cost and response time climb with volume.",
      "Personal data appears in text that needs to be shared, analyzed or used for training.",
    ],
    capabilities: [
      {
        title: "Entity and relation extraction",
        desc: "Models that pull people, organizations, amounts, dates and domain-specific terms from text and link them into relations, mapped to your own taxonomy or reference data.",
      },
      {
        title: "Classification and routing",
        desc: "Intent, topic, sentiment and priority classifiers trained on your labels, with calibrated confidence scores so that uncertain items can be routed to a person.",
      },
      {
        title: "Summarization",
        desc: "Extractive and abstractive summaries of long documents, threads and transcripts, checked for faithfulness to the source and formatted for the task the reader has to do.",
      },
      {
        title: "PII detection and redaction",
        desc: "Detection, masking or pseudonymization of personal and sensitive data in text, combining pattern rules with learned models and tested against samples of your own content.",
      },
    ],
    useCases: [
      {
        title: "Ticket and email triage",
        desc: "Incoming messages are labeled by intent, urgency and product, then routed to the right team with the key details already extracted.",
      },
      {
        title: "Coding of clinical or case notes",
        desc: "Free-text notes are mapped to standard codes and structured fields, and the supporting passage is shown to the coder who confirms them.",
      },
      {
        title: "Redaction before sharing or analysis",
        desc: "Personal data is removed or pseudonymized in notes and transcripts so they can be used for analytics or released in response to a request.",
      },
    ],
    governance: [
      "Redaction can run before text is stored, indexed or passed to another model, with recall measured on samples of your own data.",
      "Each label and extracted value is stored with its source span and model version, which supports later review and correction.",
      "Small task-specific models can be hosted inside your network, so sensitive text does not have to reach an external API.",
    ],
    deployment: ["cloud", "on-premise", "air-gapped", "hybrid"],
    deliverables: [
      "Annotation guidelines and labeled datasets",
      "Trained models or prompts with an evaluation report for each task",
      "Inference API or batch job in your repository",
      "Quality monitoring with sampled human review",
      "Documentation for retraining and adding new labels",
    ],
    technology: [
      {
        purpose: "Models and libraries",
        tools: ["Hugging Face Transformers", "spaCy", "Sentence Transformers", "Claude", "GPT"],
      },
      {
        purpose: "PII detection",
        tools: ["Microsoft Presidio", "Amazon Comprehend", "Google Cloud Sensitive Data Protection"],
      },
      { purpose: "Annotation and evaluation", tools: ["Label Studio", "Prodigy", "Argilla", "MLflow"] },
    ],
    faqs: [
      {
        question: "Should we use a large language model or a smaller trained model?",
        answer:
          "It comes down to volume, latency and how stable the task is. A large model is quick to start with and handles varied input, while a small fine-tuned model is cheaper and faster at high volume and easier to host privately. We test both against the same labeled set and recommend from the results.",
      },
      {
        question: "How much labeled data is required?",
        answer:
          "The first need is a carefully reviewed test set, which is small compared with a training set. Whether more labeling is needed depends on how the baseline scores, and a large language model can draft labels for your reviewers to correct.",
      },
      {
        question: "Can automated redaction be relied on to catch everything?",
        answer:
          "No, and we do not claim otherwise. We measure recall on your data, tune for the categories that matter most, and recommend sampling or a second check where a missed item would be serious.",
      },
    ],
    related: ["document-ai", "speech-ai", "generative-ai"],
    metaTitle: "Natural Language Processing and Understanding | Techsara",
    metaDescription:
      "Techsara builds NLP systems for entity extraction, classification, summarization and PII redaction, choosing between small models and LLMs on measured results.",
  },
  {
    slug: "speech-ai",
    group: "build",
    name: "Speech AI",
    fullName: "Speech and Voice AI Development",
    summary:
      "Transcription, synthesis, conversation analytics and voice agents built around your audio and vocabulary.",
    headline: "Speech systems tested on your accents, vocabulary and call quality.",
    intro:
      "We build systems that transcribe, analyze and generate speech, from batch processing of recordings to voice agents that hold a live conversation. Each one is evaluated on your own audio, because accents, domain terms and line quality decide whether a speech model is usable.",
    problems: [
      "A general-purpose transcription service stumbles on your product names, accents and noisy lines.",
      "Calls are recorded for compliance, but only a small sample is ever listened to.",
      "A voice bot sounded natural in the demo until a caller interrupted it or went off script.",
    ],
    capabilities: [
      {
        title: "Streaming transcription",
        desc: "Real-time and batch speech-to-text with speaker separation, timestamps and custom vocabulary, measured by word error rate on a test set drawn from your own recordings.",
      },
      {
        title: "Speech synthesis",
        desc: "Text-to-speech with control over pronunciation, pacing and style, using licensed or consented voices and a lexicon for names, acronyms and domain terms.",
      },
      {
        title: "Conversation analytics",
        desc: "Transcripts enriched with topics, sentiment, talk-time and silence measures, and checks for required phrases, all searchable and linked to the moment in the recording.",
      },
      {
        title: "Voice agents",
        desc: "Telephony and in-app agents that manage turn-taking, interruptions and transfer to a person, with a latency budget set across recognition, reasoning and synthesis.",
      },
    ],
    useCases: [
      {
        title: "Call quality review",
        desc: "Recorded calls are transcribed and checked against a scorecard, so supervisors spend their time on the conversations that need attention.",
      },
      {
        title: "Meeting and consultation notes",
        desc: "Conversations are transcribed and summarized into a structured note that the professional reviews and signs off.",
      },
      {
        title: "Voice self-service",
        desc: "Callers complete routine requests such as status checks or bookings by speaking naturally, and are transferred to an agent when a request falls outside scope.",
      },
    ],
    governance: [
      "Recording and transcription follow the consent and notice rules that apply to your callers, and retention periods are set per data type.",
      "Payment details and other sensitive spoken data can be muted in the audio and masked in transcripts before storage.",
      "Synthetic voices are built only from licensed or explicitly consented recordings, and callers can be told when they are hearing generated speech.",
    ],
    deployment: ["cloud", "on-premise", "air-gapped", "hybrid"],
    deliverables: [
      "Audio test set with a word error rate baseline",
      "Transcription, synthesis or voice agent service in your repository",
      "Custom vocabulary and pronunciation lexicon",
      "Analytics dashboards for call topics and quality",
      "Telephony integration notes and operating guide",
    ],
    technology: [
      {
        purpose: "Speech recognition",
        tools: ["Whisper", "Deepgram", "Amazon Transcribe", "Azure Speech", "pyannote"],
      },
      { purpose: "Speech synthesis", tools: ["ElevenLabs", "Amazon Polly", "Google Cloud Text-to-Speech", "Piper"] },
      { purpose: "Voice agents and telephony", tools: ["LiveKit", "Pipecat", "Twilio"] },
    ],
    faqs: [
      {
        question: "Can transcription run without sending audio to a cloud API?",
        answer:
          "Yes. Open-weight recognition models can run on servers you control, and that includes isolated networks. Cloud speech services can be easier to operate for live streaming, so we compare both on your audio before recommending one.",
      },
      {
        question: "How do you handle accents and specialist vocabulary?",
        answer:
          "We start by measuring error rates on your recordings, split by accent, channel and topic. Custom vocabulary and pronunciation hints fix many problems, and fine-tuning is considered only where a measured gap remains.",
      },
      {
        question: "Is a voice agent the right choice for our callers?",
        answer:
          "Sometimes it is not. Voice agents suit short, well-defined requests, while complex or emotionally difficult calls are better handled by a person with good tooling. We map call types first and automate only those where the caller is likely to be better served.",
      },
    ],
    related: ["chatbots", "nlp", "ai-agents"],
    metaTitle: "Speech and Voice AI Development | Techsara",
    metaDescription:
      "Techsara builds speech AI for streaming transcription, speech synthesis, conversation analytics and voice agents, evaluated on your own audio and vocabulary.",
  },
  {
    slug: "chatbots",
    group: "build",
    name: "Chatbots and assistants",
    fullName: "Chatbot and Assistant Development",
    summary: "Customer and employee assistants that answer from approved content and hand over to people cleanly.",
    headline: "Assistants that answer from approved sources and know when to hand over.",
    intro:
      "We build conversational assistants for customer support, for staff inside tools such as Slack and Teams, and for voice channels. Each assistant answers from content you have approved, takes only the actions you have allowed, and passes the conversation to a person with its context when it reaches its limits.",
    problems: [
      "The current chatbot follows a decision tree, and customers ask for a human as soon as it opens.",
      "An internal assistant gave a confident answer that contradicted current policy.",
      "Each channel has its own bot with its own content, and no two of them give the same answer.",
    ],
    capabilities: [
      {
        title: "Customer support assistants",
        desc: "Web and messaging assistants that answer from your help content and account data, complete simple requests, and transfer to an agent with the conversation history attached.",
      },
      {
        title: "Internal copilots in Slack and Teams",
        desc: "Assistants in the tools staff already use, answering HR, IT and policy questions from sources each employee is permitted to see, and hosted in your environment where required.",
      },
      {
        title: "Voice assistants",
        desc: "Spoken versions of the same assistant for phone and in-app use, sharing content and logic with the text channels so that answers stay consistent across them.",
      },
      {
        title: "Tone and persona design",
        desc: "A defined voice, scope and way of declining, written with your brand and legal teams and tested against awkward, off-topic and adversarial conversations.",
      },
    ],
    useCases: [
      {
        title: "First-line customer support",
        desc: "Customers get answers to order, billing and how-to questions in chat, and reach a person with full context when the issue needs one.",
      },
      {
        title: "Employee help desk",
        desc: "Staff ask about leave, expenses, access requests and IT faults, and the assistant answers from policy or opens a ticket with the details filled in.",
      },
      {
        title: "Guided onboarding",
        desc: "New customers or employees are walked through setup steps in conversation, with progress saved and questions answered along the way.",
      },
    ],
    governance: [
      "The assistant's scope is explicit and tested: which sources it answers from, which topics it declines, and what it says when it does not know.",
      "Conversations are logged with personal data masked, and transcripts can be reviewed, exported or deleted in line with your retention policy.",
      "Account-specific answers and actions require the user to be authenticated, and are limited to that user's own data.",
    ],
    deployment: ["cloud", "on-premise", "hybrid"],
    deliverables: [
      "Conversation design guide covering persona, scope and refusals",
      "Assistant service with channel integrations in your repository",
      "Test conversations with a scored evaluation report",
      "Handover integration with your help desk or contact platform",
      "Analytics on resolution, handover and unanswered questions",
    ],
    technology: [
      { purpose: "Language models", tools: ["Claude", "GPT", "Gemini", "Mistral"] },
      {
        purpose: "Channels and integration",
        tools: ["Slack", "Microsoft Teams", "WhatsApp Business Platform", "Twilio", "Zendesk"],
      },
      { purpose: "Retrieval and evaluation", tools: ["pgvector", "Elasticsearch", "Langfuse", "Ragas"] },
    ],
    faqs: [
      {
        question: "How is this different from the chatbot we already have?",
        answer:
          "Older bots match keywords to scripted flows, so they fail on anything unscripted. An assistant built on a language model understands free-form questions and answers from your content, but it needs retrieval, guardrails and testing to be dependable. Where a scripted flow is the right tool, such as a regulated disclosure, we keep it scripted.",
      },
      {
        question: "What stops it making things up?",
        answer:
          "Answers are generated from retrieved, approved content and shown with their source, and the assistant is instructed and tested to decline when nothing relevant is found. That lowers the risk without removing it, so we measure it on a test set and keep a route to a person within easy reach.",
      },
      {
        question: "Can one assistant serve web, Slack, Teams and phone?",
        answer:
          "Yes, and we recommend it. Content, logic and guardrails live in one service with a thin adapter per channel, so a policy change is made once. Voice needs extra design work on latency and turn-taking.",
      },
    ],
    related: ["generative-ai", "speech-ai", "ai-agents"],
    metaTitle: "Chatbot and Assistant Development | Techsara",
    metaDescription:
      "Techsara builds customer support assistants, internal copilots in Slack and Teams, and voice assistants that answer from approved content and hand over cleanly.",
  },
  {
    slug: "predictive-ml",
    group: "build",
    name: "Predictive analytics and ML models",
    fullName: "Predictive Analytics and Machine Learning Models",
    summary:
      "Forecasting, propensity, fraud and uplift models validated against the decision they are meant to inform.",
    headline: "Predictions tied to a decision and backtested before anyone relies on them.",
    intro:
      "We build forecasting, scoring and anomaly detection models on your operational data. Each model is designed around the decision it informs, backtested against a simple baseline, and delivered with the pipeline needed to retrain and monitor it.",
    problems: [
      "Forecasts are built in spreadsheets, and nobody trusts them when demand shifts.",
      "A churn model produces scores, but no team has changed what it does because of them.",
      "A model performed well at launch and has not been checked against real outcomes since.",
    ],
    capabilities: [
      {
        title: "Forecasting",
        desc: "Demand, volume and capacity forecasts at the granularity planners use, with prediction intervals, holiday and promotion effects, and backtests against a naive baseline.",
      },
      {
        title: "Churn and propensity scoring",
        desc: "Models that rank customers by likelihood to leave, buy or respond, with calibrated probabilities and reason codes that a retention or sales team can act on.",
      },
      {
        title: "Fraud and anomaly detection",
        desc: "Supervised and unsupervised detection for transactions, claims and sensor data, with alert thresholds set against the review capacity available and the cost of a missed case.",
      },
      {
        title: "Causal and uplift modeling",
        desc: "Estimates of the effect of an intervention, not only the likelihood of an outcome, so that offers and treatments go to the people they are expected to change.",
      },
    ],
    useCases: [
      {
        title: "Demand and inventory planning",
        desc: "Forecasts by product and location feed replenishment decisions, with uncertainty shown so planners can set safety stock deliberately.",
      },
      {
        title: "Retention targeting",
        desc: "Customers are scored for churn risk and expected response to an offer, and the campaign is measured against a holdout group.",
      },
      {
        title: "Transaction monitoring",
        desc: "Unusual payments or claims are scored as they arrive and queued for investigators in order of risk, with the contributing factors listed.",
      },
    ],
    governance: [
      "Features are reviewed for proxies of protected characteristics, and model performance is reported across the customer groups you specify.",
      "Each score can be delivered with the factors that drove it, which helps when a decision has to be explained to a customer or a model risk committee.",
      "Training data, code and parameters are versioned together, so a model in production can be reproduced and independently validated.",
    ],
    deployment: ["cloud", "on-premise", "hybrid"],
    deliverables: [
      "Problem framing document linking the model to a decision and a metric",
      "Feature pipeline and training code in your repository",
      "Validation report with backtests and baseline comparison",
      "Scoring service or scheduled batch job",
      "Monitoring of input drift and realized outcomes",
    ],
    technology: [
      { purpose: "Modeling", tools: ["scikit-learn", "XGBoost", "LightGBM", "PyTorch", "statsmodels"] },
      { purpose: "Forecasting and causal inference", tools: ["StatsForecast", "Prophet", "DoWhy", "EconML"] },
      { purpose: "Data and experiment tracking", tools: ["dbt", "Snowflake", "Databricks", "MLflow"] },
    ],
    faqs: [
      {
        question: "Do we have enough data?",
        answer:
          "Sometimes the answer is no, and it is better to learn that early. We begin with a data review covering history length, label quality and whether the outcome is recorded at all. If the signal is not there, we say so and suggest what to start collecting.",
      },
      {
        question: "Do we need deep learning for this?",
        answer:
          "Rarely for tabular business data. Gradient-boosted trees and well-specified statistical models are usually as accurate, cheaper to run and easier to explain. We reach for neural networks when the data is text, images, long sequences or very large.",
      },
      {
        question: "How will we know the model is still working after launch?",
        answer:
          "Predictions are logged and compared with actual outcomes as they arrive, alongside checks for drift in the inputs. Agreed thresholds trigger a review or retraining, and the simple baseline stays in place as a reference.",
      },
    ],
    related: ["recommendations", "mlops", "ai-strategy"],
    metaTitle: "Predictive Analytics and Machine Learning Models | Techsara",
    metaDescription:
      "Techsara builds forecasting, churn and propensity, fraud detection and uplift models, validated against baselines and delivered with retraining and monitoring.",
  },
  {
    slug: "recommendations",
    group: "build",
    name: "Recommendation systems",
    fullName: "Recommendation System Development",
    summary:
      "Retrieval and ranking systems for products, content and search, evaluated through controlled experiments.",
    headline: "Recommendations judged by controlled experiments, not by eye.",
    intro:
      "We build recommendation and personalization systems: candidate retrieval, ranking, and the business rules layered on top. Offline metrics guide development, but the design assumes that only a controlled online experiment shows whether a change helped.",
    problems: [
      "Recommendations come from hand-written rules or a best-sellers list that looks the same for everyone.",
      "New users and newly listed items get poor results because there is no interaction history.",
      "The ranking optimizes for clicks, while the business cares about margin, retention or fairness to suppliers.",
    ],
    capabilities: [
      {
        title: "Retrieval and ranking",
        desc: "A two-stage design in which embedding or collaborative models select candidates and a learned ranker orders them using user, item and context features.",
      },
      {
        title: "Cold-start handling",
        desc: "Content-based embeddings, popularity priors and controlled exploration, so that new users and new items receive sensible results before interaction data has built up.",
      },
      {
        title: "Multi-objective ranking",
        desc: "Ranking that balances engagement with objectives such as margin, diversity, freshness and stock levels, with the weighting made explicit and adjustable by the business.",
      },
      {
        title: "Experimentation",
        desc: "A/B and interleaving tests with guardrail metrics, sample-size planning and decision rules agreed in advance, so that ranking changes are shipped on evidence.",
      },
    ],
    useCases: [
      {
        title: "Product recommendations",
        desc: "Shoppers see related, complementary and personalized items on product, basket and home pages, filtered by stock and eligibility.",
      },
      {
        title: "Content and feed ranking",
        desc: "Articles, videos or courses are ordered for each user, balancing relevance with freshness and variety.",
      },
      {
        title: "Personalized search",
        desc: "Search results are re-ranked using the user's history and context, while exact matches and business rules are preserved.",
      },
    ],
    governance: [
      "Personalization uses only the signals a user has consented to, and falls back to non-personalized results when consent is absent or withdrawn.",
      "Rules for exclusions, sponsored placements and sensitive categories are applied after ranking and kept in configuration your team controls.",
      "Exposure across sellers, creators or categories can be monitored, so concentration is something you see and decide on.",
    ],
    deployment: ["cloud", "on-premise", "hybrid"],
    deliverables: [
      "Event tracking specification and data quality checks",
      "Retrieval and ranking models with an offline evaluation report",
      "Serving API with a rules and fallback layer",
      "Experiment design and analysis templates",
      "Retraining pipeline and operations notes",
    ],
    technology: [
      { purpose: "Ranking models", tools: ["PyTorch", "TorchRec", "XGBoost", "LightGBM"] },
      { purpose: "Retrieval and features", tools: ["Faiss", "OpenSearch", "Feast", "Redis"] },
      { purpose: "Experimentation", tools: ["GrowthBook", "Optimizely", "LaunchDarkly"] },
    ],
    faqs: [
      {
        question: "Do we need a learned recommender, or are rules enough?",
        answer:
          "For a small catalog or low traffic, curated lists and simple co-purchase rules can be the right answer and are far easier to run. A learned system earns its cost when the catalog and audience are too large for anyone to curate by hand. We look at your traffic and data before recommending either.",
      },
      {
        question: "How do you handle new users and new items?",
        answer:
          "By not depending on interaction history alone. Item content, context such as device and referrer, and controlled exploration give the system something to work with from the first visit, and it shifts weight to observed activity as that builds up.",
      },
      {
        question: "How will we know it is working?",
        answer:
          "Through a controlled experiment against the current experience, on a metric agreed beforehand, with guardrails for the things you do not want to harm. Offline scores are useful during development, but they are not proof and we do not present them as such.",
      },
    ],
    related: ["predictive-ml", "mlops", "cloud-deployment"],
    metaTitle: "Recommendation System Development | Techsara",
    metaDescription:
      "Techsara builds recommendation systems with retrieval and ranking, cold-start handling and multi-objective ranking, validated through controlled experiments.",
  },
  {
    slug: "mlops",
    group: "run",
    name: "MLOps and evaluation",
    fullName: "MLOps and Model Evaluation",
    summary: "Pipelines, registries, monitoring and staged rollout that make model changes routine and reversible.",
    headline: "Model releases that are tested, staged and simple to roll back.",
    intro:
      "We build the delivery platform around your models: training and evaluation pipelines, a registry, staged rollout and production monitoring. A model change then follows the same disciplined path as a code change, with evidence at each gate. The design works on a managed cloud platform or on open-source components inside your own network.",
    problems: [
      "Models are deployed by hand from a notebook, and only one person knows the steps.",
      "Nobody can say which data and code produced the model that is serving traffic today.",
      "Quality degraded quietly, and the first alert was a complaint from a business user.",
    ],
    capabilities: [
      {
        title: "Model CI/CD",
        desc: "Pipelines that train, evaluate, package and deploy models on each approved change, with automated quality gates and a registry that records the lineage of each version.",
      },
      {
        title: "Feature stores and data validation",
        desc: "Shared, versioned feature definitions served consistently to training and inference, with schema and distribution checks that catch bad data before it reaches a model.",
      },
      {
        title: "Drift and quality monitoring",
        desc: "Monitoring of input distributions, prediction patterns and, where labels arrive, live accuracy, with alerts routed to a named owner and tied to a response procedure.",
      },
      {
        title: "Shadow and canary rollout",
        desc: "New versions run beside the current model on mirrored or partial traffic, are compared on agreed metrics, and are then promoted or rolled back by the pipeline.",
      },
    ],
    useCases: [
      {
        title: "One release path for many models",
        desc: "Teams across the organization ship models through a shared pipeline template, with the same tests, approvals and audit record.",
      },
      {
        title: "Continuous evaluation of LLM applications",
        desc: "Prompt, retrieval and model changes are scored against a fixed evaluation set before release and sampled in production afterwards.",
      },
      {
        title: "Scheduled retraining",
        desc: "Models retrain on fresh data on a schedule or trigger, and are promoted only if they beat the version in service on held-out data.",
      },
    ],
    governance: [
      "Promotion to production requires a recorded approval, and the registry shows who approved which version and on what evidence.",
      "Lineage links each deployed model to its training data snapshot, code commit and evaluation results, which supports audit and incident review.",
      "Access to training data, model files and deployment controls is separated by role, with secrets held in a managed vault.",
    ],
    deployment: ["cloud", "on-premise", "air-gapped", "hybrid"],
    deliverables: [
      "Pipeline templates for training, evaluation and deployment",
      "Model registry and feature store configuration",
      "Monitoring dashboards with alert thresholds and owners",
      "Rollout and rollback procedures",
      "Platform documentation and onboarding for model teams",
    ],
    technology: [
      { purpose: "Pipelines and registry", tools: ["MLflow", "Kubeflow", "Argo Workflows", "GitHub Actions", "DVC"] },
      { purpose: "Features and serving", tools: ["Feast", "KServe", "Ray Serve", "BentoML"] },
      { purpose: "Monitoring and evaluation", tools: ["Evidently", "Prometheus", "Grafana", "Langfuse"] },
    ],
    faqs: [
      {
        question: "Do we need a full MLOps platform for a handful of models?",
        answer:
          "No. For one or two models, a registry, a scripted deployment and basic monitoring are enough, and anything more is overhead. We size the platform to the number of models and teams, and design it so that pieces can be added later.",
      },
      {
        question: "Should we adopt a managed service or assemble open-source tools?",
        answer:
          "If you are committed to one cloud, its managed ML platform usually means less to operate. Open-source components make sense when you need portability across clouds or have to run on-premise. We set out the operating cost of each option, not only the licensing cost.",
      },
      {
        question: "How is evaluating an LLM application different from a classical model?",
        answer:
          "There is rarely a single accuracy figure. Evaluation combines a curated test set, automated graders, human review of samples and checks on safety and cost. The pipeline principle is the same: each change is scored before release and tracked afterwards.",
      },
    ],
    related: ["cloud-deployment", "predictive-ml", "generative-ai"],
    metaTitle: "MLOps and Model Evaluation | Techsara",
    metaDescription:
      "Techsara sets up MLOps for model CI/CD, feature stores, drift and quality monitoring, and shadow or canary rollout, so model releases are tested and reversible.",
  },
  {
    slug: "cloud-deployment",
    group: "run",
    name: "Cloud AI deployment",
    fullName: "Cloud AI Deployment on AWS, Azure and GCP",
    summary: "AI workloads deployed in your AWS, Azure or GCP account as code, with cost and security designed in.",
    headline: "AI workloads in your own cloud account, defined in code and costed.",
    intro:
      "We deploy AI systems on AWS, Azure and Google Cloud inside accounts you own. The environment is defined as infrastructure-as-code, sized against expected load, and handed over with the observability and cost controls your platform team needs to run it.",
    problems: [
      "A proof of concept runs in someone's sandbox account, and nobody knows how to make it production-ready.",
      "The GPU bill arrived before anyone had set budgets, quotas or autoscaling.",
      "Security review is blocked because data paths, network boundaries and key ownership are undocumented.",
    ],
    capabilities: [
      {
        title: "Reference architectures as code",
        desc: "Networking, compute, storage and model endpoints defined in Terraform or the provider's native tooling, reviewed like application code and reproducible across environments.",
      },
      {
        title: "Cost engineering",
        desc: "Right-sized instances, autoscaling, committed and spot capacity, caching and model routing, with spend attributed to teams and features through tagging and budgets.",
      },
      {
        title: "Observability",
        desc: "Metrics, logs and traces for model endpoints and pipelines, covering latency, errors, token or GPU usage and saturation, with alerts that reach the on-call team.",
      },
      {
        title: "Security and networking",
        desc: "Private endpoints, least-privilege identity, customer-managed encryption keys, egress controls and private links to on-premise systems, documented in a data-flow diagram your security team can review.",
      },
    ],
    useCases: [
      {
        title: "Managed model endpoints",
        desc: "Applications call foundation models through the provider's managed service over private networking, with quotas, logging and fallbacks configured.",
      },
      {
        title: "Self-hosted inference on GPU",
        desc: "Open-weight models are served on GPU nodes in a managed Kubernetes cluster, with autoscaling that releases capacity during idle periods.",
      },
      {
        title: "Batch and training pipelines",
        desc: "Scheduled jobs process data and retrain models on transient compute that is released when the run ends.",
      },
    ],
    governance: [
      "Resources are deployed into accounts and subscriptions you own, under your identity provider and your organization's policies.",
      "Data residency is set by region and enforced with policy, and each managed model service is reviewed for how it stores and uses prompts.",
      "Architectures are designed to support your obligations under frameworks such as SOC 2, HIPAA or PCI DSS, while assessment and attestation stay with you and your auditors.",
    ],
    deployment: ["cloud", "hybrid"],
    deliverables: [
      "Infrastructure-as-code repository with environment configurations",
      "Architecture, network and data-flow diagrams",
      "Cost model with budgets, alerts and a tagging scheme",
      "Observability dashboards and on-call alerts",
      "Deployment guide and walkthrough for your platform team",
    ],
    technology: [
      { purpose: "Cloud platforms and model services", tools: ["AWS", "Microsoft Azure", "Google Cloud", "Amazon Bedrock", "Azure OpenAI"] },
      { purpose: "Infrastructure and delivery", tools: ["Terraform", "Kubernetes", "Helm", "Argo CD"] },
      { purpose: "Observability and cost", tools: ["OpenTelemetry", "Prometheus", "Grafana", "OpenCost"] },
    ],
    faqs: [
      {
        question: "Which cloud should we use for AI workloads?",
        answer:
          "Usually the one you already run on. Identity, networking, data and procurement are in place there, and each major provider offers capable managed model services. We recommend a second cloud only for a specific model, region or capacity need that the first cannot meet.",
      },
      {
        question: "Should we call a managed model API or host models ourselves?",
        answer:
          "A managed API is the sensible default: there are no GPUs to operate and you pay for what you use. Self-hosting is worth evaluating at sustained high volume, for fine-tuned open-weight models, or when policy requires it. We model both costs against your expected traffic before you commit.",
      },
      {
        question: "How do you keep GPU and token costs under control?",
        answer:
          "By treating cost as a design input. Budgets and alerts go in first, followed by autoscaling, caching, batching and routing of simpler requests to smaller models. Spend is tagged by team and feature, so whoever owns a cost can see it.",
      },
    ],
    related: ["mlops", "cloud-consulting", "hybrid-edge"],
    metaTitle: "Cloud AI Deployment on AWS, Azure and GCP | Techsara",
    metaDescription:
      "Techsara deploys AI workloads on AWS, Azure and GCP using infrastructure-as-code, with cost engineering, observability, security and private networking.",
  },
  {
    slug: "on-premise",
    group: "run",
    name: "On-premise and air-gapped AI",
    fullName: "On-Premise and Air-Gapped AI Deployment",
    summary: "Open-weight models served on your own GPUs, including in networks with no internet connection.",
    headline: "AI that runs on your hardware, inside your network, under your control.",
    intro:
      "We install and configure AI systems on infrastructure you own, from a single GPU server to a multi-node cluster, including environments with no outbound connectivity. The work covers hardware sizing, the serving stack, offline installation and updates, and the runbooks your operations team will rely on.",
    problems: [
      "Policy or regulation means prompts, documents and model outputs may not leave your network.",
      "GPU servers have been purchased, but there is no serving stack, scheduler or monitoring on them.",
      "A prototype built in the cloud depends on hosted APIs that the production environment cannot reach.",
    ],
    capabilities: [
      {
        title: "GPU cluster setup",
        desc: "Sizing, driver and runtime installation, scheduling with Kubernetes or Slurm, and storage and network configuration, validated with load tests before any application is deployed.",
      },
      {
        title: "Open-weight model hosting",
        desc: "Selection, quantization and serving of open-weight language, embedding and vision models behind an OpenAI-compatible API, sized to the memory and throughput of your hardware.",
      },
      {
        title: "Deployment patterns for regulated workloads",
        desc: "Network isolation, offline package mirrors, signed images and role-based access, arranged to support the controls your security and compliance teams have to evidence.",
      },
      {
        title: "Operations runbooks",
        desc: "Written procedures for model updates, node failure, capacity expansion, backup and restore, and patching without internet access, rehearsed with your operators before handover.",
      },
    ],
    useCases: [
      {
        title: "Private assistant for sensitive documents",
        desc: "Staff query privileged, confidential or patient-related material through a model that runs entirely on servers in your facility.",
      },
      {
        title: "Air-gapped analysis environment",
        desc: "Language and vision models are installed from verified offline media into an isolated network, with updates brought in through a controlled transfer process.",
      },
      {
        title: "Shared internal model platform",
        desc: "Several teams consume one set of hosted models through a gateway with quotas, usage accounting and access control.",
      },
    ],
    governance: [
      "The stack is built to run with no outbound connectivity: telemetry, licensing checks and model downloads are disabled or pointed at internal mirrors.",
      "Model weights, container images and packages are checksummed and scanned before import, with their provenance and licensing terms recorded.",
      "Deployments are designed to support your HIPAA or FedRAMP obligations, while authorization itself rests with your organization and its assessors.",
    ],
    deployment: ["on-premise", "air-gapped"],
    deliverables: [
      "Hardware sizing recommendation and bill of materials",
      "Installed and load-tested model serving stack",
      "Offline installation bundle and update procedure",
      "Monitoring, logging and capacity dashboards",
      "Operations runbooks and training sessions for operators",
    ],
    technology: [
      { purpose: "Open-weight models", tools: ["Llama", "Mistral", "Gemma", "Phi"] },
      { purpose: "Model serving", tools: ["vLLM", "llama.cpp", "Ollama", "NVIDIA NIM"] },
      {
        purpose: "Cluster and operations",
        tools: ["Kubernetes", "NVIDIA GPU Operator", "Slurm", "Harbor", "Prometheus"],
      },
    ],
    faqs: [
      {
        question: "Will open-weight models be good enough compared with hosted ones?",
        answer:
          "For many tasks, yes: retrieval-based question answering, extraction, summarization and classification are within reach of current open-weight models. The largest hosted models still lead on the hardest reasoning tasks. We test candidate models on your evaluation set so that any gap is known before hardware is bought.",
      },
      {
        question: "What hardware do we need?",
        answer:
          "That is set by the model size, the number of concurrent users and the response time you need. We size from a measured load test instead of a rule of thumb, and where a smaller or quantized model meets the requirement we recommend the smaller footprint.",
      },
      {
        question: "How are models and software updated without internet access?",
        answer:
          "Updates are assembled and scanned outside the isolated network, moved in on approved media or through a one-way transfer gateway, and verified by checksum before installation. The procedure is documented and rehearsed so that your team can run it without us.",
      },
    ],
    related: ["hybrid-edge", "generative-ai", "mlops"],
    metaTitle: "On-Premise and Air-Gapped AI Deployment | Techsara",
    metaDescription:
      "Techsara deploys AI on your own hardware, including air-gapped networks: GPU cluster setup, open-weight model hosting and runbooks for regulated workloads.",
  },
  {
    slug: "hybrid-edge",
    group: "run",
    name: "Hybrid and edge AI",
    fullName: "Hybrid and Edge AI Deployment",
    summary:
      "Workloads split across cloud, site and device, with models sized for constrained hardware and patchy links.",
    headline: "Models that keep working at the edge when the connection does not.",
    intro:
      "We design AI systems that span cloud, on-premise and edge devices, placing each part of the workload where latency, cost and data rules say it belongs. On the device side, that means compressing models to fit the hardware, updating them remotely and designing for periods with no connectivity.",
    problems: [
      "The model is too large or too slow for the gateway, camera or handheld it has to run on.",
      "Sites lose connectivity regularly, and the application stops working when they do.",
      "Devices in the field run different model versions, and there is no reliable record of which is where.",
    ],
    capabilities: [
      {
        title: "Edge optimization",
        desc: "Quantization, pruning and distillation into a smaller model, so the workload fits the memory, power and latency budget of the target chip, with accuracy re-tested at each step.",
      },
      {
        title: "Federated learning",
        desc: "Training across devices or sites so that raw data stays where it was collected and only model updates are shared, with secure aggregation where the threat model calls for it.",
      },
      {
        title: "Over-the-air model updates",
        desc: "Signed, versioned model packages delivered to a device fleet in stages, with health checks, automatic rollback and a record of which version runs on which device.",
      },
      {
        title: "Offline-first design",
        desc: "Local inference, queuing and synchronization, so the application keeps working without a connection and reconciles with central systems when one returns.",
      },
    ],
    useCases: [
      {
        title: "On-device inspection and detection",
        desc: "Vision or sensor models run on equipment in a plant, store or vehicle and send only results and selected samples upstream.",
      },
      {
        title: "Split inference between device and cloud",
        desc: "A small local model handles routine cases immediately and passes difficult ones to a larger model in the cloud or on a central server.",
      },
      {
        title: "Learning across sites without pooling data",
        desc: "Hospitals, branches or plants improve a shared model while each keeps its own records on site.",
      },
    ],
    governance: [
      "Model packages are signed and verified on the device before loading, and each device authenticates to the update service with its own credential.",
      "Raw data can be processed and discarded locally, so only derived results or model updates cross a site or jurisdiction boundary.",
      "Models and cached data on a device are encrypted at rest, with remote revocation for hardware that is lost or retired.",
    ],
    deployment: ["hybrid", "edge"],
    deliverables: [
      "Workload placement design across cloud, site and device",
      "Optimized model builds for each target hardware profile",
      "Update service with staged rollout and rollback",
      "Fleet dashboard showing device health and model versions",
      "Field operations guide for provisioning and recovery",
    ],
    technology: [
      { purpose: "On-device runtimes", tools: ["ONNX Runtime", "LiteRT", "ExecuTorch", "TensorRT", "OpenVINO"] },
      {
        purpose: "Edge platforms and fleet management",
        tools: ["NVIDIA Jetson", "AWS IoT Greengrass", "Azure IoT Edge", "K3s"],
      },
      { purpose: "Federated learning", tools: ["Flower", "NVIDIA FLARE", "OpenFL"] },
    ],
    faqs: [
      {
        question: "Do we need federated learning?",
        answer:
          "Usually not. If data can lawfully be brought together, central training is simpler, easier to debug and tends to produce better models. Federated learning is worth its complexity when data cannot leave the sites that hold it and those sites still need a shared model.",
      },
      {
        question: "How much accuracy is lost when a model is compressed for the edge?",
        answer:
          "It varies by model and task, so we measure it instead of quoting a figure. Each compression step is evaluated on your test set, and you decide the trade-off between accuracy, speed and hardware cost with the results in front of you.",
      },
      {
        question: "What decides whether inference runs on the device or in the cloud?",
        answer:
          "Four things: how quickly a response is needed, whether the connection can be relied on, whether the data may leave the site, and what the hardware costs across the fleet. Many systems end up split, with a small model on the device and a larger one behind it.",
      },
    ],
    related: ["on-premise", "computer-vision", "cloud-deployment"],
    metaTitle: "Hybrid and Edge AI Deployment | Techsara",
    metaDescription:
      "Techsara builds hybrid and edge AI: quantization and distillation, federated learning, over-the-air model updates and offline-first design for device fleets.",
  },
  {
    slug: "ai-strategy",
    group: "advise",
    name: "AI strategy and readiness",
    fullName: "AI Strategy and Readiness Consulting",
    summary:
      "An assessment of data, platform and governance, and a ranked plan for which AI use cases to pursue first.",
    headline: "A ranked plan for AI that leadership and engineering can both act on.",
    intro:
      "We assess where your organization stands on data, infrastructure, skills and governance, then work with business and technical leads to rank candidate use cases by value, feasibility and risk. The output is a short list of what to build, what to buy and what to leave alone, with the reasoning written down.",
    problems: [
      "There is a long list of AI ideas and no agreed way to choose between them.",
      "Several pilots have run, none has reached production, and it is unclear why.",
      "The board is asking about AI risk, and there is no policy on who may use which tools with which data.",
    ],
    capabilities: [
      {
        title: "Readiness assessment",
        desc: "A structured review of data quality and access, platform and tooling, team skills and operating processes, scored against what your shortlisted use cases would require.",
      },
      {
        title: "Use-case prioritization",
        desc: "Workshops and analysis that rank candidate use cases on business value, data availability, technical feasibility and risk, producing a sequenced roadmap with named owners.",
      },
      {
        title: "Build, buy or partner analysis",
        desc: "For each priority use case, a comparison of commercial products, in-house development and partner delivery on total cost, control, lock-in and time to a usable result.",
      },
      {
        title: "Governance and risk framework",
        desc: "Policies, roles and review steps for approving AI use cases, covering data handling, model risk, vendor terms and human oversight, scaled to the size of your organization.",
      },
    ],
    useCases: [
      {
        title: "Review before a budget decision",
        desc: "Leadership gets an outside view of which proposed AI initiatives are feasible with the data, platform and people already in place.",
      },
      {
        title: "Pilot review and restart",
        desc: "Stalled pilots are examined for the real blocker, whether data, integration, ownership or evaluation, and are then re-scoped or stopped.",
      },
      {
        title: "Acceptable-use and approval policy",
        desc: "A working policy for staff use of AI tools and a lightweight intake process for new use cases, agreed with legal, security and business leads.",
      },
    ],
    governance: [
      "The risk framework is mapped to recognized references such as the NIST AI Risk Management Framework and, where relevant, the risk categories of the EU AI Act.",
      "Each use case is assessed for the data it touches, the decisions it influences and the human oversight it needs before it enters the roadmap.",
      "Recommendations include buying a product or not proceeding where that is the better answer, and the reasoning is documented for your own review.",
    ],
    deployment: ["cloud", "on-premise", "air-gapped", "hybrid", "edge"],
    deliverables: [
      "Readiness assessment report with scored findings",
      "Prioritized use-case portfolio and sequenced roadmap",
      "Build, buy or partner recommendation for each priority use case",
      "AI governance policy and use-case intake template",
      "Executive briefing and working session with delivery teams",
    ],
    technology: [
      {
        purpose: "Methods",
        tools: [
          "Stakeholder interviews",
          "Data and infrastructure audit",
          "Use-case scoring workshops",
          "Cost and effort modeling",
        ],
      },
      {
        purpose: "Reference frameworks",
        tools: ["NIST AI Risk Management Framework", "EU AI Act risk categories", "MITRE ATLAS"],
      },
      {
        purpose: "Working documents",
        tools: ["Use-case scorecard", "Capability maturity map", "Risk register", "Roadmap with decision gates"],
      },
    ],
    faqs: [
      {
        question: "We already know what we want to build. Do we need a strategy engagement?",
        answer:
          "Probably not. If the use case, owner, data and success measure are clear, go straight to a scoped build with an evaluation plan. A strategy engagement is useful when there are competing ideas, unclear ownership or open questions about data and risk.",
      },
      {
        question: "Will the assessment simply recommend building everything with you?",
        answer:
          "No. The analysis covers buying an existing product, building in-house, working with a partner and not proceeding. We expect some recommendations to point away from custom development, and the deliverables are written so that another team could act on them.",
      },
      {
        question: "Who needs to be involved from our side?",
        answer:
          "A business sponsor who can make trade-offs, the people who own the data and platforms, and representatives from security, legal or risk. Their time is needed for interviews and workshops, and without it the findings are guesswork.",
      },
    ],
    related: ["cloud-consulting", "generative-ai", "predictive-ml"],
    metaTitle: "AI Strategy and Readiness Consulting | Techsara",
    metaDescription:
      "Techsara assesses AI readiness, prioritizes use cases, compares build, buy and partner options, and sets up a governance and risk framework you can act on.",
  },
  {
    slug: "cloud-consulting",
    group: "advise",
    name: "Cloud architecture and cost engineering",
    fullName: "Cloud Architecture and Cost Engineering",
    summary: "Architecture, migration and FinOps reviews that show where cloud cost, risk and performance stand.",
    headline: "A clear view of what your cloud costs, why, and what to change first.",
    intro:
      "We review and design cloud architecture for data and AI workloads, treating cost as an engineering property alongside security and performance. Engagements end with findings ranked by impact and effort and, where you want it, with the changes implemented as code.",
    problems: [
      "Cloud spend keeps rising, and nobody can attribute it to products, teams or customers.",
      "A migration is planned, but the dependencies between systems have not been mapped.",
      "The architecture grew one project at a time, and an audit or outage has exposed the gaps.",
    ],
    capabilities: [
      {
        title: "Migration architecture",
        desc: "Dependency mapping, a target architecture and a wave plan for moving workloads to or between clouds, with cutover and rollback steps defined for each wave.",
      },
      {
        title: "FinOps cost review",
        desc: "Analysis of billing data to find idle, oversized and uncommitted resources, plus tagging, showback and budget practices so that teams see and own their spend.",
      },
      {
        title: "Security and compliance posture",
        desc: "Review of identity, network boundaries, encryption, logging and configuration against recognized benchmarks, with findings mapped to the controls your auditors ask about.",
      },
      {
        title: "Performance benchmarking",
        desc: "Load tests and profiling of critical paths, comparing instance types, storage tiers and configurations so that capacity decisions rest on measurements from your own workload.",
      },
    ],
    useCases: [
      {
        title: "Cost review before a commitment",
        desc: "Usage is analyzed ahead of a reserved-capacity or enterprise agreement decision, so the commitment reflects what is actually needed.",
      },
      {
        title: "Data platform migration",
        desc: "A warehouse or analytics stack is moved to a new platform in stages, with parallel runs to confirm results match before the old system is retired.",
      },
      {
        title: "Architecture review ahead of an audit",
        desc: "Accounts are assessed against a well-architected framework and a security benchmark, and gaps are prioritized with remediation steps.",
      },
    ],
    governance: [
      "Reviews are carried out with read-only access scoped to the accounts in question, and that access is removed when the engagement ends.",
      "Findings on identity, encryption and logging are mapped to the control frameworks you report against, to support your own audit evidence.",
      "Recommended guardrails are delivered as policy-as-code, so they are enforced in the pipeline and not left in a document.",
    ],
    deployment: ["cloud", "hybrid"],
    deliverables: [
      "Current-state architecture and dependency map",
      "Cost analysis with opportunities ranked by effort and effect",
      "Security and compliance posture findings",
      "Benchmark results and capacity recommendations",
      "Target architecture and remediation backlog",
    ],
    technology: [
      {
        purpose: "Methods",
        tools: [
          "Well-architected reviews",
          "Dependency and workload mapping",
          "Billing data analysis",
          "Load testing and profiling",
        ],
      },
      {
        purpose: "Infrastructure and policy as code",
        tools: ["Terraform", "OpenTofu", "Open Policy Agent", "Checkov"],
      },
      {
        purpose: "Cost and performance tooling",
        tools: ["AWS Cost Explorer", "Microsoft Cost Management", "OpenCost", "Grafana", "k6"],
      },
    ],
    faqs: [
      {
        question: "How much can we expect to save?",
        answer:
          "We will not quote a figure before looking at your billing data, and you should be wary of anyone who does. The review identifies specific changes with their estimated effect and effort, and you choose which to make.",
      },
      {
        question: "Should we go multi-cloud?",
        answer:
          "Most organizations are better served by running one cloud well. Multi-cloud adds operating cost and is justified by a concrete need such as a specific service, a regulatory requirement or an acquisition. We will say when the simpler option is the right one.",
      },
      {
        question: "Do you only write the report, or do you implement the changes too?",
        answer:
          "Either. Some teams want findings and a backlog to work through themselves, and others want the changes made as infrastructure-as-code with their engineers reviewing. The report is written to stand on its own in both cases.",
      },
    ],
    related: ["cloud-deployment", "ai-strategy", "mlops"],
    metaTitle: "Cloud Architecture and Cost Engineering | Techsara",
    metaDescription:
      "Techsara reviews cloud architecture for migration planning, FinOps cost review, security and compliance posture, and performance benchmarking of your workloads.",
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function getServiceSlugs(): string[] {
  return SERVICES.map((service) => service.slug);
}

export function getServicesByGroup(group: ServiceGroup): Service[] {
  return SERVICES.filter((service) => service.group === group);
}
