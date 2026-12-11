import type { IndustryDetailContent } from "@/types";

export const bankingFinanceIndustry: IndustryDetailContent = {
  slug: "banking-finance",
  canonicalPath: "/industries/banking-finance",
  name: "Banking & Financial Services",
  shortName: "Banking & Finance",
  icon: "landmark",
  cardSummary:
    "Auditable enterprise workflow software, segmented branch and HQ network infrastructure, data center continuity, multi-factor physical access control, and intelligent surveillance.",
  solutionHighlights: [
    "Auditable Enterprise Workflow Software",
    "Segmented Branch & HQ Network Infrastructure",
    "Multi-Factor Physical Access Control",
    "High-Availability Data Center & Backup",
    "VLAN-Isolated Intelligent Surveillance",
  ],
  seo: {
    title: "Banking & Financial Services IT Infrastructure, Networks & Access Control",
    description:
      "GENZ DIGITAL supports banks, NBFIs, and financial firms with auditable enterprise software, segmented network infrastructure, resilient data centers, multi-factor access control, and VLAN-isolated surveillance architectures.",
    keywords: [
      "banking IT infrastructure Bangladesh",
      "financial services data center engineering",
      "bank branch network segmentation",
      "vault and server room access control",
      "enterprise workflow software financial services",
    ],
  },
  hero: {
    eyebrow: "Industries • Banking & Financial Services",
    h1: "Hardened Networks, Multi-Factor Physical Access & Auditable Systems for Financial Institutions.",
    subtitle:
      "Banks, NBFIs, insurers, and financial services firms operate under strict governance and zero tolerance for undocumented exposure. We engineer segmented infrastructure, disciplined physical-logical access controls, and auditable operational software.",
    visual: {
      src: "/images/industries/industry-banking.webp",
      alt: "Structured banking network switching and segmented enterprise fiber infrastructure",
      captionTitle: "Segmented Networks & Physical-Logical Alignment",
      captionSubtitle: "Branch Networking • Data Centers • MFA Access • Surveillance",
    },
  },
  overview: {
    eyebrow: "Financial Sector Rigor",
    title:
      "In financial services, physical access, network boundaries, and software audit trails must reinforce one another seamlessly.",
    paragraphs: [
      "Financial institutions manage sensitive customer records, high-security record and server rooms, distributed branch networks, and strict internal review workflows. Even small architectural gaps — such as shared admin credentials, unsegmented branch CCTV switches, or unlogged physical room entry — create avoidable governance risk.",
      "GENZ DIGITAL engineers complementary digital and physical layers: role-governed internal software, micro-segmented branch and headquarters networks, multi-factor biometric/RFID access control, defense-in-depth infrastructure hardening, and hardened multi-branch surveillance — communicating transparently without claiming third-party regulatory certifications.",
    ],
  },
  challenges: {
    eyebrow: "Financial Sector Challenges",
    title: "Governance, Segmentation & Continuity Pressures",
    description:
      "High-priority technical challenges across banks, NBFIs, brokerage houses, and insurers.",
    items: [
      {
        number: "01",
        title: "Complex Multi-Branch Network & Perimeter Governance",
        detail:
          "Ensuring branch workstations, ATM/service zones, CCTV recorders, and corporate servers remain strictly segmented with reliable encrypted WAN failover.",
      },
      {
        number: "02",
        title: "Controlling & Auditing Access to Server Rooms & Back-Office Zones",
        detail:
          "Enforcing dual-factor physical entry and immutable access/video correlation across IT rooms, archive vaults, and restricted operational floors.",
      },
      {
        number: "03",
        title: "Manual Internal Onboarding, Document Review & Approval Queues",
        detail:
          "Slow, paper-heavy internal compliance checks and multi-tier departmental approvals create operational friction without centralized audit trails.",
      },
      {
        number: "04",
        title: "Maintaining Centralized Visibility Across Distributed Security & IT Assets",
        detail:
          "Detecting offline branch NVRs, firewall anomalies, or failed backup jobs early across dozens of physical locations.",
      },
    ],
  },
  solutions: {
    eyebrow: "Banking & Finance Solution Mapping",
    title: "Five Security-First Pillars for Financial Organizations",
    description:
      "Designed for least-privilege governance, clear auditability, and practical risk reduction.",
    items: [
      {
        code: "FIN 01",
        title: "Enterprise Software",
        summary:
          "Auditable internal portals, document-verification workflow queues, client onboarding tools, and role-governed operational dashboards.",
        capabilities: [
          "Strict Role-Based Access Control (RBAC) & maker-checker flows",
          "Timestamped PostgreSQL state-transition audit logs",
          "On-premise or private-cloud containerized deployment",
        ],
      },
      {
        code: "FIN 02",
        title: "Network Infrastructure",
        summary:
          "Micro-segmented headquarters and branch networks with dual-ISP failover, encrypted site-to-site VPNs, and isolated management subnets.",
        capabilities: [
          "Strict VLAN separation across users, servers & security gear",
          "Redundant fiber cores & dual-WAN failover routing",
          "Versioned firewall/switch config backups & SNMP alerts",
        ],
      },
      {
        code: "FIN 03",
        title: "Access Control",
        summary:
          "Multi-factor RFID + biometric door control protecting server rooms, back-office floors, and archive vaults with emergency fail-safe compliance.",
        capabilities: [
          "Dual-factor (Card + Biometric/PIN) high-security zones",
          "Door-forced & door-held-open immediate alerting",
          "Instant credential revocation & audit trail exports",
        ],
      },
      {
        code: "FIN 04",
        title: "Data Center & Continuity Architecture",
        summary:
          "Redundant server room compute and storage architecture, dual-path power and cooling coordination, isolated backups, and centralized infrastructure monitoring.",
        capabilities: [
          "Redundant server & SAN/NAS storage architecture",
          "Isolated backup vaults & verified restore drills",
          "Centralized SNMP & rack environmental alerting",
        ],
      },
      {
        code: "FIN 05",
        title: "Intelligent Surveillance",
        summary:
          "Hardened VLAN-isolated IP CCTV with RAID-protected high-retention NVRs, restricted-area intrusion rules, and branch-to-HQ health monitoring.",
        capabilities: [
          "Local high-retention recording + encrypted HQ visibility",
          "Door-event video bookmarking for restricted rooms",
          "Strict RBAC viewing & audited footage export controls",
        ],
      },
    ],
  },
  serviceConnections: {
    eyebrow: "Connected GENZ DIGITAL Services",
    title: "Specialized Services Supporting Financial Institutions",
    description:
      "Explore our data center, networking, access control, surveillance, and enterprise software practices.",
    refs: [
      {
        divisionSlug: "data-center-infrastructure",
        serviceSlug: "data-center-design-implementation",
      },
      {
        divisionSlug: "it-infrastructure-networking",
        serviceSlug: "network-infrastructure",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "biometric-access-control",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "customized-cctv-solutions",
      },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "custom-software-development",
      },
      {
        divisionSlug: "data-center-infrastructure",
        serviceSlug: "data-center-design-implementation",
      },
    ],
  },
  scenarios: {
    eyebrow: "Application Scenarios",
    title: "Financial Governance & Resilience Scenarios",
    description:
      "How physical and logical controls reinforce one another across branches and headquarters.",
    items: [
      {
        tag: "Physical + Logical",
        title: "Hardened Server Room With Dual-Factor Access & Video Sync",
        context:
          "Core headquarters server rooms require encrypted smart-card plus biometric verification, logging every entry alongside overhead aisle camera bookmarks while server management ports remain isolated on an admin VLAN.",
        integratedStack:
          "Biometric Access Control + IP CCTV + Data Center Hardening + Centralized Logging",
        operationalValue:
          "Verifiable physical and logical accountability over core infrastructure",
      },
      {
        tag: "Branch Standardization",
        title: "Segmented Multi-Branch Network & Surveillance Health Core",
        context:
          "Distributed financial branches run standardized firewalls with isolated user, server, and CCTV VLANs, reporting WAN status and NVR disk health continuously to central operations.",
        integratedStack:
          "Network Security + Dual-ISP WAN + Multi-Site Surveillance Federation",
        operationalValue:
          "Consistent security posture across branches with early fault detection",
      },
      {
        tag: "Maker-Checker Workflow",
        title: "Auditable Internal Document & Approval Portal",
        context:
          "An NBFI or brokerage replaces email-based internal approvals with a role-governed web workflow enforcing maker-checker separation and immutable PostgreSQL audit records.",
        integratedStack:
          "Custom Enterprise Software + RBAC + Optional AI Document Pre-Screening",
        operationalValue:
          "Cleaner internal governance and rapid audit retrieval",
      },
    ],
  },
  process: {
    eyebrow: "Financial Sector Implementation Process",
    title: "Five Governance-Aligned Delivery Phases",
    description:
      "Structured change control, strict confidentiality, and verified acceptance sign-offs.",
    steps: [
      {
        step: "01",
        title: "Confidential Scope & Risk Review",
        detail:
          "Establish NDA boundaries, audit current topologies or workflows, and document control objectives.",
      },
      {
        step: "02",
        title: "Defense-in-Depth Blueprint",
        detail:
          "Deliver detailed VLAN, access-policy, hardening, and audit-logging architecture specifications.",
      },
      {
        step: "03",
        title: "Isolated Staging & Control Checks",
        detail:
          "Validate configurations, RBAC rules, failover paths, and backup restores in isolated staging.",
      },
      {
        step: "04",
        title: "Change-Controlled Cutover",
        detail:
          "Execute scheduled off-hours rollouts with explicit rollback plans and internal IT participation.",
      },
      {
        step: "05",
        title: "Evidence Pack & Handover",
        detail:
          "Provide as-built baselines, port maps, and operational runbooks supporting internal audit readiness.",
      },
    ],
    sectorNote:
      "GENZ DIGITAL delivers technical architecture, hardening, and integration engineering to support governance readiness. Formal regulatory or compliance certifications are issued solely by accredited independent auditors.",
  },
  faqs: {
    eyebrow: "Banking & Finance FAQ",
    title: "Key Questions From Financial IT & Security Teams",
    description:
      "Clear, responsible answers on governance, on-premise hosting, and security boundaries.",
    items: [
      {
        question: "Can all custom software and security consoles remain strictly on-premise?",
        answer:
          "Yes. We package software, monitoring dashboards, and access management systems for hardened on-premise Linux server rooms with zero required external cloud dependencies.",
      },
      {
        question: "Does GENZ DIGITAL claim regulatory compliance certifications or guarantee zero breaches?",
        answer:
          "No. We use strictly responsible security language: we engineer defense-in-depth controls, segmentation, hardening, and audit documentation to reduce exposure and strengthen readiness for independent auditors.",
      },
      {
        question: "How do you prevent branch CCTV or biometric devices from creating network risk?",
        answer:
          "All cameras, NVRs, and access controllers are placed on dedicated security VLANs with no public internet exposure, unique hardened credentials, and firewall rules permitting only necessary management paths.",
      },
      {
        question: "Can GENZ DIGITAL support internal architecture reviews before deploying new portals?",
        answer:
          "Yes. Our Software Engineering and IT Infrastructure teams conduct joint architecture, role-based access, and network segmentation reviews before production rollout.",
      },
    ],
  },
  cta: {
    eyebrow: "Financial Systems Engineering",
    title: "Strengthening Your Financial Institution's Infrastructure & Access Architecture?",
    description:
      "Arrange a confidential discussion with GENZ DIGITAL's software, infrastructure, and physical security architects.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore Network Infrastructure",
    secondaryHref: "/services/network-infrastructure",
  },
};
