import type { IndustryDetailContent } from "@/types";

export const healthcareIndustry: IndustryDetailContent = {
  slug: "healthcare",
  canonicalPath: "/industries/healthcare",
  name: "Healthcare & Medical Institutions",
  shortName: "Healthcare",
  icon: "heart-pulse",
  cardSummary:
    "Custom hospital administration software, resilient clinical-grade IT infrastructure, controlled pharmacy/lab access, environmental and cold-chain monitoring, and secure data systems.",
  solutionHighlights: [
    "Hospital Management & Administrative Software",
    "Resilient Campus & Server Infrastructure",
    "Restricted Zone Access Management",
    "Cold-Chain & Facility Intelligent Monitoring",
    "Hardened Clinical Data & Backup Systems",
  ],
  seo: {
    title: "Healthcare IT Infrastructure, Hospital Software & Access Control in Bangladesh",
    description:
      "GENZ DIGITAL engineers custom hospital management and administrative software, resilient IT infrastructure, touchless restricted-area access control, cold-chain monitoring, and hardened data systems for healthcare facilities.",
    keywords: [
      "healthcare IT infrastructure Bangladesh",
      "hospital management software development",
      "pharmacy and lab access control",
      "medical cold-chain temperature monitoring",
      "hospital network and data backup systems",
    ],
  },
  hero: {
    eyebrow: "Industries • Healthcare & Diagnostics",
    h1: "Dependable Hospital Software, Resilient Infrastructure & Controlled Facility Systems.",
    subtitle:
      "Hospitals, diagnostic centers, and clinics operate continuously with zero margin for fragile networks, unmonitored cold storage, or uncontrolled access to pharmacies and record rooms. We engineer calm, reliable healthcare foundations.",
    visual: {
      src: "/images/services/security-biometric.jpg",
      alt: "Touchless access control terminal beside a clean architectural glass doorway suitable for controlled clinical zones",
      captionTitle: "Continuity, Hygiene & Patient Privacy Discipline",
      captionSubtitle: "Admin Software • Resilient IT • Touchless Access • Cold-Chain IoT",
    },
  },
  overview: {
    eyebrow: "Healthcare Operational Priorities",
    title:
      "Healthcare facilities need technology that stays invisible, dependable, and strictly protective of patient privacy.",
    paragraphs: [
      "From patient reception queues and diagnostic lab coordination to vaccine refrigeration, pharmacy inventory rooms, and continuous 24-hour nursing-station connectivity, hospitals rely on an intricate blend of software, local servers, networks, physical access controls, and environmental monitoring.",
      "GENZ DIGITAL supports healthcare institutions with custom administrative and management portals, segmented hospital networks, UPS-backed local server rooms, touchless restricted-zone entry, continuous cold-chain telemetry, and disciplined backup architectures — always respecting patient privacy and non-invasive monitoring boundaries.",
    ],
  },
  challenges: {
    eyebrow: "Healthcare Challenges",
    title: "Technical Risks Impacting Patient Flow, Storage & Data Continuity",
    description:
      "Operational weak points we help hospitals and diagnostic networks resolve.",
    items: [
      {
        number: "01",
        title: "Disconnected Reception, Lab, Billing & Administrative Workflows",
        detail:
          "Fragmented administrative tools slow patient registration, report delivery, and departmental inventory tracking across clinics and branches.",
      },
      {
        number: "02",
        title: "Unsegmented Hospital Networks Mixing Visitor Wi-Fi & Clinical Systems",
        detail:
          "Shared flat networks expose administrative databases and diagnostic workstations to unmanaged guest smartphones and roaming congestion.",
      },
      {
        number: "03",
        title: "Manual Temperature Logs for Vaccines, Blood & Reagent Storage",
        detail:
          "Paper refrigerator check-sheets miss overnight power or compressor drift, putting sensitive medical inventory at risk.",
      },
      {
        number: "04",
        title: "Uncontrolled Entry Into Pharmacies, Record Rooms & Sterile Corridors",
        detail:
          "Mechanical keys cannot maintain auditable entry logs or rapid touchless access for authorized clinical staff.",
      },
    ],
  },
  solutions: {
    eyebrow: "Healthcare Solution Mapping",
    title: "Five Technology Pillars for Hospitals & Diagnostic Centers",
    description:
      "Engineered around continuous operation, hygiene-friendly interfaces, and disciplined data protection.",
    items: [
      {
        code: "HLT 01",
        title: "Hospital Management Software",
        summary:
          "Custom web portals and operational management systems supporting appointment intake, departmental coordination, pharmacy inventory, and administrative reporting.",
        capabilities: [
          "Role-scoped staff & departmental portals (RBAC)",
          "Patient appointment & diagnostic queue workflows",
          "Clean PostgreSQL data models with audit trails",
        ],
      },
      {
        code: "HLT 02",
        title: "Healthcare IT Infrastructure",
        summary:
          "Segmented wired/wireless campus networks, UPS-backed local server rooms, dual-ISP links, and reliable roaming across wards and reception zones.",
        capabilities: [
          "Strict VLAN isolation for clinical, admin & guest Wi-Fi",
          "Local server & RAID storage for uninterrupted access",
          "Proactive hardware & link health monitoring",
        ],
      },
      {
        code: "HLT 03",
        title: "Access Management",
        summary:
          "Touchless facial verification or encrypted RFID access controlling pharmacies, diagnostic labs, record rooms, and staff-only zones with life-safety egress.",
        capabilities: [
          "Touchless hygienic entry options for labs & corridors",
          "Mandatory fire-alarm fail-safe door release",
          "Auditable entry logs for controlled storage rooms",
        ],
      },
      {
        code: "HLT 04",
        title: "Intelligent Monitoring",
        summary:
          "24/7 IoT temperature/humidity monitoring for vaccine fridges and reagent stores alongside privacy-conscious public-corridor CCTV and waiting-area queue visibility.",
        capabilities: [
          "Automated cold-chain drift & power-loss alerting",
          "Common-area & entrance CCTV strictly outside clinical rooms",
          "Anonymous reception queue-length visibility",
        ],
      },
      {
        code: "HLT 05",
        title: "Data & Backup Systems",
        summary:
          "Hardened relational databases, encrypted automated local and off-site backups, and structured access controls safeguarding operational records.",
        capabilities: [
          "Private-subnet database isolation & TLS encryption",
          "Segregated backup vaults & periodic restore testing",
          "Role-based access hygiene & administrative logging",
        ],
      },
    ],
  },
  serviceConnections: {
    eyebrow: "Connected GENZ DIGITAL Services",
    title: "Engineering Services Serving Healthcare Facilities",
    description:
      "Explore the specialized practices powering hospital and diagnostic environments.",
    refs: [
      {
        divisionSlug: "software-engineering",
        serviceSlug: "custom-software-development",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "it-infrastructure-solutions",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "biometric-access-control",
      },
      { divisionSlug: "iot-smart-automation", serviceSlug: "iot-solutions" },
      {
        divisionSlug: "cybersecurity-it-consultancy",
        serviceSlug: "cybersecurity-solutions",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "data-center-design-implementation",
      },
    ],
  },
  scenarios: {
    eyebrow: "Application Scenarios",
    title: "Healthcare Technology Convergence Scenarios",
    description:
      "Practical multi-system deployments tailored to hospitals and diagnostic centers.",
    items: [
      {
        tag: "Cold-Chain Safety",
        title: "Automated Pharmacy & Lab Refrigerator Telemetry",
        context:
          "Calibrated temperature probes across vaccine, reagent, and blood storage units stream continuously via a local edge gateway, alerting duty engineers immediately upon thermal drift or power loss.",
        integratedStack:
          "IoT Environmental Sensors + Local Edge Gateway + Alert Dashboard",
        operationalValue:
          "Protects sensitive medical stock with continuous audit logs",
      },
      {
        tag: "Zone Security",
        title: "Touchless Pharmacy, Lab & Record-Room Access Control",
        context:
          "Authorized pharmacists and technicians enter controlled storage zones via touchless facial or smart-card credentials while maintaining full emergency egress and entry audit trails.",
        integratedStack:
          "Biometric/RFID Access Control + Fire Fail-Safe + Segmented Security VLAN",
        operationalValue:
          "Hygienic controlled access with verifiable audit accountability",
      },
      {
        tag: "Campus Continuity",
        title: "Segmented Hospital Network & On-Premise Data Core",
        context:
          "A multi-floor diagnostic hospital isolates patient/guest Wi-Fi completely from clinical portals and local servers while replicating encrypted daily backups off site.",
        integratedStack:
          "Network Infrastructure + Server Room + Cybersecurity Hardening",
        operationalValue:
          "Reliable 24-hour clinical connectivity and protected operational data",
      },
    ],
  },
  process: {
    eyebrow: "Healthcare Implementation Process",
    title: "Five Low-Disruption Delivery Phases for Active Facilities",
    description:
      "Careful coordination around live clinical operations and strict hygiene/privacy zones.",
    steps: [
      {
        step: "01",
        title: "Clinical Ops & Privacy Audit",
        detail:
          "Map non-clinical vs. clinical zones, critical uptime dependencies, storage units, and privacy boundaries.",
      },
      {
        step: "02",
        title: "Resilient Architecture Design",
        detail:
          "Design segmented VLANs, local redundancy, backup isolation, and touchless access or portal specs.",
      },
      {
        step: "03",
        title: "Off-Site Staging & QA",
        detail:
          "Pre-configure servers, switches, sensors, and software modules off-site to minimize corridor work.",
      },
      {
        step: "04",
        title: "Zone-by-Zone Cutover",
        detail:
          "Deploy cleanly in coordinated off-peak windows without disrupting emergency or inpatient areas.",
      },
      {
        step: "05",
        title: "Training & Agreed Support",
        detail:
          "Train hospital IT and facility staff with clear recovery runbooks and optional agreed support.",
      },
    ],
    sectorNote:
      "GENZ DIGITAL focuses on administrative software, IT infrastructure, facility access, and environmental monitoring — we do not manufacture medical diagnostic devices or claim third-party healthcare compliance certifications.",
  },
  faqs: {
    eyebrow: "Healthcare Solutions FAQ",
    title: "Questions From Hospital Administrators & IT Managers",
    description:
      "Clear answers on privacy, 24-hour cutovers, cold-chain monitoring, and local hosting.",
    items: [
      {
        question: "How do you respect patient privacy in hospital surveillance and monitoring?",
        answer:
          "Surveillance is scoped strictly to entrances, parking, public corridors, and controlled storage areas — never examination rooms or private patient zones — with strict role-based viewing and audit logs.",
      },
      {
        question: "Can hospital software and databases remain hosted on-premise inside our facility?",
        answer:
          "Yes. Many healthcare facilities prefer on-premise local servers for instant LAN latency and direct data control, paired with encrypted off-site backups for disaster resilience.",
      },
      {
        question: "How does cold-chain monitoring alert staff if power fails overnight?",
        answer:
          "Sensors and local gateways operate on UPS battery backup and trigger immediate threshold or power-loss alerts to designated duty personnel before storage temperatures drift out of range.",
      },
      {
        question: "Can you upgrade a hospital's Wi-Fi and switching without interrupting live wards?",
        answer:
          "Yes. We pre-stage replacement switches and access points, plan floor-by-floor cutovers during low-traffic hours, and validate VLAN isolation before shifting live traffic.",
      },
    ],
  },
  cta: {
    eyebrow: "Healthcare Technology Consultation",
    title: "Strengthening Your Hospital or Diagnostic Center's IT & Facility Systems?",
    description:
      "Discuss your software, infrastructure, cold-chain monitoring, or controlled-access needs with GENZ DIGITAL.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore All Industries",
    secondaryHref: "/industries",
  },
};
