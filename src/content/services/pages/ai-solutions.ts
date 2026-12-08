import { approvedCompanyCapabilities } from "@/config/capabilities";
import type { ServiceLandingPageContent } from "@/components/services/landing";

export const aiSolutionsContent: ServiceLandingPageContent = {
  slug: "ai-solutions",
  canonicalPath: "/services/ai-solutions",
  divisionSlug: "ai-intelligent-automation",
  divisionTitle: "AI & Intelligent Automation",
  breadcrumbLabel: "AI Solutions",
  seo: {
    title: "Custom AI Solutions & Applied Machine Learning in Bangladesh",
    description:
      "GENZ DIGITAL designs custom AI applications, machine learning solutions, AI-powered business systems, intelligent data processing pipelines, and enterprise AI integrations with clear validation guardrails.",
    keywords: [
      "AI solutions Bangladesh",
      "custom AI application development",
      "machine learning solutions Bangladesh",
      "enterprise AI integration",
      "intelligent data processing",
    ],
  },
  hero: {
    eyebrow: "AI & Intelligent Automation • Applied AI Engineering",
    h1: "Applied AI Solutions & Machine Learning Systems Grounded in Enterprise Reality.",
    subtitle:
      "We build custom AI applications, machine learning pipelines, intelligent data processing services, and enterprise AI integrations designed around verifiable outputs, data privacy, and human oversight.",
    highlights: [
      "Custom AI Applications & Domain Models",
      "Retrieval-Augmented Enterprise Knowledge Systems",
      "Structured & Unstructured Data Processing",
      "API-Driven Integration Into Existing Business Software",
    ],
    visual: {
      src: "/images/homepage/division-ai.jpg",
      alt: "GENZ DIGITAL applied artificial intelligence architecture visual",
      captionTitle: "Deterministic Guardrails Around Probabilistic Models",
      captionSubtitle: "Python • PyTorch • ONNX Runtime • RAG & Validation Layers",
    },
  },
  introduction: {
    eyebrow: "Engineering Pragmatism",
    title:
      "Useful enterprise AI starts with clean data pipelines and measurable business constraints — not hype.",
    paragraphs: [
      "Many AI prototypes look impressive in isolated demos yet fail in daily business operations because they lack data hygiene, deterministic validation, access controls, or clean integration into existing enterprise databases.",
      "GENZ DIGITAL approaches AI Solutions as disciplined software and data engineering. We evaluate whether an operational problem truly requires machine learning or LLM orchestration, build clean Python and TypeScript pipelines around approved models, and design review guardrails so your team stays in control of critical business decisions.",
    ],
    pillars: [
      {
        title: "Feasibility Before Commitment",
        description:
          "Every custom machine learning or AI initiative starts by inspecting real sample data, edge cases, and latency requirements before writing production code.",
      },
      {
        title: "Controlled Data Boundaries",
        description:
          "Role-scoped retrieval, audit logging, and private-cloud or on-premise runtime options protect sensitive corporate documents and operational records.",
      },
      {
        title: "Measurable Evaluation & Fallbacks",
        description:
          "Confidence thresholds, structured schema validation, and explicit fallback paths ensure uncertain model predictions are flagged rather than silently executed.",
      },
    ],
  },
  problems: {
    eyebrow: "Business Problems Addressed",
    title: "Turning Scattered Data & Slow Decisions Into Structured Intelligence",
    description:
      "Where applied AI and machine learning provide practical value inside commercial and industrial organizations.",
    items: [
      {
        number: "01",
        problem: "Institutional Knowledge Locked Across Thousands of Unstructured Files",
        resolution:
          "Build permission-aware RAG knowledge systems that index internal SOPs, manuals, and policies with source citations rather than ungrounded responses.",
      },
      {
        number: "02",
        problem: "Forecasting & Anomaly Detection Relying Purely on Manual Spreadsheets",
        resolution:
          "Engineer structured data pipelines and scoped machine learning models that surface demand shifts, operational outliers, and risk indicators for analyst review.",
      },
      {
        number: "03",
        problem: "Standalone AI Tools Disconnected From Core ERP & Operations Software",
        resolution:
          "Embed AI inference directly into your existing web applications and databases through versioned REST or GraphQL APIs with proper authentication.",
      },
      {
        number: "04",
        problem: "Uncertainty Around Model Reliability & Data Privacy",
        resolution:
          "Establish clear evaluation benchmarks on your real data, confidence thresholds, human review queues, and isolated hosting topologies.",
      },
    ],
  },
  capabilities: {
    eyebrow: "AI Solutions Capabilities",
    title: "Five Core Applied AI Capabilities",
    description:
      "Clearly scoped between ready-to-engineer application capabilities and data-dependent custom machine learning pilots.",
    items: [
      {
        code: "AI 01",
        maturityLabel: "Available Capability",
        title: "Custom AI Applications",
        description:
          "Purpose-built web and internal software applications incorporating LLM orchestration, semantic search, summarization, and structured decision support.",
        highlights: [
          "Full-stack Next.js, TypeScript & Python application delivery",
          "Citation-grounded RAG over internal document repositories",
          "Role-scoped access & usage audit logging",
        ],
      },
      {
        code: "AI 02",
        maturityLabel: "Pilot / Custom Scope",
        title: "Machine Learning Solutions",
        description:
          "Domain-scoped classification, forecasting, and anomaly-detection models trained or fine-tuned after verifying historical dataset quality.",
        highlights: [
          "Data quality audit & feature engineering in Python",
          "Model experimentation in PyTorch & ONNX Runtime export",
          "Clear offline evaluation metrics before production rollout",
        ],
      },
      {
        code: "AI 03",
        maturityLabel: "Available Capability",
        title: "AI-Powered Business Systems",
        description:
          "Upgrading operational portals, reporting platforms, and customer or internal workspaces with contextual recommendations and smart search.",
        highlights: [
          "Natural-language query layers over approved data views",
          "Automated categorization & priority triage inside business apps",
          "Deterministic business rules protecting financial & legal records",
        ],
      },
      {
        code: "AI 04",
        maturityLabel: "Available Capability",
        title: "Intelligent Data Processing",
        description:
          "Structured ingestion pipelines transforming raw PDFs, logs, forms, and mixed operational records into clean, queryable PostgreSQL datasets.",
        highlights: [
          "Schema-enforced extraction & normalization pipelines",
          "Deduplication, enrichment & exception routing",
          "Seamless handoff to Business Intelligence dashboards",
        ],
      },
      {
        code: "AI 05",
        maturityLabel: "Available Capability",
        title: "AI Integration",
        description:
          "Connecting approved commercial or self-hosted AI models cleanly into existing ERP, CRM, portals, and internal services via resilient APIs.",
        highlights: [
          "Rate-limited, observable inference middleware",
          "Caching, retry handling & graceful fallback controls",
          "Zero unnecessary disruption to legacy database schemas",
        ],
      },
    ],
  },
  techStack: {
    eyebrow: "Approved AI Technology Stack",
    title: "Standardized AI, Data & Runtime Foundations",
    description:
      "Every AI solution is engineered exclusively with GENZ DIGITAL's approved software, ML, and infrastructure stack.",
    groups: [
      {
        category: "AI & Machine Learning Runtime",
        role: "Model orchestration, retrieval pipelines, and portable inference execution",
        technologies: [...approvedCompanyCapabilities.aiAndVision.coreAiFrameworks],
      },
      {
        category: "Application & API Integration",
        role: "User interfaces, business rules, and reliable enterprise connectivity",
        technologies: [
          "TypeScript",
          "Next.js",
          "Node.js",
          "REST & GraphQL APIs",
          "PostgreSQL",
          "Redis",
        ],
      },
      {
        category: "Deployment & Access Governance",
        role: "Containerized hosting, role isolation, and network security alignment",
        technologies: [
          ...approvedCompanyCapabilities.aiAndVision.runtimeAndGovernance,
        ],
      },
      {
        category: "Cross-Division Alignment",
        role: "Optional alignment with data center compute, BI, and security assurance",
        technologies: [
          "Business Intelligence & Reporting",
          "Enterprise IT Infrastructure & Data Centers",
          "Cybersecurity Hardening & Security Assessments",
        ],
      },
    ],
  },
  architectureIllustration: {
    eyebrow: "Technology Architecture Illustration",
    title: "Reference Enterprise AI Application Pipeline",
    description:
      "How GENZ DIGITAL structures data ingestion, model inference, deterministic guardrails, and application delivery.",
    stages: [
      {
        step: "STAGE 01",
        title: "Governed Data Ingestion",
        component: "Documents • Databases • APIs",
        description:
          "Approved internal sources are cleaned, chunked, or normalized with role metadata preserved.",
      },
      {
        step: "STAGE 02",
        title: "Inference & Retrieval Layer",
        component: "Python • PyTorch • RAG / LLM",
        description:
          "Scoped queries invoke retrieval or ML inference through containerized, observable Python services.",
      },
      {
        step: "STAGE 03",
        title: "Validation & Guardrails",
        component: "Schema Checks • Confidence Rules",
        description:
          "Outputs pass structured validation, citation checks, and confidence thresholds before reaching users.",
      },
      {
        step: "STAGE 04",
        title: "Business System Delivery",
        component: "Next.js Portal • REST API • Audit Log",
        description:
          "Verified insights surface inside business apps with full audit trails and human override options.",
      },
    ],
    footnote:
      "Reference architecture illustration. Hosting topology (cloud vs. on-premise Linux server) and model choices are finalized during technical discovery.",
  },
  governance: {
    eyebrow: "Capability Clarity & AI Realism",
    title: "Transparent Expectations for Enterprise AI Systems",
    description:
      "We distinguish clearly between standard engineering capabilities and data-dependent custom research or demonstrations.",
    capabilityClarity: {
      heading: "Available vs. Feasibility-Scoped Capabilities",
      availablePoints: [
        "Custom AI web applications, citation-backed RAG search, and API integrations into existing software.",
        "Structured data processing pipelines, schema validation layers, and PostgreSQL/Redis operational storage.",
        "Containerized deployment on cloud or approved on-premise Linux infrastructure.",
      ],
      scopedOrDemoPoints: [
        "Custom-trained domain machine learning models require a preliminary data audit and pilot phase to validate sample volume and label quality.",
        "Proprietary legacy ERP or third-party vendor integrations depend on available APIs, exports, or documented connectors.",
      ],
    },
    accuracyAndLimits: {
      heading: "Probabilistic Systems — No Unrealistic 100% Accuracy Promises",
      body: "Machine learning and generative AI models are probabilistic by nature. Output quality depends on source data cleanliness, domain variability, and ongoing maintenance. GENZ DIGITAL does not promise perfect or error-free AI accuracy; instead, we engineer measurable evaluation benchmarks, confidence thresholds, source citations, and human-in-the-loop review workflows for high-stakes business decisions.",
    },
  },
  process: {
    eyebrow: "AI Implementation Methodology",
    title: "De-Risking AI Delivery Through Data Validation & Staged Pilots",
    description:
      "We avoid open-ended experiments by gating engineering spend behind verifiable data and pilot milestones.",
    steps: [
      {
        step: "01",
        title: "Use-Case & Data Readiness Audit",
        detail:
          "Evaluate whether AI is the right technical fit, inspect representative data samples, and define concrete success criteria.",
      },
      {
        step: "02",
        title: "Architecture & Privacy Design",
        detail:
          "Select approved models, hosting boundaries, access permissions, and validation guardrails aligned with confidentiality needs.",
      },
      {
        step: "03",
        title: "Focused Prototype & Benchmark",
        detail:
          "Test accuracy, latency, and edge cases against a curated evaluation dataset before full production engineering.",
      },
      {
        step: "04",
        title: "Production Pipeline & UI Engineering",
        detail:
          "Build resilient inference APIs, human-review interfaces, error fallbacks, and structured logging.",
      },
      {
        step: "05",
        title: "System Integration & Security QA",
        detail:
          "Connect cleanly into business applications and verify role boundaries, prompt/input sanitization, and load stability.",
      },
      {
        step: "06",
        title: "Deployment & Observed Operation",
        detail:
          "Launch with clear operational runbooks and optional ongoing monitoring or model-tuning engagements where scoped.",
      },
    ],
  },
  industries: {
    eyebrow: "Business Use Cases",
    title: "Practical AI Applications Across Enterprise Sectors",
    description:
      "Representative ways organizations apply custom AI solutions responsibly.",
    useCases: [
      {
        industry: "Corporate & Legal Operations",
        scenario:
          "Internal policy, SOP, and contract search assistants providing cited answers restricted by user department.",
        outcomeFocus: "Faster information retrieval with verifiable citations",
      },
      {
        industry: "Manufacturing & Supply Chain",
        scenario:
          "Structured operational log processing and demand/maintenance trend analysis feeding planner review dashboards.",
        outcomeFocus: "Earlier operational visibility for planning teams",
      },
      {
        industry: "Banking & Financial Services",
        scenario:
          "Internal compliance knowledge lookup and structured client-document pre-screening with mandatory analyst sign-off.",
        outcomeFocus: "Reduced manual lookup friction under strict review",
      },
      {
        industry: "Retail & Distribution",
        scenario:
          "Intelligent product catalog normalization, SKU enrichment, and regional sales pattern analytics.",
        outcomeFocus: "Cleaner multi-channel catalog and inventory insight",
      },
      {
        industry: "Healthcare Administration",
        scenario:
          "Non-diagnostic administrative document sorting, operational scheduling analysis, and internal SOP assistants.",
        outcomeFocus: "Lower administrative burden without clinical overreach",
      },
      {
        industry: "Technology & SaaS Companies",
        scenario:
          "Embedding semantic search, summarization, or intelligent data pipelines into existing customer-facing web products.",
        outcomeFocus: "Practical product differentiation on maintainable APIs",
      },
    ],
  },
  showcase: {
    eyebrow: "Reference Demonstrations",
    title: "Sample AI Solution Architectures",
    description:
      "Clearly labeled demonstration blueprints illustrating how GENZ DIGITAL structures applied AI projects.",
    notice:
      "These showcase items are sample architectural demonstrations prepared to illustrate our AI engineering methodology. Authorized client deployments will be shared only with formal approval.",
    items: [
      {
        title: "Permission-Aware Enterprise Knowledge & SOP Assistant",
        domain: "Custom AI Application",
        summary:
          "A demonstration RAG web application allowing staff to query thousands of internal engineering manuals and HR policies while strictly respecting departmental access permissions and citing exact source sections.",
        keyComponents: [
          "Document ingestion pipeline with metadata-filtered retrieval",
          "Explicit refusal when source documents lack an answer",
          "PostgreSQL audit log tracking queries and referenced files",
        ],
        tags: ["Python", "RAG Pipelines", "Next.js", "RBAC"],
      },
      {
        title: "Unstructured Commercial Data Normalization Pipeline",
        domain: "Intelligent Data Processing",
        summary:
          "A reference data processing service converting heterogeneous supplier sheets, PDFs, and operational exports into validated PostgreSQL tables ready for executive reporting.",
        keyComponents: [
          "Schema-enforced extraction with automated anomaly flagging",
          "Human review queue for low-confidence fields",
          "REST API output connected to BI dashboards",
        ],
        tags: ["Python", "PostgreSQL", "Validation Guardrails"],
      },
      {
        title: "On-Premise Containerized ML Inference Service",
        domain: "AI Integration",
        summary:
          "A demonstration Linux-hosted ONNX Runtime inference API serving tabular classification scores to an internal operations portal without sending sensitive records to external public endpoints.",
        keyComponents: [
          "Portable ONNX Runtime execution inside Docker containers",
          "Versioned REST endpoint with latency & confidence logging",
          "Isolated VLAN deployment inside enterprise infrastructure",
        ],
        tags: ["PyTorch", "ONNX Runtime", "Docker", "Linux"],
      },
    ],
  },
  faqs: {
    eyebrow: "AI Solutions FAQ",
    title: "Practical Answers for Decision-Makers",
    description:
      "Clarifying data readiness, privacy, accuracy expectations, and integration scope.",
    items: [
      {
        question:
          "Do we need massive datasets before exploring an AI solution?",
        answer:
          "Not always. Retrieval-augmented knowledge systems and structured data-processing tools can deliver value over existing internal documents and databases. Custom-trained machine learning models, however, do require sufficient representative historical records, which we evaluate honestly during discovery.",
      },
      {
        question: "Can AI workloads run on our own servers for data privacy?",
        answer:
          "Depending on model size and hardware budget, yes. We can deploy containerized Python and ONNX Runtime workloads on private-cloud or on-premise Linux servers with appropriate compute hardware.",
      },
      {
        question:
          "How do you prevent AI hallucinations or inaccurate outputs from corrupting our business data?",
        answer:
          "We never allow raw probabilistic outputs to overwrite critical business records unchecked. We enforce strict JSON schemas, source citations, confidence thresholds, and human-in-the-loop approval queues wherever accuracy is critical.",
      },
      {
        question:
          "What is the difference between AI Solutions and AI Automation?",
        answer:
          "AI Solutions focuses on custom AI applications, machine learning models, and intelligent data processing, while AI Automation focuses specifically on automating repetitive business workflows, document processing, and assistant-driven operational routing.",
      },
      {
        question: "Can you integrate AI capabilities into our existing software?",
        answer:
          "Yes, provided your existing system exposes APIs, webhooks, or structured database interfaces. We verify integration feasibility upfront before committing to scope.",
      },
    ],
  },
  related: {
    eyebrow: "Related Engineering Services",
    title: "Complementary AI, Software & Security Capabilities",
    description:
      "Combine applied AI solutions with workflow automation, custom portals, or infrastructure readiness.",
    refs: [
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "ai-automation",
      },
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "computer-vision",
      },
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "intelligent-video-analytics",
      },
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "business-intelligence",
      },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "custom-software-development",
      },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "api-system-integration",
      },
    ],
  },
  cta: {
    eyebrow: "AI Feasibility & Architecture Review",
    title: "Evaluating Where Applied AI Actually Fits Your Business?",
    description:
      "Speak with GENZ DIGITAL's engineering team for an objective feasibility discussion grounded in your data, systems, and operational goals.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore AI & Intelligent Automation Division",
    secondaryHref: "/services/ai-intelligent-automation",
  },
};
