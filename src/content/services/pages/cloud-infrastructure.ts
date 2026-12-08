import type { InfrastructurePageContent } from "@/components/services/infrastructure";

export const cloudInfrastructureContent: InfrastructurePageContent = {
  slug: "cloud-infrastructure",
  canonicalPath: "/services/cloud-infrastructure",
  divisionSlug: "it-infrastructure-data-center",
  divisionTitle: "IT Infrastructure & Data Center",
  breadcrumbLabel: "Cloud Infrastructure",
  seo: {
    title: "Cloud Architecture, Migration Planning & Hybrid Cloud Solutions",
    description:
      "GENZ DIGITAL designs cloud architecture, phased cloud migration plans, containerized cloud deployments, hybrid cloud solutions connecting on-premise servers, and centralized infrastructure monitoring.",
    keywords: [
      "cloud infrastructure solutions Bangladesh",
      "cloud architecture engineering",
      "cloud migration planning",
      "hybrid cloud solutions Bangladesh",
      "containerized cloud deployment",
    ],
  },
  hero: {
    eyebrow: "IT Infrastructure & Data Center • Cloud & Hybrid",
    h1: "Pragmatic Cloud Architecture, Phased Migrations & Hybrid Cloud Infrastructure.",
    subtitle:
      "We help businesses architect, deploy, and monitor cloud and hybrid infrastructure — combining containerized cloud elasticity with disciplined cost governance, security baselines, and seamless links to on-premise systems.",
    highlights: [
      "Clean Cloud Architecture & Workload Sizing",
      "Risk-Managed Phased Cloud Migration Planning",
      "Containerized Docker & Kubernetes Deployment",
      "Hybrid Cloud Bridging On-Premise & Cloud Assets",
    ],
    visual: {
      src: "/images/services/infra-cloud.jpg",
      alt: "Minimalist architectural visualization of modular hybrid cloud compute nodes and optical interconnects",
      captionTitle: "Portable, Vendor-Neutral Cloud Engineering",
      captionSubtitle: "Cloud Architecture • Phased Migration • Hybrid Interconnects • Monitoring",
    },
  },
  introduction: {
    eyebrow: "Cloud Engineering Strategy",
    title:
      "Moving to the cloud without architectural discipline simply trades hardware headaches for unpredictable bills and misconfigured exposure.",
    paragraphs: [
      "Cloud infrastructure offers elastic scaling, rapid environment provisioning, and geographic reach — yet rushing legacy workloads into the cloud without proper network isolation, IAM governance, backup automation, and cost boundaries often backfires.",
      "GENZ DIGITAL designs clean, portable cloud and hybrid architectures grounded in Linux, Docker, Kubernetes, and repeatable deployment workflows. Whether launching cloud-native software platforms, migrating existing enterprise applications in safe phases, or linking local Bangladesh server rooms with cloud services in a hybrid model, we engineer for clarity, security, and predictable operating cost.",
    ],
    principles: [
      {
        title: "Right Workload in the Right Place",
        description:
          "Not every workload belongs exclusively in public cloud. We evaluate latency, data residency, bandwidth, and cost objectively to recommend cloud, on-premise, or hybrid placement.",
      },
      {
        title: "Portable, Container-First Standards",
        description:
          "Packaging applications cleanly with Docker, Linux standards, and PostgreSQL reduces unnecessary provider lock-in and simplifies environment parity.",
      },
      {
        title: "Cost & Security Hygiene From Day One",
        description:
          "Least-privilege IAM roles, private networking, automated backups, and resource-sizing budgets are configured before production traffic arrives.",
      },
    ],
  },
  components: {
    eyebrow: "Cloud & Hybrid Components",
    title: "Architectural Building Blocks of Resilient Cloud Environments",
    description:
      "Core logical components engineered consistently across cloud-native and hybrid deployments.",
    items: [
      {
        code: "CLD 01",
        layer: "Network Isolation",
        name: "Private Virtual Networks & Subnets",
        description:
          "Segmented public edge layers and private application/database subnets protected by strict security groups and controlled ingress.",
        specs: [
          "Public load balancers separated from private compute",
          "Zero direct public internet exposure for databases",
          "Encrypted VPN tunnels to on-premise offices",
        ],
      },
      {
        code: "CLD 02",
        layer: "Compute Runtime",
        name: "Containerized & Linux Compute Workloads",
        description:
          "Docker and Kubernetes orchestration or hardened Linux virtual machines sized cleanly for web apps, APIs, and AI services.",
        specs: [
          "Repeatable container builds & CI/CD pipelines",
          "Health checks, rolling updates & rollback safety",
          "Right-sized instance profiles avoiding idle waste",
        ],
      },
      {
        code: "CLD 03",
        layer: "Managed Data",
        name: "Database, Caching & Object Storage",
        description:
          "Hardened PostgreSQL instances, Redis caching tiers, and encrypted object storage for backups, media assets, and document archives.",
        specs: [
          "Encrypted storage at rest & TLS in transit",
          "Automated daily backups & point-in-time recovery",
          "Tested restore workflows to staging environments",
        ],
      },
      {
        code: "CLD 04",
        layer: "Hybrid Bridge",
        name: "On-Premise to Cloud Interconnects",
        description:
          "Encrypted site-to-site VPNs and secure API sync pipelines connecting local data centers, branch offices, and cloud workloads.",
        specs: [
          "Private routing between HQ racks & cloud VPCs",
          "Off-site encrypted backup replication targets",
          "Local edge processing paired with cloud portals",
        ],
      },
      {
        code: "CLD 05",
        layer: "Identity & Access",
        name: "IAM Policies & Secrets Governance",
        description:
          "Least-privilege user and service identities, MFA enforcement for administrators, and centralized secrets management.",
        specs: [
          "Separate staging and production access boundaries",
          "No hardcoded credentials inside code repositories",
          "Audit logging of administrative configuration changes",
        ],
      },
      {
        code: "CLD 06",
        layer: "Observability",
        name: "Unified Cloud & Hybrid Monitoring",
        description:
          "Centralized dashboards tracking CPU, memory, latency, error rates, storage growth, and budget alert thresholds.",
        specs: [
          "Unified metrics across cloud and on-premise nodes",
          "Proactive billing & resource anomaly notifications",
          "Structured application & infrastructure log aggregation",
        ],
      },
    ],
  },
  capabilities: {
    eyebrow: "Technical Capabilities",
    title: "Five Core Cloud & Hybrid Infrastructure Services",
    description:
      "Vendor-neutral engineering spanning planning, safe migration, deployment, hybrid integration, and monitoring.",
    items: [
      {
        code: "CLD 01",
        title: "Cloud Architecture",
        description:
          "Designing clean, secure, cost-conscious cloud blueprints covering networking, compute, databases, backups, and CI/CD delivery.",
        deliverables: [
          "Reference VPC, subnet & security-group blueprints",
          "Workload sizing & recurring cost projection model",
          "Backup, recovery & environment-separation design",
        ],
      },
      {
        code: "CLD 02",
        title: "Cloud Migration Planning",
        description:
          "Structured discovery and phased transition plans moving legacy servers or applications to the cloud without rushed cutovers.",
        deliverables: [
          "Application dependency & readiness assessment",
          "Wave-by-wave migration sequence & rollback plans",
          "Data transfer & cutover downtime minimization plan",
        ],
      },
      {
        code: "CLD 03",
        title: "Cloud Infrastructure Deployment",
        description:
          "Provisioning hardened Linux servers, Docker/Kubernetes runtimes, databases, TLS ingress, and automated deployment pipelines.",
        deliverables: [
          "Staging & production environment provisioning",
          "Containerized application & database deployment",
          "Hardened access controls & automated backups",
        ],
      },
      {
        code: "CLD 04",
        title: "Hybrid Cloud Solutions",
        description:
          "Connecting on-premise server rooms or plant systems with cloud portals, off-site backups, or remote workforce services securely.",
        deliverables: [
          "Encrypted site-to-site VPN & private routing",
          "Workload placement split (local latency vs. cloud reach)",
          "Hybrid backup & disaster-recovery synchronization",
        ],
      },
      {
        code: "CLD 05",
        title: "Infrastructure Monitoring",
        description:
          "Implementing unified telemetry, uptime checks, log centralization, and resource alerting across cloud and hybrid assets.",
        deliverables: [
          "Compute, database & endpoint health dashboards",
          "Actionable alert routing & log retention setup",
          "Ongoing utilization & right-sizing visibility",
        ],
      },
    ],
  },
  topologyDiagram: {
    eyebrow: "Hybrid Cloud Architecture Illustration",
    title: "Reference Hybrid Cloud & On-Premise Integration Topology",
    description:
      "How public-facing cloud apps, private cloud databases, and on-premise enterprise facilities connect cleanly.",
    nodes: [
      {
        tier: "EDGE / CDN",
        title: "TLS Ingress & Web Delivery",
        elements: "HTTPS Load Balancing • Edge Caching • WAF Policies",
        role: "Delivers fast, encrypted access for external customers, partners, and mobile apps.",
      },
      {
        tier: "PRIVATE CLOUD",
        title: "Container Compute & Managed Data",
        elements: "Docker / Kubernetes • PostgreSQL • Redis",
        role: "Executes web portals, APIs, and AI services inside isolated private subnets.",
      },
      {
        tier: "HYBRID LINK",
        title: "Encrypted Site-to-Site Interconnect",
        elements: "VPN Tunnel • Private Routing • Sync Pipelines",
        role: "Bridges cloud workloads cleanly with HQ servers, ERP systems, or local sites.",
      },
      {
        tier: "ON-PREMISE",
        title: "Local Data Center & Edge Systems",
        elements: "Local Server Room • Surveillance • IoT Gateways",
        role: "Retains latency-sensitive, local-residency, or physical facility workloads on site.",
      },
    ],
    securityRail:
      "Least-privilege IAM, private database isolation, encrypted transit/rest, automated off-site snapshots, and centralized telemetry govern both cloud and on-premise halves.",
    footnote:
      "Reference hybrid architecture. Cloud platform selection and regional hosting locations are chosen based on client requirements and compliance constraints.",
  },
  methodology: {
    eyebrow: "Implementation Methodology",
    title: "Six Controlled Phases for Safe Cloud & Hybrid Rollout",
    description:
      "Minimizing migration risk and surprise cloud spend through staged validation.",
    steps: [
      {
        step: "01",
        title: "Workload & Readiness Discovery",
        detail:
          "Catalog applications, data sensitivity, latency needs, compliance rules, and current hosting costs.",
      },
      {
        step: "02",
        title: "Target Architecture & Cost Modeling",
        detail:
          "Design network boundaries, compute tiers, hybrid connectivity, backup schedules, and projected monthly resource footprints.",
      },
      {
        step: "03",
        title: "Sandbox & Staging Provisioning",
        detail:
          "Build isolated staging infrastructure, harden IAM and firewall rules, and automate repeatable deployment pipelines.",
      },
      {
        step: "04",
        title: "Pilot Workload Migration & Testing",
        detail:
          "Migrate non-critical or pilot workloads first to validate latency, database integrity, backups, and monitoring.",
      },
      {
        step: "05",
        title: "Production Cutover & Verification",
        detail:
          "Execute scheduled production switchover with tested rollback procedures and live telemetry observation.",
      },
      {
        step: "06",
        title: "Handover & Right-Sizing Review",
        detail:
          "Transfer full cloud account ownership, architecture runbooks, and optional agreed monitoring/support scopes.",
      },
    ],
  },
  businessApplications: {
    eyebrow: "Business Applications",
    title: "Practical Cloud & Hybrid Patterns Across Organizations",
    description:
      "How businesses combine cloud reach with on-premise control.",
    items: [
      {
        sector: "Startups & SaaS Platforms",
        title: "Scalable Production Cloud Foundations",
        description:
          "Clean staging/production separation, containerized CI/CD, and managed PostgreSQL ready to grow with user demand.",
        focus: "Fast, repeatable product delivery",
      },
      {
        sector: "Multi-Branch Enterprises",
        title: "Centralized Cloud Portals + Local Resilience",
        description:
          "Hosting customer and branch portals in the cloud while linking securely to headquarters databases via encrypted VPN.",
        focus: "Accessible nationwide & global reach",
      },
      {
        sector: "On-Premise Enterprises",
        title: "Hybrid Off-Site Backup & DR Target",
        description:
          "Replicating encrypted database and file backups from local server rooms to isolated cloud object storage for site disaster protection.",
        focus: "Geographic disaster resilience",
      },
      {
        sector: "E-Commerce & Digital Retail",
        title: "Elastic Traffic-Ready Storefronts",
        description:
          "Edge-cached frontends paired with containerized APIs and Redis caching handling seasonal promotional traffic spikes cleanly.",
        focus: "Predictable storefront responsiveness",
      },
      {
        sector: "Industrial & Smart Facilities",
        title: "Edge Processing + Cloud Analytics",
        description:
          "Keeping real-time CCTV and IoT control local on site while streaming aggregated operational KPIs to executive cloud dashboards.",
        focus: "Low local bandwidth + multi-site insight",
      },
      {
        sector: "International Teams",
        title: "Distributed Application Hosting",
        description:
          "Hosting web applications and APIs in regions close to international clients while maintaining unified engineering governance.",
        focus: "Low-latency regional user experience",
      },
    ],
  },
  securityAndReliability: {
    eyebrow: "Security & Reliability Considerations",
    title: "Cloud Security Discipline & Transparent Reliability Framing",
    description:
      "Preventing common cloud misconfigurations while maintaining realistic operational expectations.",
    disclaimer:
      "Cloud availability depends on underlying cloud provider infrastructure, chosen multi-zone redundancy, application architecture, and ongoing operational management. GENZ DIGITAL operates vendor-neutrally and does not claim unauthorized cloud-provider partner badges, certifications, or absolute uptime guarantees.",
    items: [
      {
        category: "Security",
        title: "Private Subnets & Zero Public Databases",
        detail:
          "Keep relational databases, caches, and internal worker queues inside private subnets accessible only through controlled application paths.",
      },
      {
        category: "Security",
        title: "Least-Privilege IAM & MFA Governance",
        detail:
          "Eliminate shared root usage by issuing scoped roles, enforcing administrator MFA, and auditing infrastructure changes.",
      },
      {
        category: "Reliability",
        title: "Tested Backups & Recovery Objectives",
        detail:
          "Automate encrypted database and storage snapshots and verify restoration in staging so recovery plans work when needed.",
      },
      {
        category: "Reliability",
        title: "Repeatable Deployments & Rollback Paths",
        detail:
          "Containerized builds and automated CI/CD checks reduce human deployment error and allow rapid rollback if a release misbehaves.",
      },
      {
        category: "Governance",
        title: "Client-Owned Cloud Accounts & Billing Alerts",
        detail:
          "Infrastructure is provisioned inside accounts owned by your organization, paired with clear resource tagging and budget alerts.",
      },
      {
        category: "Governance",
        title: "Unified Hybrid Telemetry",
        detail:
          "Monitor both cloud workloads and on-premise links from a consistent observability layer to diagnose cross-boundary issues quickly.",
      },
    ],
  },
  faqs: {
    eyebrow: "Cloud Infrastructure FAQ",
    title: "Common Questions on Cloud & Hybrid Architecture",
    description:
      "Objective answers on hybrid vs. full cloud, cost control, ownership, and migration safety.",
    items: [
      {
        question:
          "Should our business move everything to the cloud or adopt a hybrid model?",
        answer:
          "It depends on your workloads. Public portals, SaaS apps, and off-site backups fit cloud hosting well, whereas high-bandwidth IP CCTV, local factory telemetry, or strict local-residency databases often work best on-premise — making a hybrid model practical for many Bangladesh enterprises.",
      },
      {
        question: "Who owns our cloud accounts and infrastructure?",
        answer:
          "Your organization retains full ownership of your cloud accounts, domain records, databases, and deployment configurations. We engineer inside your accounts with least-privilege access and hand over full documentation.",
      },
      {
        question: "How do you prevent runaway monthly cloud bills?",
        answer:
          "We right-size compute instances during architecture planning, avoid over-provisioned managed services where simple containerized setups suffice, apply clear resource tagging, and configure proactive billing alerts.",
      },
      {
        question:
          "Can you migrate our existing on-premise web application or database to the cloud safely?",
        answer:
          "Yes. We map dependencies upfront, validate the application in an isolated staging cloud environment, rehearse data migration, and execute a controlled cutover with a clear rollback plan.",
      },
      {
        question: "Are you tied to one specific cloud vendor?",
        answer:
          "No. We design portable Linux, Docker, and PostgreSQL architectures aligned with the cloud platform that best fits your geographic latency, compliance, and pricing requirements without claiming unauthorized vendor partnerships.",
      },
    ],
  },
  related: {
    eyebrow: "Related Infrastructure & Software Services",
    title: "Connect Cloud Infrastructure With Applications & Security",
    description:
      "Pair cloud and hybrid foundations with custom software, data centers, or security assessments.",
    refs: [
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "it-infrastructure-solutions",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "data-center-design-implementation",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "network-infrastructure",
      },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "custom-software-development",
      },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "web-development",
      },
      {
        divisionSlug: "cybersecurity-it-consultancy",
        serviceSlug: "infrastructure-security",
      },
    ],
  },
  cta: {
    eyebrow: "Cloud & Hybrid Architecture Review",
    title: "Planning a Cloud Deployment, Migration, or Hybrid Setup?",
    description:
      "Discuss your workloads, latency needs, and budget boundaries with GENZ DIGITAL's infrastructure architects.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore Data Center Solutions",
    secondaryHref: "/services/data-center-solutions",
  },
};
