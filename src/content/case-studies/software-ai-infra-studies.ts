import type { CaseStudyDetail } from "@/types";

export const softwareAiInfraCaseStudies: readonly CaseStudyDetail[] = [
  {
    slug: "custom-multi-branch-erp-and-approval-platform",
    canonicalPath:
      "/case-studies/custom-multi-branch-erp-and-approval-platform",
    publicationStatus: "hypothetical-demonstration",
    statusBadgeLabel: "Hypothetical Demonstration",
    projectType: "custom-business-software",
    projectTypeLabel: "Custom Business Software",
    title:
      "Custom Multi-Branch Business Operations & Approval Platform Architecture",
    industry: "Corporate & Commercial Operations",
    industrySlug: "corporate-business",
    scenarioContext:
      "Hypothetical Demonstration — Multi-Branch Commercial Enterprise in Bangladesh",
    relatedPortfolioSlug: "enterprise-operations-and-workflow-suite",
    summary:
      "Reference technical case study detailing how a multi-branch enterprise replaces manual email and spreadsheet workflows with a role-governed TypeScript, Next.js, and PostgreSQL operations platform.",
    publishedAt: "2026-12-01",
    services: ["software-engineering", "cybersecurity-it-consultancy"],
    seo: {
      title:
        "Custom Multi-Branch Business Software Architecture (Demo Case Study)",
      description:
        "Hypothetical demonstration case study detailing requirements, architecture, integration design, and verification KPIs for custom multi-branch business software engineered by GENZ DIGITAL.",
      keywords: [
        "custom business software case study Bangladesh",
        "multi-branch approval workflow architecture",
        "Next.js PostgreSQL enterprise software",
        "GENZ DIGITAL software case study demonstration",
      ],
    },
    heroImage: {
      src: "/images/homepage/division-software.jpg",
      alt: "Structured enterprise software architecture visualization representing multi-branch workflow engineering",
      caption:
        "Reference visual illustrating modular enterprise application engineering.",
    },
    overview: {
      paragraphs: [
        "This hypothetical demonstration case study walks through a complete end-to-end engineering design for a growing multi-branch corporate group replacing disconnected spreadsheets, paper requisitions, and unstructured email approvals with a single custom business platform.",
        "It documents how GENZ DIGITAL translates organizational rules into strict TypeScript domain models, clean PostgreSQL audit trails, ERP synchronization bridges, and a maintainable deployment footprint suited for either on-premise or cloud hosting.",
      ],
      scopeSummary: [
        "Multi-tier procurement, expense, and IT/facility asset request workflows",
        "Granular branch- and department-scoped Role-Based Access Control (RBAC)",
        "Idempotent REST API bridge to legacy accounting/ERP software",
        "Containerized Docker deployment ready for local Linux or cloud servers",
      ],
    },
    industryContext: {
      headline: "Corporate & Commercial Multi-Branch Operations",
      summary:
        "Commercial groups operating headquarters alongside regional branches require rapid operational decisions without losing financial governance, approval traceability, or clear inter-department accountability.",
      operationalDrivers: [
        "Distributed branch managers needing mobile-friendly approval visibility",
        "Finance and audit teams requiring immutable history for every approved expenditure",
        "IT leadership avoiding recurring per-seat SaaS lock-in for custom internal processes",
      ],
    },
    businessChallenge: {
      headline: "Fragmented Spreadsheets, Approval Bottlenecks & Audit Blind Spots",
      paragraphs: [
        "In a typical multi-branch organization, purchase requisitions, vendor comparisons, and asset transfers move across email threads, messaging apps, and Excel sheets. Approvers lack a consolidated view of pending items, while finance staff spend hours verifying whether branch spending received proper sign-off.",
        "Off-the-shelf SaaS tools often fail to match multi-entity approval rules cleanly or require costly per-user licensing that makes rolling out access to every branch supervisor impractical.",
      ],
      painPoints: [
        "No single audit trail linking original request, supporting quotations, and final sign-off",
        "Manual re-entry of approved requisitions into accounting/ERP software causing transcription errors",
        "Inconsistent permission boundaries exposing cross-branch data unnecessarily",
        "Slow month-end reconciliation across distributed regional offices",
      ],
    },
    projectRequirements: {
      functional: [
        "Configurable multi-step approval matrices based on department, branch, and monetary threshold",
        "Structured attachment storage for vendor quotations, delivery challans, and handover forms",
        "Branch-scoped dashboards showing pending queues, SLA age, and historical request status",
        "Automated CSV/PDF operational reporting and webhook-driven ERP synchronization",
      ],
      nonFunctionalAndSecurity: [
        "Strict Role-Based Access Control (RBAC) enforced on every server endpoint and query",
        "Immutable append-only audit logging capturing actor, timestamp, and field diffs",
        "Encrypted TLS transport, automated daily PostgreSQL backups, and tested restore scripts",
        "Responsive interface usable on desktop browsers and branch tablets over moderate bandwidth",
      ],
    },
    proposedArchitecture: {
      headline: "Four-Layer Modular Monolith Built on Open Standards",
      summary:
        "Rather than introducing unnecessary microservice overhead, the reference design uses a cleanly modularized TypeScript application backed by PostgreSQL and Redis — maximizing reliability and long-term maintainability.",
      layers: [
        {
          tier: "Tier 01",
          name: "Web Interface & SSR Portal",
          role: "Fast, accessible role-based dashboards and structured request/approval forms.",
          components: ["Next.js App Router", "React", "TypeScript"],
        },
        {
          tier: "Tier 02",
          name: "Domain Workflow & RBAC Engine",
          role: "Deterministic state transitions, threshold routing, and server-side policy enforcement.",
          components: ["Node.js", "REST & GraphQL APIs", "RBAC Middleware"],
        },
        {
          tier: "Tier 03",
          name: "Relational Data & Async Workers",
          role: "Normalized transactional storage, immutable audit logs, and reliable notification/sync queues.",
          components: ["PostgreSQL", "Redis", "Background Job Workers"],
        },
        {
          tier: "Tier 04",
          name: "Runtime & Infrastructure Boundary",
          role: "Reproducible containerized deployment running on-premise or in private cloud.",
          components: ["Docker", "Linux Servers", "CI/CD Pipelines"],
        },
      ],
    },
    solutionDesign: {
      headline: "Deterministic Workflow State Machine & Auditable Data Modeling",
      summary:
        "Every operational entity (Requisition, ApprovalStep, AssetRecord, SyncEvent) follows strict typed state transitions so invalid approvals or bypassed steps are structurally impossible.",
      decisions: [
        {
          title: "Append-Only Audit Trail Table",
          detail:
            "Every status change, comment, or delegation writes an immutable audit row linked to user identity and timestamp.",
        },
        {
          title: "Outbox Pattern for ERP Integration",
          detail:
            "Approved transactions write to an integration outbox processed asynchronously with retry backoff, ensuring ERP downtime never blocks internal approvals.",
        },
        {
          title: "Branch-Level Row Scoping",
          detail:
            "Server-side query helpers enforce branch and department boundaries automatically, preventing accidental cross-entity data leakage.",
        },
      ],
    },
    implementationApproach: {
      summary:
        "Delivered in controlled milestones so branch teams validate real workflows before organization-wide cutover.",
      phases: [
        {
          phase: "Phase 01",
          title: "Workflow Discovery & Rule Mapping",
          activities:
            "Interview department heads and finance reviewers to codify exact approval tiers and exception rules.",
          gateDeliverable: "Signed Domain Spec & RBAC Matrix",
        },
        {
          phase: "Phase 02",
          title: "Schema, UI Prototypes & Core Build",
          activities:
            "Implement PostgreSQL schemas, typed state machines, and responsive Next.js operator screens.",
          gateDeliverable: "Staging Build with Test Data",
        },
        {
          phase: "Phase 03",
          title: "ERP Sync & Single-Branch Pilot",
          activities:
            "Validate accounting export connectors and run live parallel testing with one pilot branch.",
          gateDeliverable: "Pilot Acceptance Sign-Off",
        },
        {
          phase: "Phase 04",
          title: "Rollout, Hardening & Handover",
          activities:
            "Deploy across remaining branches, verify backup drills, train admins, and hand over full repository/docs.",
          gateDeliverable: "Production Cutover & Runbooks",
        },
      ],
    },
    technologiesAndComponents: [
      {
        group: "Application & Frontend",
        items: ["TypeScript", "Next.js", "React", "Node.js"],
      },
      {
        group: "Data & Integration",
        items: [
          "PostgreSQL",
          "Redis",
          "REST & GraphQL APIs",
          "Webhook & Event-Driven Integrations",
        ],
      },
      {
        group: "Runtime & Governance",
        items: [
          "Docker",
          "Linux Servers",
          "Role-Based Access Control (RBAC)",
          "Automated Testing & CI/CD Pipelines",
        ],
      },
    ],
    integrationDetails: {
      summary:
        "Designed to coexist cleanly with existing enterprise systems without modifying legacy database internals.",
      touchpoints: [
        {
          source: "Operations Platform",
          target: "Accounting / ERP System",
          protocol: "REST API / Scheduled CSV Batch",
          purpose:
            "Export approved purchase vouchers and cost-center allocations with idempotency keys.",
        },
        {
          source: "Operations Platform",
          target: "Corporate Directory / SSO",
          protocol: "OIDC / Role Sync",
          purpose:
            "Align active employee accounts and instant deprovisioning when staff leave.",
        },
        {
          source: "Workflow Engine",
          target: "Email / Internal Notifications",
          protocol: "TLS SMTP / Webhook Queue",
          purpose:
            "Deliver actionable approval alerts and daily pending-queue digests.",
        },
      ],
    },
    resultsAndOutcomes: {
      verificationNotice:
        "Hypothetical Demonstration Notice: No client-measured metrics are claimed here. In a verified production deployment, GENZ DIGITAL establishes baseline measurements during Phase 01 and records verified post-launch outcomes against the KPI framework below.",
      expectedOperationalOutcomes: [
        "Eliminates scattered email and spreadsheet approval chains in favor of one traceable operational queue.",
        "Reduces manual re-keying errors between branch requisitions and central accounting systems.",
        "Simplifies internal audit preparation with instant request-to-approval timeline exports.",
      ],
      measurableKpiFramework: [
        {
          metric: "Median Requisition Approval Cycle Time",
          measurementMethod:
            "Compare pre-launch spreadsheet timestamps against workflow submission-to-approval logs.",
          statusValue: "Pending Verified Client Deployment",
        },
        {
          metric: "Audit Trail Completeness Rate",
          measurementMethod:
            "Percentage of approved requests carrying complete attached quotations and actor logs.",
          statusValue: "Pending Verified Client Deployment",
        },
        {
          metric: "Manual Accounting Re-Entry Exceptions",
          measurementMethod:
            "Monthly count of reconciliation mismatches between branch approvals and ERP ledger entries.",
          statusValue: "Pending Verified Client Deployment",
        },
      ],
    },
    gallery: [
      {
        src: "/images/homepage/division-software.jpg",
        alt: "Modular enterprise software architecture layers and API design visual",
        title: "Modular Application Core",
        caption:
          "Reference visual representing typed workflow modules and RBAC service boundaries.",
      },
      {
        src: "/images/homepage/hero-systems.jpg",
        alt: "Integrated digital platform engineering and multi-branch system connectivity visual",
        title: "Multi-Branch Portal Connectivity",
        caption:
          "Reference visual illustrating unified headquarters and regional branch access.",
      },
      {
        src: "/images/services/infra-cloud.jpg",
        alt: "Containerized Linux server and private cloud deployment topology visual",
        title: "Containerized Hosting Footprint",
        caption:
          "Reference visual for reproducible Docker deployment on local or cloud Linux servers.",
      },
    ],
    relatedServices: [
      {
        divisionSlug: "software-engineering",
        serviceSlug: "custom-software-development",
      },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "enterprise-software-solutions",
      },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "api-system-integration",
      },
    ],
  },
  {
    slug: "ai-powered-procurement-document-automation",
    canonicalPath: "/case-studies/ai-powered-procurement-document-automation",
    publicationStatus: "hypothetical-demonstration",
    statusBadgeLabel: "Hypothetical Demonstration",
    projectType: "ai-powered-automation",
    projectTypeLabel: "AI-Powered Automation",
    title:
      "AI-Powered Procurement Document Extraction & Human-in-the-Loop Automation",
    industry: "Corporate & Financial Operations",
    industrySlug: "corporate-business",
    scenarioContext:
      "Hypothetical Demonstration — High-Volume Invoice & Delivery Challan Processing",
    relatedPortfolioSlug: "ai-document-extraction-and-approval-pipeline",
    summary:
      "Reference case study examining how OCR, structured LLM extraction, deterministic arithmetic checks, and human reviewer queues streamline supplier document processing without surrendering accounting control.",
    publishedAt: "2026-12-01",
    services: ["ai-intelligent-automation", "software-engineering"],
    seo: {
      title: "AI-Powered Document & Workflow Automation (Demo Case Study)",
      description:
        "Hypothetical demonstration case study covering OCR extraction, structured LLM parsing, deterministic validation, and human-in-the-loop review queues built with Python and Next.js.",
      keywords: [
        "AI workflow automation case study Bangladesh",
        "OCR LLM invoice extraction architecture",
        "human in the loop AI document processing",
        "GENZ DIGITAL AI automation demonstration",
      ],
    },
    heroImage: {
      src: "/images/homepage/division-ai.jpg",
      alt: "Applied AI workflow orchestration and document extraction pipeline visualization",
      caption:
        "Reference visual illustrating structured AI document extraction and validation pipelines.",
    },
    overview: {
      paragraphs: [
        "This hypothetical demonstration case study documents a responsible, production-oriented AI automation architecture for operations teams handling hundreds of weekly vendor invoices, purchase orders, and scanned delivery challans.",
        "Instead of trusting unconstrained AI outputs directly into accounting ledgers, the architecture pairs OCR and structured schema extraction with deterministic mathematical validation and an explicit human sign-off interface.",
      ],
      scopeSummary: [
        "Automated ingestion of scanned PDFs and mobile document captures",
        "OCR + structured schema parsing for vendor IDs, line items, VAT/tax, and totals",
        "Non-AI deterministic checks for arithmetic consistency and duplicate invoices",
        "Split-screen Next.js reviewer queue with confidence highlighting and audit logging",
      ],
    },
    industryContext: {
      headline: "High-Volume Corporate & Financial Document Workflows",
      summary:
        "Procurement and accounts-payable teams receive heterogeneous documents from dozens of suppliers — combining typed PDFs, stamped paper scans, and multi-page delivery notes.",
      operationalDrivers: [
        "Reducing repetitive manual data entry during peak month-end closing periods",
        "Preventing duplicate vendor billing and unnoticed line-item total discrepancies",
        "Keeping sensitive supplier pricing and financial records inside strict privacy boundaries",
      ],
    },
    businessChallenge: {
      headline: "Manual Transcription Bottlenecks & Diverse Supplier Formats",
      paragraphs: [
        "Rule-based template parsers break whenever a supplier alters an invoice layout or sends a slightly skewed scan. Conversely, fully manual entry slows payment cycles and creates backlog stress at month-end.",
        "Organizations also hesitate to adopt unmanaged public AI tools because confidential financial documents cannot be uploaded casually to external services without clear data-handling boundaries.",
      ],
      painPoints: [
        "Hours spent manually typing supplier names, line quantities, and VAT figures into ERPs",
        "High maintenance cost of brittle fixed-coordinate OCR templates across varied vendors",
        "Risk of silent AI hallucinations if extraction outputs are not checked deterministically",
        "Lack of visibility into which documents are awaiting clarification versus ready for posting",
      ],
    },
    projectRequirements: {
      functional: [
        "Accept multi-page PDFs and image uploads via web portal or monitored inbox folder",
        "Extract header fields, tax breakdowns, and line-item tables into a strict JSON schema",
        "Cross-check extracted totals mathematically and match PO numbers against PostgreSQL records",
        "Route flagged fields to a side-by-side human review UI before triggering downstream posting",
      ],
      nonFunctionalAndSecurity: [
        "Configurable private/on-premise inference boundary so data never trains external models",
        "Per-field confidence scores and immutable logs of every human reviewer correction",
        "Retryable asynchronous processing queues resilient to burst uploads",
        "Role-based access separating uploaders, accounts reviewers, and system administrators",
      ],
    },
    proposedArchitecture: {
      headline: "Staged Extraction Pipeline with Deterministic Verification Gate",
      summary:
        "Separating image pre-processing, AI extraction, rule validation, and human approval ensures every failure mode is transparent, auditable, and easy to tune.",
      layers: [
        {
          tier: "Tier 01",
          name: "Document Intake & Normalization",
          role: "Deskewing, contrast cleanup, page splitting, and duplicate file hashing.",
          components: ["Python", "OpenCV", "Redis Job Queue"],
        },
        {
          tier: "Tier 02",
          name: "OCR & Structured AI Extraction",
          role: "Text recognition followed by schema-constrained field and table extraction.",
          components: [
            "Document Extraction & OCR Pipelines",
            "LLM Integration",
            "RAG Pipelines",
          ],
        },
        {
          tier: "Tier 03",
          name: "Deterministic Validation Engine",
          role: "Strict arithmetic verification, PO cross-matching, and duplicate invoice checks.",
          components: ["Python Rule Validator", "PostgreSQL"],
        },
        {
          tier: "Tier 04",
          name: "Human-in-the-Loop Review Console",
          role: "Side-by-side document viewer, confidence badges, one-click approval, and ERP export.",
          components: ["Next.js", "TypeScript", "REST & GraphQL APIs"],
        },
      ],
    },
    solutionDesign: {
      headline: "Guardrails Over Blind Automation",
      summary:
        "Every design choice prioritizes auditability and controlled exception handling over fragile end-to-end autonomy.",
      decisions: [
        {
          title: "Deterministic Arithmetic Gate",
          detail:
            "Line quantities × unit prices + tax must equal the extracted invoice total; any variance automatically forces mandatory reviewer inspection.",
        },
        {
          title: "Field-Level Confidence Highlighting",
          detail:
            "Low-confidence fields are visually highlighted in the reviewer interface so staff verify exceptions in seconds instead of re-reading clean fields.",
        },
        {
          title: "Correction Feedback Dataset",
          detail:
            "Human edits are logged cleanly (within client storage) to refine prompt/extraction rules systematically over time.",
        },
      ],
    },
    implementationApproach: {
      summary:
        "Validated empirically on anonymized real supplier samples before committing to ERP integration.",
      phases: [
        {
          phase: "Phase 01",
          title: "Sample Corpus Audit",
          activities:
            "Inspect 100–200 real anonymized invoices and challans to categorize scan quality and layout diversity.",
          gateDeliverable: "Field Schema & Accuracy Baseline Plan",
        },
        {
          phase: "Phase 02",
          title: "Extraction Pilot & Benchmark",
          activities:
            "Run extraction + deterministic validator against the sample set to measure real field-level precision.",
          gateDeliverable: "Measured Pilot Accuracy Report",
        },
        {
          phase: "Phase 03",
          title: "Reviewer UI & ERP Adapter",
          activities:
            "Build the Next.js split-pane review console, RBAC policies, and idempotent ERP posting bridge.",
          gateDeliverable: "UAT-Approved Review Platform",
        },
        {
          phase: "Phase 04",
          title: "Controlled Go-Live & Tuning",
          activities:
            "Onboard accounts staff in parallel run mode and monitor exception patterns for rule refinement.",
          gateDeliverable: "Production Cutover & Ops Playbook",
        },
      ],
    },
    technologiesAndComponents: [
      {
        group: "AI & Orchestration",
        items: [
          "Python",
          "Document Extraction & OCR Pipelines",
          "LLM Integration",
          "Workflow Orchestration",
        ],
      },
      {
        group: "Review Interface & Data",
        items: [
          "Next.js",
          "TypeScript",
          "PostgreSQL",
          "Redis",
          "Human-in-the-Loop Validation Queues",
        ],
      },
      {
        group: "Deployment & Controls",
        items: [
          "Docker",
          "Linux Servers",
          "Role-Based Access Control (RBAC)",
          "On-Premise & Cloud Deployment Options",
        ],
      },
    ],
    integrationDetails: {
      summary:
        "Connects cleanly between document intake channels and backend financial/ERP systems.",
      touchpoints: [
        {
          source: "Email / Scanner Drop Folder",
          target: "Ingestion Worker",
          protocol: "Secure IMAP / SFTP / Web Upload",
          purpose:
            "Automatically queue newly arrived supplier PDFs for pre-processing.",
        },
        {
          source: "Validation Engine",
          target: "Procurement Database",
          protocol: "Read-Only REST API",
          purpose:
            "Verify vendor IDs and open PO references during automated checks.",
        },
        {
          source: "Approved Review Queue",
          target: "Accounting / ERP System",
          protocol: "Signed Webhook / REST POST",
          purpose:
            "Post human-approved structured vouchers with attached PDF archive links.",
        },
      ],
    },
    resultsAndOutcomes: {
      verificationNotice:
        "Hypothetical Demonstration Notice: AI extraction accuracy and time savings vary significantly by scan quality and supplier variety. Verified numbers are only reported after a real sample pilot and production measurement.",
      expectedOperationalOutcomes: [
        "Shifts accounts staff from manual line-by-line typing toward rapid exception verification.",
        "Catches arithmetic discrepancies and duplicate invoice numbers automatically before posting.",
        "Establishes a searchable digital archive linking every ERP voucher to its original scanned PDF.",
      ],
      measurableKpiFramework: [
        {
          metric: "Field-Level Straight-Through Accuracy",
          measurementMethod:
            "Percentage of extracted fields requiring zero manual edit during reviewer verification.",
          statusValue: "Pending Verified Pilot Measurement",
        },
        {
          metric: "Average Document Processing Time",
          measurementMethod:
            "Mean minutes per invoice from upload to reviewer approval versus manual baseline.",
          statusValue: "Pending Verified Pilot Measurement",
        },
        {
          metric: "Pre-Posting Discrepancy Catch Rate",
          measurementMethod:
            "Count of arithmetic or duplicate invoice exceptions flagged before ERP entry.",
          statusValue: "Pending Verified Pilot Measurement",
        },
      ],
    },
    gallery: [
      {
        src: "/images/homepage/division-ai.jpg",
        alt: "Structured AI document extraction and machine learning workflow visualization",
        title: "Extraction & Validation Engine",
        caption:
          "Reference visual illustrating staged OCR, LLM parsing, and validation gates.",
      },
      {
        src: "/images/homepage/division-software.jpg",
        alt: "Enterprise web console and human-in-the-loop review interface architecture",
        title: "Human-in-the-Loop Reviewer UI",
        caption:
          "Reference visual representing operator review queues and audit workflows.",
      },
      {
        src: "/images/homepage/division-cybersecurity.jpg",
        alt: "Private deployment boundaries and encrypted enterprise data governance visual",
        title: "Data Confidentiality Boundaries",
        caption:
          "Reference visual illustrating private/on-premise AI governance controls.",
      },
    ],
    relatedServices: [
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "ai-automation",
      },
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "ai-solutions",
      },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "api-system-integration",
      },
    ],
  },
  {
    slug: "on-premise-corporate-data-center-implementation",
    canonicalPath:
      "/case-studies/on-premise-corporate-data-center-implementation",
    publicationStatus: "hypothetical-demonstration",
    statusBadgeLabel: "Hypothetical Demonstration",
    projectType: "data-center-implementation",
    projectTypeLabel: "Data Center Implementation",
    title:
      "High-Availability On-Premise Corporate Data Center & Server Room Implementation",
    industry: "Banking, Finance & Regulated Enterprises",
    industrySlug: "banking-finance",
    scenarioContext:
      "Hypothetical Demonstration — Mission-Critical Corporate Headquarters Server Room",
    relatedPortfolioSlug:
      "high-availability-corporate-server-room-and-datacenter-core",
    summary:
      "Reference technical case study detailing rack elevation engineering, redundant virtualization and SAN/NAS storage, dual-path UPS/cooling coordination, and continuous environmental telemetry.",
    publishedAt: "2026-12-01",
    services: ["it-infrastructure-data-center", "iot-smart-automation"],
    seo: {
      title:
        "On-Premise Corporate Data Center Implementation (Demo Case Study)",
      description:
        "Hypothetical demonstration case study outlining server room planning, redundant compute/storage racks, dual-path power/cooling coordination, and thermal monitoring.",
      keywords: [
        "data center implementation case study Bangladesh",
        "corporate server room architecture design",
        "redundant virtualization SAN NAS setup",
        "rack thermal monitoring and UPS coordination",
      ],
    },
    heroImage: {
      src: "/images/homepage/division-datacenter.jpg",
      alt: "Precision on-premise enterprise server racks with structured cabling and clean thermal airflow",
      caption:
        "Reference visual illustrating structured enterprise data center cabinet layout.",
    },
    overview: {
      paragraphs: [
        "This hypothetical demonstration case study describes the transformation of an aging, ad-hoc corporate server room into a disciplined, high-availability on-premise data center core capable of hosting core financial, ERP, and directory workloads reliably.",
        "It illustrates how GENZ DIGITAL coordinates rack layout, virtualization redundancy, SAN/NAS storage, electrical/cooling contractors, biometric room security, and automated environmental monitoring under one cohesive blueprint.",
      ],
      scopeSummary: [
        "Structured 42U server, network, and UPS cabinet elevations with clean airflow",
        "Multi-node virtualization cluster with dual-controller SAN/NAS storage",
        "Dual-path A/B rack PDUs coordinated with online UPS and building generator",
        "Continuous rack inlet/exhaust thermal, humidity, and water-leak telemetry",
      ],
    },
    industryContext: {
      headline: "Banking, Financial Services & Mission-Critical Headquarters",
      summary:
        "Financial institutions and large corporate headquarters host sensitive local databases that demand predictable uptime, strict physical access auditing, and resilient power continuity under regional grid fluctuations.",
      operationalDrivers: [
        "Eliminating single-server and single-UPS failure points for core business systems",
        "Meeting internal governance requirements for local data residency and physical room auditing",
        "Simplifying routine maintenance through labeled cabling and out-of-band server management",
      ],
    },
    businessChallenge: {
      headline: "Single-Host Fragility, Thermal Hotspots & Undocumented Racks",
      paragraphs: [
        "Organic server accumulation frequently leaves organizations with mismatched tower/rack hosts plugged into shared extension boards, comfort-grade split ACs running unevenly, and tangled patch cords blocking rear exhaust airflow.",
        "When a drive controller fails or mains power transfers to generator during peak summer heat, undocumented dependencies turn routine incidents into hours of unplanned downtime.",
      ],
      painPoints: [
        "Single points of failure across compute hosts, core switches, and UPS feeds",
        "No proactive visibility into rack overheating, humidity condensation, or AC drip leaks",
        "Untested backup jobs stored on the same network segment as production servers",
        "Shared physical keys with no audit log of who entered the server room",
      ],
    },
    projectRequirements: {
      functional: [
        "Host virtualized enterprise applications with live failover across redundant compute nodes",
        "Provide dedicated high-throughput storage networking and isolated backup replication",
        "Deliver real-time SNMP and environmental alerts (temperature, humidity, power, water leak)",
        "Enforce auditable biometric/RFID door entry with CCTV coverage of rack aisles",
      ],
      nonFunctionalAndSecurity: [
        "Clean hot/cold airflow orientation with blanking panels and separated power/data trays",
        "Dedicated out-of-band management VLAN unreachable from corporate user subnets",
        "Documented 3-2-1 backup architecture including immutable or offline recovery copies",
        "Complete as-built rack elevations, patch schedules, and power-load spreadsheets",
      ],
    },
    proposedArchitecture: {
      headline: "Redundant Physical Foundation Supporting Virtualized Compute",
      summary:
        "Every physical and logical layer is engineered around N+1 resilience principles suited to organizational budget and room footprint.",
      layers: [
        {
          tier: "Tier 01",
          name: "Facility, Power & Cooling Layer",
          role: "Dual A/B rack power distribution, online UPS coordination, and precision cooling alignment.",
          components: [
            "Rack & Cabinet Layout Engineering",
            "Power & Cooling Coordination",
            "Dual-Path Metered PDUs",
          ],
        },
        {
          tier: "Tier 02",
          name: "Core Switching & Management Network",
          role: "Redundant top-of-rack switching with isolated storage, server, and OOB management VLANs.",
          components: [
            "Enterprise LAN & WAN Switching / Routing",
            "VLAN & DMZ Network Segmentation",
          ],
        },
        {
          tier: "Tier 03",
          name: "Virtualized Compute & SAN/NAS Storage",
          role: "Clustered dual-PSU servers with multipathed redundant storage and scheduled snapshots.",
          components: [
            "Enterprise Compute & Virtualization",
            "SAN / NAS Storage Architecture",
            "Backup & Recovery Architecture",
          ],
        },
        {
          tier: "Tier 04",
          name: "Telemetry & Physical Security Layer",
          role: "Environmental rack probes, NOC alerting, and biometric/CCTV room access governance.",
          components: [
            "Server Room Rack Thermal & Power Probes",
            "Biometric Access Control",
            "Infrastructure Monitoring",
          ],
        },
      ],
    },
    solutionDesign: {
      headline: "Disciplined Rack Engineering & Zero-Guesswork Recovery",
      summary:
        "Physical organization directly accelerates troubleshooting and extends hardware service life.",
      decisions: [
        {
          title: "Separated Overhead/Underfloor Power & Data Trays",
          detail:
            "Color-coded power feeds (A/B) and labeled Cat6A/fiber patch runs prevent accidental disconnects and airflow obstruction.",
        },
        {
          title: "Isolated Out-of-Band Management Subnet",
          detail:
            "Server BMC/IPMI interfaces, UPS management cards, and switch consoles sit on an isolated admin VLAN gated by MFA-ready jump hosts.",
        },
        {
          title: "Scheduled Restore Verification Drills",
          detail:
            "Backups are only trusted once periodically restored into an isolated test VLAN to verify data integrity and recovery timing.",
        },
      ],
    },
    implementationApproach: {
      summary:
        "Executed via parallel staging and planned weekend cutover windows to protect active business operations.",
      phases: [
        {
          phase: "Phase 01",
          title: "Site Survey, Load & Thermal Sizing",
          activities:
            "Measure room dimensions, electrical capacity, heat load (BTU), and existing workload inventory.",
          gateDeliverable: "Room Layout, Rack Elevations & Sizing Brief",
        },
        {
          phase: "Phase 02",
          title: "Facility Prep & Cabinet Installation",
          activities:
            "Coordinate licensed electrical/HVAC works, install racks, trays, PDUs, and environmental sensors.",
          gateDeliverable: "Power, Cooling & Cabling Inspection Sign-Off",
        },
        {
          phase: "Phase 03",
          title: "Bench Staging & Failover Testing",
          activities:
            "Deploy virtualization cluster, SAN/NAS multipathing, backups, and simulate PSU/node failover.",
          gateDeliverable: "Failover & Backup Restore Test Log",
        },
        {
          phase: "Phase 04",
          title: "Workload Migration & Handover",
          activities:
            "Migrate production VMs during scheduled maintenance windows and deliver full as-built documentation.",
          gateDeliverable: "As-Built Binder & Operations Handover",
        },
      ],
    },
    technologiesAndComponents: [
      {
        group: "Facility & Racks",
        items: [
          "Server Room & Data Center Planning",
          "Rack & Cabinet Layout Engineering",
          "Power & Cooling Coordination",
        ],
      },
      {
        group: "Compute, Storage & Backup",
        items: [
          "Enterprise Compute & Virtualization",
          "SAN / NAS Storage Architecture",
          "Backup & Recovery Architecture",
          "Linux Servers",
        ],
      },
      {
        group: "Telemetry & Access Governance",
        items: [
          "Server Room Rack Thermal & Power Probes",
          "Centralized Infrastructure Monitoring",
          "Biometric & RFID Room Entry",
        ],
      },
    ],
    integrationDetails: {
      summary:
        "Bridges facility utilities, IT operations monitoring, and physical security controls.",
      touchpoints: [
        {
          source: "UPS & Rack Probes",
          target: "Central NOC Monitoring Server",
          protocol: "SNMPv3 / Modbus TCP",
          purpose:
            "Alert IT staff immediately on mains power loss, battery load spikes, or inlet temperature rise.",
        },
        {
          source: "Virtualization Cluster",
          target: "Isolated Backup Target",
          protocol: "Encrypted Storage VLAN",
          purpose:
            "Execute scheduled incremental snapshots and off-host replication cleanly.",
        },
        {
          source: "Server Room Access Terminal",
          target: "Security Management Console",
          protocol: "Dedicated Security VLAN",
          purpose:
            "Record auditable physical entry timestamps paired with aisle CCTV bookmarks.",
        },
      ],
    },
    resultsAndOutcomes: {
      verificationNotice:
        "Hypothetical Demonstration Notice: Uptime percentages and Tier certifications are never fabricated. Real resilience is validated via documented failover and restore tests during commissioning.",
      expectedOperationalOutcomes: [
        "Eliminates single-host and single-PSU hardware outage exposure for core workloads.",
        "Provides early warning of cooling faults or water leaks before hardware thermal shutdown.",
        "Reduces troubleshooting time through labeled cabling, clean rack layouts, and OOB management.",
      ],
      measurableKpiFramework: [
        {
          metric: "Simulated Host Failover Recovery Time",
          measurementMethod:
            "Timed live failover test during Phase 03 commissioning sign-off.",
          statusValue: "Pending Verified Commissioning Test",
        },
        {
          metric: "Verified Backup Restore Time Objective (RTO)",
          measurementMethod:
            "Timed full database/VM restore drill into isolated staging environment.",
          statusValue: "Pending Verified Commissioning Test",
        },
        {
          metric: "Rack Inlet Thermal Stability",
          measurementMethod:
            "Continuous 30-day sensor log confirming rack intake temperatures remain within manufacturer bands.",
          statusValue: "Pending Verified Deployment",
        },
      ],
    },
    gallery: [
      {
        src: "/images/homepage/division-datacenter.jpg",
        alt: "Structured high-availability corporate data center cabinets and clean rack layout",
        title: "Primary Server & Storage Cabinets",
        caption:
          "Reference visual illustrating disciplined rack elevations and airflow management.",
      },
      {
        src: "/images/services/infra-enterprise.jpg",
        alt: "Enterprise server infrastructure and structured rack distribution visual",
        title: "Compute & Virtualization Nodes",
        caption:
          "Reference visual illustrating clustered compute and dual-feed rack power.",
      },
      {
        src: "/images/services/security-biometric.jpg",
        alt: "Controlled biometric and encrypted RFID access terminal protecting server room entry",
        title: "Auditable Server-Room Entry",
        caption:
          "Reference visual representing controlled physical access governance.",
      },
    ],
    relatedServices: [
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "data-center-design-implementation",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "server-storage-solutions",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "infrastructure-monitoring",
      },
    ],
  },
  {
    slug: "multi-building-enterprise-campus-network-infrastructure",
    canonicalPath:
      "/case-studies/multi-building-enterprise-campus-network-infrastructure",
    publicationStatus: "hypothetical-demonstration",
    statusBadgeLabel: "Hypothetical Demonstration",
    projectType: "enterprise-network-infrastructure",
    projectTypeLabel: "Enterprise Network Infrastructure",
    title:
      "Multi-Building Campus Optical Fiber Backbone & Segmented Network Architecture",
    industry: "Education & Multi-Building Campuses",
    industrySlug: "education",
    scenarioContext:
      "Hypothetical Demonstration — Multi-Building University or Institutional Campus",
    relatedPortfolioSlug:
      "multi-site-enterprise-campus-fiber-and-network-modernization",
    summary:
      "Reference technical case study detailing single-mode fiber rings, structured Cat6A cabling, high-density wireless planning, VLAN/firewall segmentation, and SNMP health monitoring.",
    publishedAt: "2026-12-01",
    services: [
      "it-infrastructure-data-center",
      "cybersecurity-it-consultancy",
    ],
    seo: {
      title:
        "Enterprise Campus Network Infrastructure Architecture (Demo Case Study)",
      description:
        "Hypothetical demonstration case study detailing optical fiber backbones, structured Cat6A distribution, high-density enterprise Wi-Fi, and strict VLAN segmentation.",
      keywords: [
        "enterprise network infrastructure case study Bangladesh",
        "campus fiber backbone and Cat6A cabling",
        "high density Wi-Fi and VLAN segmentation",
        "GENZ DIGITAL network engineering demonstration",
      ],
    },
    heroImage: {
      src: "/images/services/infra-network.jpg",
      alt: "Structured enterprise patch panels, Cat6A horizontal cabling, and optical fiber distribution switches",
      caption:
        "Reference visual illustrating labeled enterprise switching and structured cabling.",
    },
    overview: {
      paragraphs: [
        "This hypothetical demonstration case study presents a comprehensive campus network modernization blueprint for a multi-building institution experiencing Wi-Fi collapse during peak hours, fragile inter-building copper links, and flat subnet security exposure.",
        "It outlines the physical fiber/Cat6A foundation, RF channel planning, L2/L3 switching topology, firewall policy boundaries, and ongoing SNMP telemetry needed for predictable campus connectivity.",
      ],
      scopeSummary: [
        "Armored single-mode optical fiber trunks connecting MDF core to building IDFs",
        "Certified, fully labeled Cat6A horizontal drops and tidy floor distribution racks",
        "Channel-planned high-density Wi-Fi across lecture halls, labs, and offices",
        "Strict VLAN isolation separating Admin, Academic/Staff, CCTV, IoT, and Guest traffic",
      ],
    },
    industryContext: {
      headline: "Education Campuses & Multi-Building Facilities",
      summary:
        "Academic campuses and multi-block complexes experience extreme burst concurrency — hundreds of smartphones and laptops roaming simultaneously between rooms while administrative portals and campus CCTV require uninterrupted bandwidth.",
      operationalDrivers: [
        "Reliable connectivity during online examinations, digital lectures, and administrative peak hours",
        "Complete traffic separation so student/guest devices cannot reach exam or finance servers",
        "Durable outdoor inter-building links immune to lightning surges and electrical interference",
      ],
    },
    businessChallenge: {
      headline: "Flat Subnets, Daisy-Chained Switches & Severe Wi-Fi Contention",
      paragraphs: [
        "Ad-hoc network expansions typically rely on consumer-grade Wi-Fi routers plugged into unlabeled wall jacks, creating co-channel RF interference, rogue DHCP conflicts, and cascading outages whenever a corridor switch loses power.",
        "Without inter-VLAN firewall rules or SNMP visibility, IT teams spend their days rebooting switches reactively rather than diagnosing root causes.",
      ],
      painPoints: [
        "Frequent wireless disconnects in high-density lecture halls and seminar rooms",
        "Outdoor copper cables degrading from weather exposure and distance attenuation",
        "Zero logical separation between administrative PCs, IP cameras, and public guest Wi-Fi",
        "Missing cable labels and port maps slowing every hardware replacement",
      ],
    },
    projectRequirements: {
      functional: [
        "Deliver redundant 10G-ready single-mode optical fiber uplinks from central MDF to every building",
        "Provide managed PoE+ access ports for enterprise APs, IP phones, and security endpoints",
        "Enforce dual-ISP WAN failover with traffic shaping so guest downloads never starve core portals",
        "Deploy centralized controller visibility and SNMP alerting across all switches and APs",
      ],
      nonFunctionalAndSecurity: [
        "Default-deny inter-VLAN firewall policies with explicitly audited service exceptions",
        "Dedicated UPS backup inside every IDF closet to keep floor switches and Wi-Fi online during transfer",
        "Physical cable certification test reports and permanent end-to-end labeling on every drop",
        "Clean documentation enabling internal campus IT engineers to administer routine changes",
      ],
    },
    proposedArchitecture: {
      headline: "Three-Tier Hierarchical Campus Topology",
      summary:
        "A clean Core-Distribution-Access model isolates faults locally while keeping inter-building bandwidth predictable.",
      layers: [
        {
          tier: "Tier 01",
          name: "Perimeter Firewall & Dual-ISP Edge",
          role: "Redundant WAN failover, VPN remote admin access, and stateful inter-VLAN policy enforcement.",
          components: [
            "Firewall & Perimeter Hardening",
            "Dual-ISP Routing",
            "VLAN & DMZ Network Segmentation",
          ],
        },
        {
          tier: "Tier 02",
          name: "Fiber Core & Building Distribution (MDF / IDF)",
          role: "Redundant L3 core switching linked via single-mode optical fiber to locked floor IDF racks.",
          components: [
            "Structured Cat6A & Fiber-Optic Cabling",
            "Enterprise LAN & WAN Switching / Routing",
          ],
        },
        {
          tier: "Tier 03",
          name: "Managed PoE+ Access & High-Density Wi-Fi",
          role: "Dedicated PoE+ switches powering ceiling-mounted enterprise APs calibrated via RF survey.",
          components: [
            "Enterprise Wireless Infrastructure",
            "Dedicated Security & IoT Access Ports",
          ],
        },
        {
          tier: "Tier 04",
          name: "NOC Telemetry & Management Plane",
          role: "Centralized SNMP monitoring, syslog retention, and configuration backup automation.",
          components: [
            "SNMP & Network Telemetry Monitoring",
            "Isolated Management VLAN",
          ],
        },
      ],
    },
    solutionDesign: {
      headline: "RF Discipline, Physical Cleanliness & Strict Subnet Isolation",
      summary:
        "Addressing physical layer discipline and wireless density together prevents chronic post-launch tickets.",
      decisions: [
        {
          title: "RF Heatmapping Before AP Mounting",
          detail:
            "Access point placement and transmit power are calibrated for client density rather than maximum signal blast, eliminating sticky-client roaming drops.",
        },
        {
          title: "Six Purpose-Built VLANs",
          detail:
            "Separate subnets for Management, Core Servers, Administration, Staff/Student Wi-Fi, Physical Security/CCTV, and Internet-Only Guest access.",
        },
        {
          title: "Port Security & Loop Protection",
          detail:
            "BPDU guard, storm control, and DHCP snooping protect campus switching from accidental patch loops or rogue classroom routers.",
        },
      ],
    },
    implementationApproach: {
      summary:
        "Phased building-by-building rollout scheduled around academic breaks or off-peak evenings.",
      phases: [
        {
          phase: "Phase 01",
          title: "Physical Walkdown & RF Survey",
          activities:
            "Map conduit pathways, fiber trench routes, wall material attenuation, and user density zones.",
          gateDeliverable: "RF Heatmap, Fiber Route & VLAN Plan",
        },
        {
          phase: "Phase 02",
          title: "Fiber & Cat6A Passive Infrastructure",
          activities:
            "Pull, splice, terminate, label, and test optical fiber trunks and floor Cat6A horizontal runs.",
          gateDeliverable: "Cable Test & Labeling Acceptance Sheets",
        },
        {
          phase: "Phase 03",
          title: "Core Staging & Policy Hardening",
          activities:
            "Pre-configure firewall rules, VLANs, switch templates, and Wi-Fi SSIDs prior to site cutover.",
          gateDeliverable: "Verified Baseline Config Archive",
        },
        {
          phase: "Phase 04",
          title: "Building Cutover & SNMP Handover",
          activities:
            "Cut over buildings sequentially, verify roaming and failover, and onboard campus IT staff.",
          gateDeliverable: "As-Built Topology & Port Registry",
        },
      ],
    },
    technologiesAndComponents: [
      {
        group: "Passive & Fiber Infrastructure",
        items: [
          "Structured Cat6A & Fiber-Optic Cabling",
          "MDF / IDF Patch Panels & Enclosures",
        ],
      },
      {
        group: "Active Switching & Wireless",
        items: [
          "Enterprise LAN & WAN Switching / Routing",
          "Enterprise Wireless Infrastructure",
          "Firewall & Perimeter Hardening",
        ],
      },
      {
        group: "Governance & Visibility",
        items: [
          "VLAN & DMZ Network Segmentation",
          "SNMP & Network Telemetry Monitoring",
        ],
      },
    ],
    integrationDetails: {
      summary:
        "Provides the resilient network fabric carrying administrative software, campus CCTV, and access control.",
      touchpoints: [
        {
          source: "Campus Switching Core",
          target: "Surveillance & Access VLAN",
          protocol: "Dedicated Tagged VLAN / PoE+",
          purpose:
            "Carry high-bitrate IP camera streams without congesting administrative or academic Wi-Fi.",
        },
        {
          source: "Perimeter Firewall",
          target: "Dual ISP Uplinks",
          protocol: "Automated Health-Check Failover",
          purpose:
            "Maintain external portal and research connectivity if one ISP circuit drops.",
        },
        {
          source: "All Switches & APs",
          target: "Campus Monitoring Server",
          protocol: "SNMPv3 & Encrypted Syslog",
          purpose:
            "Surface port errors, link saturation, and device offline events proactively.",
        },
      ],
    },
    resultsAndOutcomes: {
      verificationNotice:
        "Hypothetical Demonstration Notice: Network throughput and roaming stability depend on physical layout and client device mix and are verified through post-install certification and load tests.",
      expectedOperationalOutcomes: [
        "Eliminates cross-subnet security exposure between public Wi-Fi users and administrative servers.",
        "Provides predictable, non-blocking inter-building links ready for future campus expansion.",
        "Cuts fault isolation time dramatically through labeled ports and live SNMP visibility.",
      ],
      measurableKpiFramework: [
        {
          metric: "Certified Cabling Pass Rate",
          measurementMethod:
            "OTDR fiber attenuation and Cat6A continuity/certification reports across all installed drops.",
          statusValue: "Pending Verified Site Commissioning",
        },
        {
          metric: "Peak Lecture-Hall Wi-Fi Session Stability",
          measurementMethod:
            "Controller telemetry tracking client association success and retry rates during full occupancy.",
          statusValue: "Pending Verified Site Commissioning",
        },
        {
          metric: "ISP Failover Cutover Time",
          measurementMethod:
            "Simulated primary WAN disconnect test measured during acceptance sign-off.",
          statusValue: "Pending Verified Site Commissioning",
        },
      ],
    },
    gallery: [
      {
        src: "/images/services/infra-network.jpg",
        alt: "Structured Cat6A cabling and managed enterprise switching racks",
        title: "Structured Distribution Racks",
        caption:
          "Reference visual illustrating labeled patch panels and clean switching architecture.",
      },
      {
        src: "/images/services/infra-enterprise.jpg",
        alt: "Central campus core network and MDF server enclosure visual",
        title: "Campus MDF Core",
        caption:
          "Reference visual representing redundant core distribution cabinets.",
      },
      {
        src: "/images/homepage/division-cybersecurity.jpg",
        alt: "VLAN segmentation and perimeter firewall security boundaries visualization",
        title: "Segmented VLAN Policies",
        caption:
          "Reference visual illustrating logical traffic isolation across campus zones.",
      },
    ],
    relatedServices: [
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "network-infrastructure",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "it-infrastructure-solutions",
      },
      {
        divisionSlug: "cybersecurity-it-consultancy",
        serviceSlug: "network-security",
      },
    ],
  },
];
