import type { PortfolioProject } from "@/types";

export const softwareAndAiDemoProjects: readonly PortfolioProject[] = [
  {
    slug: "enterprise-operations-and-workflow-suite",
    canonicalPath: "/portfolio/enterprise-operations-and-workflow-suite",
    isDemonstration: true,
    demonstrationLabel: "Demonstration Project",
    category: "software-engineering",
    categoryLabel: "Software Engineering",
    title: "Enterprise Operations & Multi-Department Workflow Suite",
    clientSector: "Corporate & Commercial Operations",
    representativeEnvironment:
      "Demonstration Scenario — Multi-Branch Corporate Group",
    relatedIndustrySlug: "corporate-business",
    summary:
      "Reference enterprise software architecture unifying procurement approvals, asset registries, branch requests, and auditable role-based workflows across distributed corporate teams.",
    services: ["software-engineering", "it-infrastructure-networking"],
    year: "Reference Demo",
    featured: true,
    thumbnail: {
      src: "/images/homepage/division-software.jpg",
      alt: "Architectural visualization of modular enterprise software engineering layers and workflow interfaces",
      caption:
        "Reference blueprint illustrating role-based multi-department workflow architecture.",
    },
    seo: {
      title:
        "Enterprise Operations & Workflow Suite (Demo Architecture) | Portfolio",
      description:
        "GENZ DIGITAL demonstration project illustrating custom enterprise software architecture with TypeScript, Next.js, Node.js, PostgreSQL, and role-based approval workflows.",
      keywords: [
        "enterprise software architecture demonstration",
        "custom business workflow software Bangladesh",
        "TypeScript PostgreSQL enterprise platform",
        "RBAC corporate portal architecture",
      ],
    },
    technologyTags: [
      "TypeScript",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "REST & GraphQL APIs",
      "Role-Based Access Control (RBAC)",
      "Docker",
    ],
    overview: [
      "This demonstration project illustrates how GENZ DIGITAL architects custom internal business software for multi-department enterprises replacing fragmented spreadsheets, email approval chains, and disconnected legacy tools.",
      "Rather than forcing teams into rigid off-the-shelf templates, the reference design models organizational hierarchy, multi-tier approval thresholds, asset lifecycles, and immutable audit logs inside a clean, maintainable TypeScript and PostgreSQL codebase.",
    ],
    objectives: [
      "Replace manual spreadsheet and email-based approvals with structured, auditable digital workflows.",
      "Enforce strict department-level and role-based permissions across branch and headquarters staff.",
      "Provide clean REST API bridges to existing ERP, accounting, or HR payroll systems without data duplication.",
      "Support flexible deployment on either on-premise corporate Linux servers or private cloud infrastructure.",
    ],
    solutionDescription: {
      headline: "Modular Monolith Architecture with Strict Domain Boundaries",
      paragraphs: [
        "The reference platform uses a modular Next.js and Node.js architecture backed by a normalized PostgreSQL schema and Redis job queues. Core operational domains — procurement requests, vendor registries, IT/facility asset tracking, and approval routing — are separated into typed modules with explicit service interfaces.",
        "Every state transition records actor identity, timestamps, attached justification files, and field-level diffs inside an append-only audit table, making internal operational reviews straightforward without custom database scripts.",
      ],
      architectureLayers: [
        {
          layer: "Presentation Layer",
          title: "Role-Adaptive Next.js Web Interface",
          detail:
            "Fast server-rendered dashboards, keyboard-accessible approval queues, and printable PDF/CSV operational exports.",
        },
        {
          layer: "Application & Rules Layer",
          title: "Typed Workflow Engine & API Gateway",
          detail:
            "Deterministic approval routing rules, webhook notifications, and schema-validated REST endpoints for third-party sync.",
        },
        {
          layer: "Data & Runtime Layer",
          title: "PostgreSQL, Redis & Containerized Deployment",
          detail:
            "Encrypted database backups, Redis-backed background notifications, and reproducible Docker containers for local or cloud hosting.",
        },
      ],
    },
    keyDeliverables: [
      "Domain data schema, RBAC permission matrix, and API specification",
      "Role-based web portal for requesters, department approvers, and auditors",
      "Automated ERP/HR synchronization adapter pattern with retry logging",
      "Containerized deployment package, CI checks, and operational handover guide",
    ],
    deploymentConsiderations: [
      "Demonstrates architectural patterns only; actual business rules, ERP connectors, and approval tiers are tailored during discovery.",
      "Designed to run cleanly on-premise when corporate policies restrict external SaaS hosting.",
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
      {
        divisionSlug: "it-infrastructure-networking",
        serviceSlug: "it-infrastructure-solutions",
      },
    ],
  },
  {
    slug: "corporate-b2b-portal-and-commerce-platform",
    canonicalPath: "/portfolio/corporate-b2b-portal-and-commerce-platform",
    isDemonstration: true,
    demonstrationLabel: "Demonstration Project",
    category: "web-development",
    categoryLabel: "Web Development",
    title: "Corporate Web Platform & B2B Distributor Ordering Portal",
    clientSector: "Retail, Distribution & Commercial Trade",
    representativeEnvironment:
      "Demonstration Scenario — Multi-Region Product Distributor",
    relatedIndustrySlug: "retail",
    summary:
      "Reference web architecture pairing a fast, SEO-optimized corporate website with an authenticated B2B dealer portal for tiered catalog browsing, stock visibility, and order tracking.",
    services: ["software-engineering"],
    year: "Reference Demo",
    thumbnail: {
      src: "/images/homepage/hero-systems.jpg",
      alt: "Modern structured digital platform and web systems engineering visual",
      caption:
        "Reference web architecture combining public SEO pages with authenticated B2B ordering workflows.",
    },
    seo: {
      title:
        "Corporate Web Platform & B2B Portal (Demo Architecture) | Portfolio",
      description:
        "GENZ DIGITAL demonstration project showcasing a high-speed Next.js corporate web presence paired with a B2B dealer ordering and stock visibility portal.",
      keywords: [
        "B2B web portal demonstration Bangladesh",
        "Next.js corporate website architecture",
        "e-commerce and distributor ordering portal",
        "web development reference project",
      ],
    },
    technologyTags: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "REST & GraphQL APIs",
      "Automated Testing & CI/CD Pipelines",
    ],
    overview: [
      "This demonstration illustrates how commercial distributors and multi-branch brands unify public product discovery with private dealer ordering inside a single cohesive web platform.",
      "Public catalog and corporate pages are statically generated for fast loading across mobile networks and strong search indexing, while authenticated distributor routes deliver contract pricing, invoice status, and branch stock availability.",
    ],
    objectives: [
      "Deliver sub-second static page loads and clean semantic SEO for public corporate and product pages.",
      "Eliminate phone and messaging errors in B2B wholesale ordering via a structured dealer self-service portal.",
      "Sync SKU catalog, stock availability, and order dispatches cleanly with backend inventory databases.",
      "Maintain full mobile usability for field sales representatives and regional dealers.",
    ],
    solutionDescription: {
      headline: "Hybrid Static Public Storefront + Authenticated B2B Portal",
      paragraphs: [
        "Built on Next.js App Router and TypeScript, the public site leverages static rendering, structured Product and Organization JSON-LD, and responsive WebP/AVIF imagery to perform reliably even on congested mobile connections.",
        "Behind role-gated authentication, verified distributors access personalized price lists, bulk SKU upload forms, credit-limit status checks, and live dispatch updates synchronized via scheduled API adapters.",
      ],
      architectureLayers: [
        {
          layer: "Public Edge Layer",
          title: "SSG Corporate Site & Searchable Product Showcase",
          detail:
            "Crawlable semantic HTML, structured metadata, responsive navigation, and fast lead capture forms.",
        },
        {
          layer: "Dealer Portal Layer",
          title: "Authenticated B2B Ordering & Order History",
          detail:
            "Tiered pricing views, repeat-order templates, invoice downloads, and sales-rep approval queues.",
        },
        {
          layer: "Integration Layer",
          title: "Inventory & Accounting Sync Middleware",
          detail:
            "Idempotent REST/webhook synchronization isolating the web portal from direct legacy database exposure.",
        },
      ],
    },
    keyDeliverables: [
      "Responsive corporate website design system with accessibility compliance",
      "Authenticated B2B ordering workflow and distributor account dashboard",
      "SEO metadata, XML sitemap, and structured data architecture",
      "Documented API integration layer for stock and invoicing connectors",
    ],
    deploymentConsiderations: [
      "Payment gateway, ERP, or courier integrations are scoped per approved regional provider during project discovery.",
      "Illustrative demonstration architecture — not a live customer storefront.",
    ],
    relatedServices: [
      { divisionSlug: "software-engineering", serviceSlug: "web-development" },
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
  {
    slug: "ai-document-extraction-and-approval-pipeline",
    canonicalPath: "/portfolio/ai-document-extraction-and-approval-pipeline",
    isDemonstration: true,
    demonstrationLabel: "Demonstration Project",
    category: "ai-automation",
    categoryLabel: "AI & Automation",
    title: "AI Document Extraction & Human-in-the-Loop Approval Pipeline",
    clientSector: "Enterprise Finance & Operations",
    representativeEnvironment:
      "Demonstration Scenario — High-Volume Invoice & Procurement Processing",
    relatedIndustrySlug: "corporate-business",
    summary:
      "Reference AI automation pipeline combining OCR, structured LLM extraction, deterministic schema validation, and human reviewer queues for invoices, challans, and vendor documents.",
    services: ["ai-intelligent-automation", "software-engineering"],
    year: "Reference Demo",
    featured: true,
    thumbnail: {
      src: "/images/homepage/division-ai.jpg",
      alt: "Applied AI document processing pipeline and structured data workflow visualization",
      caption:
        "Reference AI workflow combining automated extraction with mandatory human verification controls.",
    },
    seo: {
      title:
        "AI Document Extraction & Workflow Automation (Demo Architecture) | Portfolio",
      description:
        "GENZ DIGITAL demonstration project detailing an AI document extraction and human-in-the-loop validation pipeline using Python, OCR, LLM integration, and Next.js review queues.",
      keywords: [
        "AI document processing demonstration",
        "intelligent workflow automation Bangladesh",
        "human in the loop AI extraction",
        "OCR and LLM pipeline architecture",
      ],
    },
    technologyTags: [
      "Python",
      "LLM Integration",
      "RAG Pipelines",
      "Document Extraction & OCR Pipelines",
      "Workflow Orchestration",
      "Human-in-the-Loop Validation Queues",
      "PostgreSQL",
      "Next.js",
    ],
    overview: [
      "Operations and accounts teams routinely re-key supplier invoices, delivery challans, and compliance documents into ERP systems by hand — slowing reconciliation and introducing transcription errors.",
      "This demonstration architecture shows how GENZ DIGITAL pairs automated OCR and structured AI extraction with strict deterministic checks and human review screens so automation accelerates staff without surrendering financial accuracy.",
    ],
    objectives: [
      "Convert scanned PDFs and mobile document captures into validated, structured JSON records.",
      "Flag low-confidence fields, arithmetic mismatches, or duplicate invoice numbers automatically.",
      "Keep finance officers in explicit control via side-by-side source document and extracted field review.",
      "Support on-premise or private API deployment boundaries aligned with internal data confidentiality policies.",
    ],
    solutionDescription: {
      headline: "Extraction -> Deterministic Validation -> Human Sign-Off",
      paragraphs: [
        "Incoming documents enter a Python orchestration queue where pre-processing normalizes skew and contrast before OCR and structured extraction parse vendor details, line items, taxes, and totals into strict typed schemas.",
        "A deterministic validation layer cross-checks line totals against grand totals and compares PO numbers against PostgreSQL reference tables. Documents passing high-confidence rules move cleanly to rapid review; exceptions route straight to a Next.js side-by-side verification screen before posting downstream.",
      ],
      architectureLayers: [
        {
          layer: "Ingestion & OCR Layer",
          title: "Document Normalization & Extraction Workers",
          detail:
            "Python worker pool processing multi-page PDFs and images with confidence scoring per extracted field.",
        },
        {
          layer: "Guardrail Layer",
          title: "Deterministic Math & Schema Validator",
          detail:
            "Non-AI business-rule checks catching arithmetic mismatches, missing tax IDs, and duplicate submissions.",
        },
        {
          layer: "Review & Audit Layer",
          title: "Human-in-the-Loop Next.js Queue",
          detail:
            "Split-pane reviewer UI highlighting uncertain fields, recording operator edits, and triggering approved ERP webhooks.",
        },
      ],
    },
    keyDeliverables: [
      "Document ingestion, OCR, and structured schema extraction service",
      "Configurable business-rule validator and duplicate detection logic",
      "Operator review dashboard with full audit log and correction history",
      "Pilot evaluation harness using client-supplied document samples",
    ],
    deploymentConsiderations: [
      "Accuracy depends on real document scan quality and template diversity; a representative sample pilot is always performed prior to production rollout.",
      "Demonstration blueprint only — no fabricated processing-speed or error-reduction percentages.",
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
    slug: "packaging-line-visual-inspection-station",
    canonicalPath: "/portfolio/packaging-line-visual-inspection-station",
    isDemonstration: true,
    demonstrationLabel: "Demonstration Project",
    category: "computer-vision",
    categoryLabel: "Computer Vision",
    title: "Packaging-Line Visual Inspection & Label Verification Pilot",
    clientSector: "Manufacturing & Industrial Quality",
    representativeEnvironment:
      "Demonstration Scenario — Controlled Industrial Packaging Station",
    relatedIndustrySlug: "manufacturing",
    summary:
      "Reference computer vision architecture using controlled lighting, fixed industrial cameras, local ONNX Runtime edge inference, and operator review screens for label presence and alignment checks.",
    services: ["ai-intelligent-automation", "iot-smart-automation"],
    year: "Reference Demo",
    thumbnail: {
      src: "/images/homepage/hero-ai.webp",
      alt: "Computer vision object detection and visual inspection model architecture visual",
      caption:
        "Reference edge computer vision station designed for local on-premise industrial inspection.",
    },
    seo: {
      title:
        "Packaging-Line Computer Vision Inspection (Demo Architecture) | Portfolio",
      description:
        "GENZ DIGITAL demonstration project outlining a local ONNX Runtime computer vision station for industrial label verification and packaging inspection.",
      keywords: [
        "computer vision visual inspection demonstration",
        "industrial packaging label detection",
        "ONNX Runtime OpenCV edge inference",
        "manufacturing computer vision Bangladesh",
      ],
    },
    technologyTags: [
      "Python",
      "PyTorch",
      "OpenCV",
      "ONNX Runtime",
      "Edge Video Inference",
      "Linux Servers",
      "Docker",
    ],
    overview: [
      "High-speed manual visual inspection on packaging lines suffers from operator fatigue over multi-hour shifts, allowing missing batch labels, crooked seals, or inverted cartons to slip into dispatch.",
      "This demonstration project outlines a disciplined, pilot-first computer vision station running entirely on a local Linux edge node — combining consistent illumination, OpenCV pre-processing, and ONNX Runtime inference to assist line operators without requiring cloud connectivity.",
    ],
    objectives: [
      "Flag missing, skewed, or unreadable batch/carton labels in real time at a fixed inspection point.",
      "Run inference locally on-premise so inspection continues reliably regardless of internet availability.",
      "Provide supervisors with an instant snapshot review screen for every flagged exception.",
      "Validate real-world precision and false-alarm rates in a single-line pilot before scaling.",
    ],
    solutionDescription: {
      headline: "Controlled Lighting + Local Edge Inference + Operator Console",
      paragraphs: [
        "Reliable industrial computer vision begins with physical consistency: fixed camera geometry, glare-controlled lighting, and predictable background contrast. Frames captured via OpenCV are cropped to defined regions of interest before running quantized PyTorch models exported to ONNX Runtime.",
        "When an item falls below configured alignment or presence thresholds, the station logs a timestamped snapshot and triggers an alert indicator on the operator review display — preserving human supervisory judgment while reducing repetitive eye strain.",
      ],
      architectureLayers: [
        {
          layer: "Optical & Capture Layer",
          title: "Fixed Camera Mount & Controlled Lighting Hood",
          detail:
            "Consistent illumination and framing isolating the inspection zone from ambient factory lighting shifts.",
        },
        {
          layer: "Edge Inference Layer",
          title: "Local Linux Node with OpenCV & ONNX Runtime",
          detail:
            "Low-latency local model execution packaged in Docker with zero external cloud upload required.",
        },
        {
          layer: "Supervisory Layer",
          title: "Exception Snapshot Log & Quality Dashboard",
          detail:
            "Shift-level exception counts, operator confirmation tags, and dataset export for iterative model refinement.",
        },
      ],
    },
    keyDeliverables: [
      "Site lighting and camera geometry feasibility assessment",
      "Annotated pilot dataset workflow and calibrated ONNX Runtime model",
      "Containerized local edge inference service and operator review UI",
      "Precision/recall pilot report prior to multi-line expansion decisions",
    ],
    deploymentConsiderations: [
      "Visual inspection performance depends heavily on packaging uniformity, line speed, and lighting control; every real deployment starts with a site-calibrated pilot.",
      "Demonstration reference architecture — not a claim of universal defect detection across uncontrolled environments.",
    ],
    relatedServices: [
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "computer-vision",
      },
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "ai-solutions",
      },
      { divisionSlug: "iot-smart-automation", serviceSlug: "industrial-iot" },
    ],
  },
  {
    slug: "multi-branch-retail-footfall-and-queue-analytics",
    canonicalPath: "/portfolio/multi-branch-retail-footfall-and-queue-analytics",
    isDemonstration: true,
    demonstrationLabel: "Demonstration Project",
    category: "video-analytics",
    categoryLabel: "Video Analytics",
    title:
      "Multi-Branch Retail Footfall, Occupancy & Queue Analytics Architecture",
    clientSector: "Retail & Commercial Showrooms",
    representativeEnvironment:
      "Demonstration Scenario — Multi-Outlet Retail Chain",
    relatedIndustrySlug: "retail",
    summary:
      "Privacy-conscious video analytics architecture transforming overhead ONVIF camera feeds into anonymous footfall counts, zone occupancy trends, and checkout queue alerts.",
    services: [
      "ai-intelligent-automation",
      "physical-security-surveillance",
    ],
    year: "Reference Demo",
    thumbnail: {
      src: "/images/services/security-control-room.jpg",
      alt: "Centralized monitoring and video analytics operations console displaying structured facility feeds",
      caption:
        "Reference video analytics architecture delivering anonymous operational metrics across retail branches.",
    },
    seo: {
      title:
        "Retail Footfall & Queue Video Analytics (Demo Architecture) | Portfolio",
      description:
        "GENZ DIGITAL demonstration project showcasing privacy-conscious ONVIF video analytics for people counting, occupancy tracking, and checkout queue monitoring.",
      keywords: [
        "retail video analytics demonstration",
        "people counting and queue monitoring Bangladesh",
        "ONVIF RTSP edge analytics",
        "anonymous occupancy analytics architecture",
      ],
    },
    technologyTags: [
      "ONVIF / RTSP Video Streams",
      "OpenCV",
      "ONNX Runtime",
      "Edge Video Inference",
      "PostgreSQL",
      "Next.js",
      "Surveillance VLAN & Firewall Isolation",
    ],
    overview: [
      "Multi-branch retail operators often see final daily sales numbers but lack visibility into hourly store traffic, conversion opportunities, or checkout congestion across locations.",
      "This demonstration project shows how GENZ DIGITAL layers anonymous, non-identifying video analytics onto overhead entrance and checkout IP cameras to generate actionable staffing and traffic dashboards while storing only aggregate counts — not facial profiles.",
    ],
    objectives: [
      "Measure directional entrance/exit footfall and peak store occupancy across branches.",
      "Alert floor managers when checkout queue length exceeds configurable wait thresholds.",
      "Operate over existing or newly deployed ONVIF-compliant IP cameras without transmitting raw video to public clouds.",
      "Enforce privacy by design through anonymous aggregate counting and masked exclusion zones.",
    ],
    solutionDescription: {
      headline: "Local Edge Counting Nodes -> Aggregate Branch Telemetry",
      paragraphs: [
        "Each branch runs a compact Linux edge inference appliance connected to the isolated surveillance VLAN. Overhead camera RTSP streams are analyzed locally using calibrated tripwire and region-of-interest zones, emitting lightweight anonymized event counts over encrypted TLS links to a central PostgreSQL analytics store.",
        "Regional managers inspect hourly traffic curves, branch comparisons, and queue-alert history inside a Next.js BI dashboard — pairing operational footfall visibility with existing POS reporting.",
      ],
      architectureLayers: [
        {
          layer: "Camera & Network Layer",
          title: "Overhead ONVIF IP Cameras on Isolated VLAN",
          detail:
            "Dedicated camera mounting angles optimized for top-down counting accuracy and minimal occlusion.",
        },
        {
          layer: "Edge Analytics Layer",
          title: "Local RTSP Stream Processing & Masking",
          detail:
            "Per-branch ONNX Runtime inference applying privacy masks and discarding raw frames after counting.",
        },
        {
          layer: "Reporting Layer",
          title: "Centralized Multi-Branch BI Dashboard",
          detail:
            "Hourly footfall trends, queue-threshold alerts, and CSV/API export for retail management teams.",
        },
      ],
    },
    keyDeliverables: [
      "Entrance and checkout camera placement & angle specification",
      "Edge counting pipeline with configurable tripwires and privacy zones",
      "Multi-branch footfall and queue monitoring web dashboard",
      "Manual baseline count calibration checklist during commissioning",
    ],
    deploymentConsiderations: [
      "Designed for non-identifying operational analytics; does not perform public facial profiling.",
      "Camera angle, lighting glare, and doorway width directly affect counting accuracy and are verified during site survey.",
    ],
    relatedServices: [
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "intelligent-video-analytics",
      },
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "business-intelligence",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "customized-cctv-solutions",
      },
    ],
  },
];
