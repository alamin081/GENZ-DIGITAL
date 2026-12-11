import { approvedCompanyCapabilities } from "@/config/capabilities";
import type { ServiceLandingPageContent } from "@/components/services/landing";

export const softwareDevelopmentContent: ServiceLandingPageContent = {
  slug: "software-development",
  canonicalPath: "/services/software-development",
  divisionSlug: "software-engineering",
  divisionTitle: "Software Engineering",
  breadcrumbLabel: "Software Development",
  seo: {
    title: "Custom Software Development & Enterprise Applications in Bangladesh",
    description:
      "GENZ DIGITAL engineers custom business software, enterprise applications, workflow systems, management systems, and API integrations for organizations in Bangladesh and international markets.",
    keywords: [
      "custom software development Bangladesh",
      "enterprise application development",
      "workflow management software",
      "business management systems Bangladesh",
      "enterprise software integration",
    ],
  },
  hero: {
    eyebrow: "Software Engineering Division • Custom Systems",
    h1: "Custom Business Software & Enterprise Applications Built Around Your Operations.",
    subtitle:
      "We architect and deliver bespoke operational platforms, multi-department management systems, automated workflow engines, and resilient system integrations tailored to how your organization actually runs.",
    highlights: [
      "Custom Business & Enterprise Applications",
      "Approval Workflows & Management Systems",
      "ERP, Hardware & Third-Party API Integrations",
      "On-Premise or Cloud Deployment Architecture",
    ],
    visual: {
      src: "/images/solutions/solution-software-engineering.webp",
      alt: "GENZ DIGITAL custom enterprise software architecture visualization",
      captionTitle: "Domain-Driven Enterprise Engineering",
      captionSubtitle: "Clean Architecture • Role Governance • Auditable Data Models",
    },
  },
  introduction: {
    eyebrow: "Service Overview",
    title:
      "Off-the-shelf software forces teams to bend around rigid templates. Purpose-built software adapts to your competitive advantage.",
    paragraphs: [
      "Growing companies and established enterprises often outgrow spreadsheets and disconnected SaaS subscriptions. Manual data re-entry across accounting, inventory, approvals, field reporting, and physical facility logs slows decisions and creates audit risk.",
      "GENZ DIGITAL designs custom software from first principles — translating your operational rules, role hierarchies, reporting needs, and compliance boundaries into maintainable software systems owned by your organization, ready for either local server rooms or modern cloud infrastructure.",
    ],
    pillars: [
      {
        title: "Full Ownership & Maintainability",
        description:
          "Clean TypeScript, Python, or Go codebases structured with modular boundaries and clear documentation so your software remains easy to evolve.",
      },
      {
        title: "Data Integrity & Auditability",
        description:
          "Normalized relational schemas, role-based access controls, and structured activity logs protect operational accuracy across departments.",
      },
      {
        title: "Built to Connect Beyond Code",
        description:
          "Because GENZ DIGITAL also engineers IT infrastructure, biometric access, and IoT systems, our software integrates cleanly with physical operations.",
      },
    ],
  },
  problems: {
    eyebrow: "Business Problems Addressed",
    title: "Solving Operational Friction That Off-the-Shelf Tools Cannot Fix",
    description:
      "Organizations typically engage our Software Development team when fragmented processes begin limiting visibility, speed, or compliance.",
    items: [
      {
        number: "01",
        problem: "Fragmented Spreadsheets & Manual Data Re-Entry",
        resolution:
          "Consolidate scattered operational sheets into a single validated database with structured input forms, automated calculations, and real-time reporting.",
      },
      {
        number: "02",
        problem: "Disconnected Departmental & Legacy Software",
        resolution:
          "Engineer reliable API bridges, middleware connectors, and event pipelines that synchronize ERP, accounting, HR, and operational tools without manual CSV exports.",
      },
      {
        number: "03",
        problem: "Slow, Untracked Approval & Operational Workflows",
        resolution:
          "Implement multi-stage digital approval workflows with role-based permissions, escalation reminders, and complete timestamped audit histories.",
      },
      {
        number: "04",
        problem: "Rigid Per-Seat Licensing & Vendor Lock-In",
        resolution:
          "Deliver custom enterprise applications deployed on your preferred cloud or on-premise Linux infrastructure with predictable long-term control.",
      },
    ],
  },
  capabilities: {
    eyebrow: "Software Development Capabilities",
    title: "Five Core Pillars of Custom Software Delivery",
    description:
      "Every capability is scoped around measurable operational workflows, security governance, and long-term extensibility.",
    items: [
      {
        code: "CAP 01",
        title: "Custom Business Software",
        description:
          "Tailored operational software designed from the ground up to automate specialized commercial, service, or industrial workflows.",
        highlights: [
          "Domain-modeled business rules & pricing logic",
          "Custom reporting & export engines",
          "Clean multi-user web or desktop-accessible interfaces",
        ],
      },
      {
        code: "CAP 02",
        title: "Enterprise Applications",
        description:
          "High-reliability multi-branch platforms engineered for complex organizational hierarchies, strict access control, and high concurrency.",
        highlights: [
          "Granular Role-Based Access Control (RBAC)",
          "Branch-level data isolation & executive rollups",
          "Audit logging & resilient backup alignment",
        ],
      },
      {
        code: "CAP 03",
        title: "Workflow Systems",
        description:
          "Digital process orchestration covering procurement requests, document reviews, service ticketing, compliance sign-offs, and escalations.",
        highlights: [
          "Configurable multi-step approval routing",
          "Status tracking, SLA timers & notifications",
          "Optional AI automation hooks for document intake",
        ],
      },
      {
        code: "CAP 04",
        title: "Management Systems",
        description:
          "Purpose-built inventory, asset, fleet, order, workforce, and facility management platforms tailored to industry-specific tracking needs.",
        highlights: [
          "Centralized asset, stock & lifecycle registries",
          "Real-time operational status dashboards",
          "Role-specific views for operators & executives",
        ],
      },
      {
        code: "CAP 05",
        title: "System & API Integrations",
        description:
          "Robust REST, GraphQL, and webhook middleware linking custom applications to accounting suites, biometric attendance, IoT sensors, and partner systems.",
        highlights: [
          "Contract-validated API gateways & sync queues",
          "Biometric attendance & physical hardware bridges",
          "Resilient retry policies & integration monitoring",
        ],
      },
    ],
  },
  techStack: {
    eyebrow: "Approved Technology Stack",
    title: "Proven Languages, Databases & Runtime Foundations",
    description:
      "Selected strictly from GENZ DIGITAL's approved engineering capabilities for stability, hiring continuity, and enterprise security.",
    groups: [
      {
        category: "Application & Backend Engineering",
        role: "Type-safe application logic, high-throughput services, and enterprise interfaces",
        technologies: [
          ...approvedCompanyCapabilities.softwareAndWeb.languagesAndFrameworks,
        ],
      },
      {
        category: "Data Persistence & Caching",
        role: "Transactional relational storage, complex reporting queries, and fast queue caching",
        technologies: [
          ...approvedCompanyCapabilities.softwareAndWeb.databasesAndCaching,
        ],
      },
      {
        category: "APIs & Access Architecture",
        role: "Structured interoperability, role governance, and maintainable module boundaries",
        technologies: [
          ...approvedCompanyCapabilities.softwareAndWeb.apisAndArchitecture,
        ],
      },
      {
        category: "Deployment & Operations Runtime",
        role: "Containerized delivery for both private on-premise server rooms and cloud environments",
        technologies: [
          ...approvedCompanyCapabilities.softwareAndWeb.deliveryAndRuntime,
        ],
      },
    ],
  },
  process: {
    eyebrow: "Software Engineering Lifecycle",
    title: "Structured Delivery From Domain Discovery to Production Rollout",
    description:
      "Each phase produces concrete artifacts so business stakeholders and technical leads share full visibility before code reaches production.",
    steps: [
      {
        step: "01",
        title: "Domain & Workflow Discovery",
        detail:
          "Map current operational bottlenecks, user roles, edge-case business rules, and existing data sources with key stakeholders.",
      },
      {
        step: "02",
        title: "System Architecture & Data Modeling",
        detail:
          "Design relational schemas, API contracts, security boundaries, and deployment topology tailored to on-premise or cloud hosting.",
      },
      {
        step: "03",
        title: "Iterative Module Engineering",
        detail:
          "Deliver vertical feature slices in reviewed milestones so operational teams can validate workflows early rather than waiting until launch.",
      },
      {
        step: "04",
        title: "Systems & Data Integration",
        detail:
          "Connect external APIs, legacy exports, or physical hardware controllers (such as attendance or IoT gateways) with structured error handling.",
      },
      {
        step: "05",
        title: "QA, Security & UAT Validation",
        detail:
          "Verify role permissions, edge-case calculations, load stability, and user acceptance testing against documented business scenarios.",
      },
      {
        step: "06",
        title: "Controlled Deployment & Handover",
        detail:
          "Execute production migration, operator onboarding, technical documentation handover, and ongoing technical support where scoped.",
      },
    ],
  },
  industries: {
    eyebrow: "Industries & Operational Use Cases",
    title: "Where Custom Software Delivers Immediate Operational Control",
    description:
      "Examples of how organizations across Bangladesh and global markets apply custom business software.",
    useCases: [
      {
        industry: "Manufacturing & Supply Chain",
        scenario:
          "Raw material tracking, shift production logging, quality inspection approvals, and warehouse dispatch management synchronized with plant systems.",
        outcomeFocus: "Production visibility & reduced dispatch errors",
      },
      {
        industry: "Corporate Groups & Conglomerates",
        scenario:
          "Multi-company procurement workflows, capital expenditure approval routing, asset registries, and consolidated management dashboards.",
        outcomeFocus: "Cross-entity governance & faster approvals",
      },
      {
        industry: "Healthcare & Diagnostics",
        scenario:
          "Internal operational scheduling, inventory tracking, departmental workflow coordination, and role-governed administrative portals.",
        outcomeFocus: "Auditable workflows & reliable daily coordination",
      },
      {
        industry: "Financial & Commercial Services",
        scenario:
          "Document verification queues, client onboarding management systems, compliance audit trails, and secure back-office integrations.",
        outcomeFocus: "Traceable governance & structured access control",
      },
      {
        industry: "Logistics & Distribution",
        scenario:
          "Fleet assignment, dealer order management, invoicing integration, and multi-warehouse inventory reconciliation.",
        outcomeFocus: "Real-time order-to-delivery accuracy",
      },
      {
        industry: "Education & Institutions",
        scenario:
          "Unified institutional management platforms linking enrollment, fee workflows, smart attendance integration, and administrative reporting.",
        outcomeFocus: "Streamlined campus administration",
      },
    ],
  },
  showcase: {
    eyebrow: "Project Showcase — Architectural Demonstrations",
    title: "Reference Software Architectures",
    description:
      "Sample engineering demonstrations illustrating how GENZ DIGITAL designs custom business software and integrations.",
    notice:
      "The items below are sample architectural demonstrations prepared to illustrate our custom software engineering approach. Client-specific case studies are published only with formal authorization.",
    items: [
      {
        title: "Multi-Branch Procurement & Approval Workflow Engine",
        domain: "Workflow System",
        summary:
          "A demonstration enterprise workflow platform managing requisition intake, budget threshold routing, vendor quotation comparison, and auditable multi-tier sign-offs across branch offices.",
        keyComponents: [
          "Configurable approval rules tied to role & amount thresholds",
          "PostgreSQL audit log recording every state transition",
          "REST API integration hooks for accounting synchronization",
        ],
        tags: ["TypeScript", "Next.js", "PostgreSQL", "RBAC"],
      },
      {
        title: "Industrial Inventory, Asset & Maintenance Management System",
        domain: "Management System",
        summary:
          "A custom operations blueprint tracking spare parts, preventative equipment schedules, multi-warehouse stock movements, and plant maintenance work orders.",
        keyComponents: [
          "Normalized stock ledger preventing silent balance drift",
          "Role-specific views for storekeepers, engineers, and management",
          "Containerized on-premise Linux deployment profile",
        ],
        tags: ["Node.js", "PostgreSQL", "Redis", "Docker"],
      },
      {
        title: "Workforce Attendance & Enterprise HR Integration Hub",
        domain: "System Integration",
        summary:
          "A middleware and management console bridging multi-site biometric attendance devices with payroll rules, shift exceptions, and leave approval workflows.",
        keyComponents: [
          "Fault-tolerant sync queue buffering branch connectivity drops",
          "Automated shift & overtime exception flagging",
          "Structured REST API exposing clean payroll-ready summaries",
        ],
        tags: ["Python", "PostgreSQL", "REST APIs", "Hardware Sync"],
      },
    ],
  },
  faqs: {
    eyebrow: "Software Development FAQ",
    title: "Key Questions Before Starting a Custom Build",
    description:
      "Practical answers covering ownership, hosting options, integrations, and phased delivery.",
    items: [
      {
        question:
          "When should an organization build custom software instead of buying an off-the-shelf tool?",
        answer:
          "Custom software makes strong business sense when your operational workflows are core to how you operate, when multiple disconnected tools require constant manual reconciliation, or when strict on-premise hosting, hardware integration, or custom governance rules cannot be met cleanly by generic SaaS products.",
      },
      {
        question:
          "Can our custom software be deployed on our own local servers or data center?",
        answer:
          "Yes. We package applications cleanly using Docker and Linux server standards so they can run either on your on-premise infrastructure in Bangladesh or on cloud infrastructure depending on your security and compliance requirements.",
      },
      {
        question:
          "Can you integrate custom software with our existing ERP, accounting, or biometric hardware?",
        answer:
          "Yes. During discovery we evaluate existing APIs, database export structures, or hardware controller protocols to engineer reliable integration layers without disrupting ongoing operations.",
      },
      {
        question:
          "How do you ensure we are not locked into a black-box codebase?",
        answer:
          "We write structured, strictly typed code using mainstream technologies (TypeScript, Node.js, Python, Go, PostgreSQL) accompanied by architecture documentation, schema specs, and deployment runbooks.",
      },
      {
        question:
          "Is post-launch technical support and feature enhancement available?",
        answer:
          "Yes, ongoing maintenance, bug resolution, and phased feature iterations are available under an agreed post-deployment support scope tailored to your system's operational criticality.",
      },
    ],
  },
  related: {
    eyebrow: "Related Engineering Services",
    title: "Extend Your Software With Connected Capabilities",
    description:
      "Pair custom business software with web interfaces, mobile workforce tools, AI workflows, or security assessments.",
    refs: [
      { divisionSlug: "software-engineering", serviceSlug: "web-development" },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "api-system-integration",
      },
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "ai-automation",
      },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "mobile-app-development",
      },
      {
        divisionSlug: "data-center-infrastructure",
        serviceSlug: "cloud-infrastructure",
      },
      {
        divisionSlug: "data-center-infrastructure",
        serviceSlug: "cloud-infrastructure",
      },
    ],
  },
  cta: {
    eyebrow: "Software Architecture Consultation",
    title: "Have a Core Workflow or Enterprise System You Want to Engineer Properly?",
    description:
      "Share your operational requirements and integration goals with GENZ DIGITAL's software architects for a clear technical scoping discussion.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore Software Engineering Division",
    secondaryHref: "/services/software-engineering",
  },
};
