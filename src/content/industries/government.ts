import type { IndustryDetailContent } from "@/types";

export const governmentIndustry: IndustryDetailContent = {
  slug: "government",
  canonicalPath: "/industries/government",
  name: "Government & Public Infrastructure",
  shortName: "Government",
  icon: "building",
  cardSummary:
    "Accessible public digital portals, sovereign on-premise data and network infrastructure, centralized facility and utility monitoring, and integrated physical security systems.",
  solutionHighlights: [
    "Accessible Public & Institutional Digital Solutions",
    "Sovereign Local Data & Network Infrastructure",
    "Centralized Utility & Facility Monitoring",
    "Integrated Perimeter & Command Security",
  ],
  seo: {
    title: "Government Digital Portals, Public Infrastructure & Security Integration",
    description:
      "GENZ DIGITAL delivers accessible public digital solutions, resilient local IT and data center infrastructure, centralized utility monitoring systems, and integrated physical security for government agencies and public institutions.",
    keywords: [
      "government digital solutions Bangladesh",
      "public infrastructure IT and data centers",
      "government security command center integration",
      "public sector monitoring systems",
      "institutional web portals Bangladesh",
    ],
  },
  hero: {
    eyebrow: "Industries • Government & Public Infrastructure",
    h1: "Accessible Digital Portals, Sovereign Local Infrastructure & Governed Public Facility Systems.",
    subtitle:
      "Public institutions, municipalities, utilities, and statutory bodies require transparent, accessible digital services backed by durable on-premise infrastructure, clean documentation, and lawful, accountable facility monitoring.",
    visual: {
      src: "/images/industries/industry-government.webp",
      alt: "Modern institutional operations and monitoring control room with structured architectural consoles",
      captionTitle: "Accountable Public-Sector Engineering",
      captionSubtitle: "Digital Portals • Sovereign Local Hosting • Telemetry • Integrated Security",
    },
  },
  overview: {
    eyebrow: "Public-Sector Engineering Discipline",
    title:
      "Public infrastructure projects must outlast vendor contracts — requiring open standards, thorough documentation, and clear institutional ownership.",
    paragraphs: [
      "Public-sector agencies and critical utilities face unique accountability requirements: citizen-facing portals must load reliably on low-bandwidth mobile connections, institutional data often requires sovereign local hosting, and physical facilities demand coordinated security and utility monitoring without proprietary vendor lock-in.",
      "GENZ DIGITAL approaches public-sector technology with strict open-standards engineering — delivering accessible Next.js digital portals, vendor-neutral local server and fiber infrastructure, environmental/utility monitoring, and integrated command-room security backed by transparent documentation and full institutional ownership.",
    ],
  },
  challenges: {
    eyebrow: "Public-Sector Challenges",
    title: "Structural Hurdles Across Public Agencies & Infrastructure",
    description:
      "Key engineering gaps impacting digital service delivery and public facility governance.",
    items: [
      {
        number: "01",
        title: "Slow, Inaccessible Citizen & Institutional Web Portals",
        detail:
          "Heavy legacy web portals frustrate citizens on mobile networks and lack clean accessibility, searchability, or maintainable content structures.",
      },
      {
        number: "02",
        title: "Vendor Lock-In & Undocumented Legacy Infrastructure",
        detail:
          "Proprietary closed systems and missing network/rack documentation make routine upgrades and multi-year maintenance costly for public IT teams.",
      },
      {
        number: "03",
        title: "Fragmented Facility, Utility & Perimeter Monitoring",
        detail:
          "Power panels, pump stations, server rooms, and facility gates run in isolated silos with slow incident escalation.",
      },
      {
        number: "04",
        title: "Strict Data-Residency, Auditability & Lawful-Use Expectations",
        detail:
          "Public systems require local hosting options, role-based access trails, and proportionate, transparent operational governance.",
      },
    ],
  },
  solutions: {
    eyebrow: "Government Solution Mapping",
    title: "Four Engineering Pillars for Public Institutions",
    description:
      "Built on open standards, clean documentation, and full client ownership.",
    items: [
      {
        code: "GOV 01",
        title: "Digital Solutions",
        summary:
          "Fast, WCAG-conscious institutional websites, citizen information portals, internal case/document workflow systems, and structured API ecosystems.",
        capabilities: [
          "Mobile-first, low-bandwidth optimized Next.js portals",
          "Role-governed departmental workflow & approval systems",
          "Clean PostgreSQL schemas & documented handover",
        ],
      },
      {
        code: "GOV 02",
        title: "Sovereign Infrastructure",
        summary:
          "On-premise server rooms, data center builds, campus optical fiber networks, dual-ISP routing, and hardened backup architectures owned fully by the institution.",
        capabilities: [
          "Vendor-neutral server, storage & fiber specifications",
          "Strict departmental VLAN & firewall segmentation",
          "Complete as-built schematics & asset registries",
        ],
      },
      {
        code: "GOV 03",
        title: "Monitoring Systems",
        summary:
          "Centralized IoT and infrastructure telemetry covering power continuity, server-room climate, water/pump utilities, and network uptime across public sites.",
        capabilities: [
          "Open-protocol Modbus / MQTT / SNMP telemetry",
          "Unified institutional operations & health dashboards",
          "Automated threshold escalation & historical logs",
        ],
      },
      {
        code: "GOV 04",
        title: "Security Integration",
        summary:
          "Lawful, proportionate physical security integrating perimeter ONVIF IP CCTV, access control for restricted offices/data rooms, and ergonomic control rooms.",
        capabilities: [
          "Dedicated security VLAN & encrypted recording storage",
          "Controlled access for server rooms & archive facilities",
          "Role-based audit logs & strict retention governance",
        ],
      },
    ],
  },
  serviceConnections: {
    eyebrow: "Connected GENZ DIGITAL Services",
    title: "Engineering Practices Supporting Public-Sector Initiatives",
    description:
      "Explore our web, software, infrastructure, monitoring, and security integration capabilities.",
    refs: [
      { divisionSlug: "software-engineering", serviceSlug: "web-development" },
      {
        divisionSlug: "data-center-infrastructure",
        serviceSlug: "data-center-design-implementation",
      },
      { divisionSlug: "iot-smart-automation", serviceSlug: "iot-solutions" },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "customized-cctv-solutions",
      },
      {
        divisionSlug: "it-infrastructure-networking",
        serviceSlug: "network-infrastructure",
      },
      {
        divisionSlug: "data-center-infrastructure",
        serviceSlug: "data-center-design-implementation",
      },
    ],
  },
  scenarios: {
    eyebrow: "Application Scenarios",
    title: "Public-Sector & Utility Engineering Scenarios",
    description:
      "How open-standards engineering supports reliable public operations.",
    items: [
      {
        tag: "Citizen Access",
        title: "Fast Public Information Portal & Internal Document Workflow",
        context:
          "An agency modernizes its public website for instant mobile reading on congested networks while rolling out a role-governed internal portal for departmental file tracking and notices.",
        integratedStack:
          "Next.js SSG Public Portal + Custom Workflow App + On-Premise Linux Host",
        operationalValue:
          "Accessible citizen experience and traceable internal administration",
      },
      {
        tag: "Utility Telemetry",
        title: "Multi-Site Water, Power & Pump Station Monitoring",
        context:
          "Distributed utility stations stream reservoir levels, pump run-states, and electrical panel loads via industrial gateways into a central institutional operations console.",
        integratedStack:
          "Industrial IoT Gateways + Encrypted VPN + PostgreSQL + Live Dashboard",
        operationalValue:
          "Rapid fault dispatch before public service interruptions escalate",
      },
      {
        tag: "Facility Security",
        title: "Integrated Institutional Headquarters Security & Data Core",
        context:
          "A public headquarters unifies its cooled local server room, biometric archive-room entry, and perimeter IP surveillance onto cleanly segmented networks with full as-built documentation.",
        integratedStack:
          "Data Center Build + Access Control + Customized CCTV + Network Security",
        operationalValue:
          "Long-term maintainability without proprietary vendor lock-in",
      },
    ],
  },
  process: {
    eyebrow: "Public-Sector Delivery Process",
    title: "Five Transparent, Specification-Driven Stages",
    description:
      "Aligned with formal technical evaluations, acceptance milestones, and knowledge transfer.",
    steps: [
      {
        step: "01",
        title: "Requirements & Standards Alignment",
        detail:
          "Document institutional objectives, open-standard technical specifications, residency rules, and governance boundaries.",
      },
      {
        step: "02",
        title: "Vendor-Neutral Blueprint",
        detail:
          "Produce formal architecture diagrams, security boundaries, accessibility criteria, and test plans.",
      },
      {
        step: "03",
        title: "Staged Build & Acceptance QA",
        detail:
          "Validate software portals, infrastructure staging, and telemetry against documented acceptance checklists.",
      },
      {
        step: "04",
        title: "Controlled Deployment",
        detail:
          "Execute site installation, migration, and security hardening with minimal disruption to public services.",
      },
      {
        step: "05",
        title: "Knowledge Transfer & Handover",
        detail:
          "Deliver complete technical manuals, source/config ownership, and internal staff training.",
      },
    ],
    sectorNote:
      "All public-sector monitoring and security architectures prioritize lawful purpose, transparency, data minimization, and strict institutional control over hosted records.",
  },
  faqs: {
    eyebrow: "Government Solutions FAQ",
    title: "Key Questions From Public-Sector Technical Committees",
    description:
      "Clear answers on open standards, local data hosting, documentation, and technical scoping.",
    items: [
      {
        question: "Does the institution retain full ownership of source code and infrastructure configs?",
        answer:
          "Yes. We build on open standards (TypeScript, Next.js, Python, PostgreSQL, Linux, ONVIF, Modbus/MQTT) and hand over complete repositories, diagrams, and configuration backups.",
      },
      {
        question: "Can GENZ DIGITAL assist with technical specifications before formal procurement?",
        answer:
          "Yes. During Discovery and Planning we provide vendor-neutral infrastructure sizing, network topology diagrams, and architecture blueprints before full procurement.",
      },
      {
        question: "Can all public portals and monitoring platforms be hosted locally in Bangladesh?",
        answer:
          "Yes. Every web application, workflow system, telemetry platform, and security console can be packaged for on-premise government data centers or approved local hosting environments.",
      },
      {
        question: "How do you ensure public portals remain usable on slow mobile connections?",
        answer:
          "We rely on Next.js static generation, minimal JavaScript payloads, modern AVIF/WebP image optimization, and semantic accessible HTML for fast rendering on entry-level smartphones.",
      },
    ],
  },
  cta: {
    eyebrow: "Public-Sector Technical Consultation",
    title: "Planning a Digital Portal, Local Infrastructure, or Monitoring Initiative?",
    description:
      "Connect with GENZ DIGITAL's engineering leads to discuss open-standards architecture and technical scoping.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore IT Infrastructure",
    secondaryHref: "/services/it-infrastructure",
  },
};
