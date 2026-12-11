import { approvedCompanyCapabilities } from "@/config/capabilities";
import type { ServiceLandingPageContent } from "@/components/services/landing";

export const aiAutomationContent: ServiceLandingPageContent = {
  slug: "ai-automation",
  canonicalPath: "/services/ai-automation",
  divisionSlug: "ai-intelligent-automation",
  divisionTitle: "AI & Intelligent Automation",
  breadcrumbLabel: "AI Automation",
  seo: {
    title: "AI Business Workflow & Document Automation Services in Bangladesh",
    description:
      "GENZ DIGITAL builds business workflow automation, AI document processing, intelligent process automation, custom AI assistants and chatbots, and reliable enterprise system integrations.",
    keywords: [
      "AI automation Bangladesh",
      "business workflow automation",
      "AI document processing OCR",
      "intelligent process automation",
      "enterprise AI assistants and chatbots",
    ],
  },
  hero: {
    eyebrow: "AI & Intelligent Automation • Operational Efficiency",
    h1: "Intelligent Workflow & Document Automation Engineered With Human Oversight.",
    subtitle:
      "Streamline repetitive back-office routing, extract structured fields from invoices and forms, deploy scoped internal or customer AI assistants, and connect automated pipelines cleanly into your business systems.",
    highlights: [
      "End-to-End Business Workflow Automation",
      "Structured OCR & AI Document Processing",
      "Scoped AI Assistants & Support Chatbots",
      "API & Webhook Enterprise System Integration",
    ],
    visual: {
      src: "/images/solutions/solution-ai-automation.webp",
      alt: "GENZ DIGITAL intelligent workflow and document automation architecture visual",
      captionTitle: "Automated Routing With Audit-Ready Review",
      captionSubtitle: "Workflow Orchestration • OCR Extraction • Human-in-the-Loop",
    },
  },
  introduction: {
    eyebrow: "Process Engineering Focus",
    title:
      "Automation only saves time when exceptions are handled cleanly and integrations never drop data silently.",
    paragraphs: [
      "Across finance, procurement, HR, logistics, and customer support, skilled staff lose hours every week copying figures from PDFs, sorting incoming inquiries, and updating the same record across three separate systems.",
      "GENZ DIGITAL combines deterministic workflow orchestration with targeted AI processing — using LLMs and OCR where inputs are unstructured, while relying on strict validation rules, retry queues, and human approval steps wherever operational accuracy matters.",
    ],
    pillars: [
      {
        title: "Human-in-the-Loop by Design",
        description:
          "Low-confidence extractions, policy exceptions, and financial thresholds automatically pause in a clean review queue for staff verification.",
      },
      {
        title: "Observable, Fault-Tolerant Pipelines",
        description:
          "Every automated job logs its input, transformation steps, validation results, and downstream API responses for full operational traceability.",
      },
      {
        title: "Pragmatic Tooling Over Fragile Macros",
        description:
          "We engineer clean API-backed automation services rather than brittle screen-scraping scripts that break whenever a vendor updates its UI.",
      },
    ],
  },
  problems: {
    eyebrow: "Operational Bottlenecks Addressed",
    title: "Removing Repetitive Manual Work Without Sacrificing Control",
    description:
      "Common workflow friction points where structured AI automation creates immediate operational relief.",
    items: [
      {
        number: "01",
        problem: "Manual Re-Keying of Invoices, Purchase Orders & Forms",
        resolution:
          "Deploy OCR and AI document extraction pipelines that parse line items, validate totals mathematically, and route exceptions for quick human approval.",
      },
      {
        number: "02",
        problem: "Support & Operations Teams Overwhelmed by Repetitive Triage",
        resolution:
          "Automate ticket classification, priority tagging, and scoped AI assistant responses grounded strictly in approved help documentation.",
      },
      {
        number: "03",
        problem: "Multi-Step Approvals Stalling in Email Threads",
        resolution:
          "Replace ad-hoc email chains with event-driven workflow orchestration featuring automated reminders, status tracking, and ERP/portal updates.",
      },
      {
        number: "04",
        problem: "Fragile Copy-Paste Handoffs Between Disconnected Platforms",
        resolution:
          "Implement resilient REST, GraphQL, and webhook automation bridges backed by Redis queues and PostgreSQL job state tracking.",
      },
    ],
  },
  capabilities: {
    eyebrow: "AI Automation Capabilities",
    title: "Five Focused Pillars of Intelligent Automation",
    description:
      "Engineered for clear operational boundaries, explicit human oversight, and documented system connectors.",
    items: [
      {
        code: "AUTO 01",
        maturityLabel: "Available Capability",
        title: "Business Workflow Automation",
        description:
          "Event-driven automation coordinating approvals, notifications, scheduling, reporting, and status updates across departments.",
        highlights: [
          "Deterministic state machines & conditional routing",
          "Automated escalation & SLA reminder triggers",
          "Full execution logs & idempotent retry handling",
        ],
      },
      {
        code: "AUTO 02",
        maturityLabel: "Available Capability",
        title: "Document Processing",
        description:
          "Automated intake, OCR, classification, and structured field extraction for invoices, delivery challans, forms, and commercial records.",
        highlights: [
          "Multi-format PDF & scanned image extraction pipelines",
          "Cross-field validation checks (totals, dates, IDs)",
          "Side-by-side human verification interface for flagged items",
        ],
      },
      {
        code: "AUTO 03",
        maturityLabel: "Available Capability",
        title: "Intelligent Process Automation",
        description:
          "Combining traditional rule-based automation with AI classification and summarization to handle semi-structured business operations.",
        highlights: [
          "Email, form, and ticket intent classification & routing",
          "Automated summary generation for operational handoffs",
          "Confidence-gated execution with explicit exception paths",
        ],
      },
      {
        code: "AUTO 04",
        maturityLabel: "Available Capability",
        title: "AI Assistants & Chatbots",
        description:
          "Scoped internal staff assistants and website/portal support chatbots grounded strictly in your approved knowledge base and escalation rules.",
        highlights: [
          "Retrieval-grounded responses with clear scope boundaries",
          "Seamless handover to human support agents when unsure",
          "Conversation logging & privacy-conscious data retention",
        ],
      },
      {
        code: "AUTO 05",
        maturityLabel: "Pilot / Custom Scope",
        title: "System Integration",
        description:
          "Connecting automated workflows into existing ERP, CRM, HR, ticketing, and database platforms where supported APIs or structured exports exist.",
        highlights: [
          "REST, GraphQL & webhook orchestration connectors",
          "Schema mapping, rate limiting & dead-letter recovery",
          "Feasibility check upfront for legacy third-party systems",
        ],
      },
    ],
  },
  techStack: {
    eyebrow: "Approved Automation Technology Stack",
    title: "Reliable Workflow Orchestration & Extraction Stack",
    description:
      "Built strictly from GENZ DIGITAL's approved software, AI, and integration capabilities.",
    groups: [
      {
        category: "Workflow & AI Extraction Layer",
        role: "Orchestration pipelines, OCR/document parsing, and LLM integration",
        technologies: [
          "Python",
          "LLM Integration",
          "RAG Pipelines",
          "Workflow Orchestration",
          "Document Extraction & OCR Pipelines",
          "Human-in-the-Loop Validation Queues",
        ],
      },
      {
        category: "Review Portals & API Middleware",
        role: "Operator verification dashboards and system-to-system connectors",
        technologies: [
          "TypeScript",
          "Next.js",
          "Node.js",
          "REST & GraphQL APIs",
          "Webhook & Event-Driven Integrations",
        ],
      },
      {
        category: "State, Queues & Audit Persistence",
        role: "Durable workflow history, job queuing, and deduplication",
        technologies: ["PostgreSQL", "Redis"],
      },
      {
        category: "Hosting & Access Security",
        role: "Containerized automation workers with strict credential isolation",
        technologies: [
          ...approvedCompanyCapabilities.aiAndVision.runtimeAndGovernance,
        ],
      },
    ],
  },
  architectureIllustration: {
    eyebrow: "Technology Architecture Illustration",
    title: "Reference Intelligent Document & Workflow Automation Flow",
    description:
      "How semi-structured business inputs move safely from raw intake to verified enterprise system updates.",
    stages: [
      {
        step: "STAGE 01",
        title: "Document or Event Intake",
        component: "PDF Upload • Portal Form • Webhook",
        description:
          "Incoming files or operational triggers enter a durable queue with deduplication and timestamping.",
      },
      {
        step: "STAGE 02",
        title: "AI Parsing & Classification",
        component: "OCR • Python • Structured Extraction",
        description:
          "Unstructured text is parsed into strict typed fields alongside per-field confidence indicators.",
      },
      {
        step: "STAGE 03",
        title: "Rules & Human Review Gate",
        component: "Validation Rules • Review Queue",
        description:
          "Mathematical checks run automatically; exceptions pause cleanly for one-click staff verification.",
      },
      {
        step: "STAGE 04",
        title: "Verified System Sync",
        component: "ERP / Portal API • Audit Trail",
        description:
          "Approved records sync into downstream business systems with complete audit logs and retry safety.",
      },
    ],
    footnote:
      "Reference workflow illustration. Exact connector scope depends on API or export availability in target enterprise systems.",
  },
  governance: {
    eyebrow: "Capability Clarity & Operational Realism",
    title: "Responsible Automation Boundaries",
    description:
      "Automation should reduce human drudgery while preserving accountability over financial, legal, and customer decisions.",
    capabilityClarity: {
      heading: "Available vs. Scoped Integration Capabilities",
      availablePoints: [
        "Custom workflow orchestration, document extraction pipelines, human-review web queues, and retrieval-grounded AI assistants.",
        "Integration with modern REST, GraphQL, webhook, and relational database interfaces.",
      ],
      scopedOrDemoPoints: [
        "Direct integration into closed or proprietary legacy ERPs is subject to vendor API, export, or database access availability verified during discovery.",
        "High-variability handwritten or degraded scanned documents require sample testing during a pilot phase to establish realistic extraction rates.",
      ],
    },
    accuracyAndLimits: {
      heading: "No Zero-Error Claims — Guardrails Are Mandatory",
      body: "Automated OCR, document extraction, and conversational assistants cannot guarantee 100% accuracy across every unexpected document layout or user question. GENZ DIGITAL designs automated validation checks, escalation rules, and human-in-the-loop sign-off steps so uncertain cases are always caught cleanly before affecting production records or customers.",
    },
  },
  process: {
    eyebrow: "Automation Implementation Methodology",
    title: "Iterative Rollout Starting With Highest-Friction Workflows",
    description:
      "Focused delivery that proves operational time savings on a well-defined process before expanding.",
    steps: [
      {
        step: "01",
        title: "Process Mapping & Bottleneck Audit",
        detail:
          "Document current manual steps, sample documents, exception paths, and target downstream systems.",
      },
      {
        step: "02",
        title: "Connector & Guardrail Specification",
        detail:
          "Verify API availability, define validation rules, and establish human approval thresholds.",
      },
      {
        step: "03",
        title: "Sample-Set Extraction & Routing Pilot",
        detail:
          "Benchmark extraction and routing accuracy on real anonymized samples to tune prompts, rules, and parsers.",
      },
      {
        step: "04",
        title: "Workflow, Queue & Review UI Build",
        detail:
          "Engineer durable job workers, operator review dashboards, and secure integration connectors.",
      },
      {
        step: "05",
        title: "Parallel Shadow Testing",
        detail:
          "Run automated outputs alongside manual workflows briefly to verify accuracy and edge-case handling safely.",
      },
      {
        step: "06",
        title: "Production Go-Live & Monitoring",
        detail:
          "Transition live with error alerting, audit visibility, and optional agreed ongoing maintenance.",
      },
    ],
  },
  industries: {
    eyebrow: "Business Use Cases",
    title: "High-Impact Automation Across Commercial & Enterprise Teams",
    description:
      "Practical examples of workflow, document, and assistant automation.",
    useCases: [
      {
        industry: "Finance & Accounting Teams",
        scenario:
          "Automated supplier invoice ingestion, PO cross-checking, and exception routing prior to accounting entry.",
        outcomeFocus: "Faster reconciliation & fewer manual entry typos",
      },
      {
        industry: "Logistics & Import/Export",
        scenario:
          "Extracting shipment details from packing lists, challans, and commercial documents into tracking databases.",
        outcomeFocus: "Accelerated dispatch & customs documentation prep",
      },
      {
        industry: "Customer Support & Service Desks",
        scenario:
          "Knowledge-grounded website chatbots handling routine inquiries with automatic escalation to human agents.",
        outcomeFocus: "Immediate routine answers & cleaner support queues",
      },
      {
        industry: "Human Resources & Administration",
        scenario:
          "Automated employee onboarding checklists, policy Q&A assistants, and structured leave or request routing.",
        outcomeFocus: "Consistent internal service delivery",
      },
      {
        industry: "Procurement & Supply Operations",
        scenario:
          "Normalizing multi-vendor quotation sheets and routing purchase approvals automatically by threshold.",
        outcomeFocus: "Transparent procurement turnaround",
      },
      {
        industry: "Commercial Real Estate & Facilities",
        scenario:
          "Automated tenant request categorization, maintenance ticket dispatch, and status notification updates.",
        outcomeFocus: "Faster facility issue triage & tracking",
      },
    ],
  },
  showcase: {
    eyebrow: "Reference Demonstrations",
    title: "Sample AI Automation Blueprints",
    description:
      "Demonstration architectures illustrating our workflow and document automation engineering.",
    notice:
      "The entries below are clearly labeled sample demonstrations showing representative automation architectures. Real client implementations are disclosed only when formally approved.",
    items: [
      {
        title: "Invoice & Purchase Order OCR Verification Pipeline",
        domain: "Document Processing",
        summary:
          "A demonstration back-office pipeline extracting vendor details, line items, and totals from uploaded PDFs, verifying arithmetic rules automatically, and queuing discrepancies for finance review.",
        keyComponents: [
          "OCR + structured schema parsing with field confidence flags",
          "Automated line-item sum and PO reference checks",
          "Side-by-side PDF viewer & human approval queue",
        ],
        tags: ["Python", "OCR Pipelines", "Next.js", "PostgreSQL"],
      },
      {
        title: "Scoped Knowledge-Base Support Assistant & Ticket Router",
        domain: "AI Assistants & Chatbots",
        summary:
          "A demonstration portal assistant answering product and policy questions strictly from curated documentation while automatically creating structured support tickets when human follow-up is required.",
        keyComponents: [
          "RAG retrieval restricted to approved help center articles",
          "Explicit fallback trigger to human ticket queue",
          "Webhook sync into internal service desk workflow",
        ],
        tags: ["RAG Pipelines", "Node.js", "REST APIs", "Redis"],
      },
      {
        title: "Multi-Department Intake & Approval Orchestrator",
        domain: "Intelligent Process Automation",
        summary:
          "A reference automation engine classifying incoming operational requests, summarizing attachments for reviewers, and updating downstream tracking systems upon sign-off.",
        keyComponents: [
          "Durable Redis-backed job orchestration & retry logs",
          "Role-governed reviewer dashboard with full audit trail",
          "Modular webhook connectors for enterprise portals",
        ],
        tags: ["Workflow Orchestration", "TypeScript", "PostgreSQL"],
      },
    ],
  },
  faqs: {
    eyebrow: "AI Automation FAQ",
    title: "Questions Teams Ask Before Automating Workflows",
    description:
      "Clear answers on accuracy, human oversight, existing systems, and chatbot boundaries.",
    items: [
      {
        question:
          "Will AI document processing work on every invoice format without human review?",
        answer:
          "Document layouts vary significantly across vendors, and scan quality can fluctuate. Rather than claiming zero-touch perfection, we combine automated extraction with validation rules and a streamlined human review screen for flagged or high-value documents.",
      },
      {
        question:
          "How do you stop an AI chatbot from making up policies or pricing?",
        answer:
          "We constrain assistants strictly to approved retrieval sources, enforce clear system boundaries, and route unverified or sensitive questions directly to your human team.",
      },
      {
        question:
          "Can you automate workflows across our existing accounting or ERP platform?",
        answer:
          "Where your existing software supports APIs, webhooks, or structured file imports/exports, yes. We verify technical connectivity during discovery before proposing integration scope.",
      },
      {
        question:
          "Do we need to replace our entire software stack to adopt AI automation?",
        answer:
          "No. Most automation initiatives start as targeted middleware layers or review portals sitting alongside your existing systems, delivering measurable time savings without disruptive platform replacements.",
      },
      {
        question: "How is sensitive business data protected inside automated pipelines?",
        answer:
          "We apply role-based access control, encrypted transport, scoped credential storage, data-minimization rules, and configurable retention policies tailored to your compliance requirements.",
      },
    ],
  },
  related: {
    eyebrow: "Related Engineering Services",
    title: "Expand Your Automation Stack",
    description:
      "Pair intelligent workflow automation with custom AI apps, enterprise software, or API integrations.",
    refs: [
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "ai-solutions",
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
    eyebrow: "Workflow Automation Scoping",
    title: "Which Repetitive Process Costs Your Team the Most Time Every Week?",
    description:
      "Walk through a real document or operational workflow with our engineers to assess practical automation feasibility and ROI.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore AI Solutions",
    secondaryHref: "/services/ai-solutions",
  },
};
