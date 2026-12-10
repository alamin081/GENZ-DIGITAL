import type { IndustryDetailContent } from "@/types";

export const corporateBusinessIndustry: IndustryDetailContent = {
  slug: "corporate-business",
  canonicalPath: "/industries/corporate-business",
  name: "Corporate & Commercial Business",
  shortName: "Corporate",
  icon: "building-2",
  cardSummary:
    "Integrated enterprise software, resilient headquarters IT, server rooms, smart office access control, and workflow automation for corporate groups and commercial offices.",
  solutionHighlights: [
    "Enterprise Software & Portals",
    "Enterprise IT Infrastructure",
    "Corporate Server Rooms & Data Centers",
    "Office CCTV & Access Control",
    "AI Workflow & Document Automation",
  ],
  seo: {
    title: "Corporate & Enterprise Technology Solutions in Bangladesh",
    description:
      "GENZ DIGITAL delivers enterprise software, corporate IT infrastructure, data center builds, office CCTV and access control, and AI workflow automation for headquarters and commercial businesses.",
    keywords: [
      "corporate IT solutions Bangladesh",
      "enterprise software for corporate groups",
      "office data center and IT infrastructure",
      "corporate access control and CCTV",
      "AI workflow automation for enterprises",
    ],
  },
  hero: {
    eyebrow: "Industries • Corporate & Commercial",
    h1: "Unified Software, Headquarters IT & Smart Office Security for Corporate Enterprises.",
    subtitle:
      "Growing corporate groups and multi-branch commercial offices struggle when software, server rooms, networks, and physical security are built by disconnected vendors. We engineer them as one governed corporate stack.",
    visual: {
      src: "/images/services/infra-enterprise.jpg",
      alt: "Modern corporate enterprise server and IT infrastructure environment",
      captionTitle: "Headquarters-to-Branch Engineering",
      captionSubtitle: "Enterprise Software • IT & Data Centers • Access • AI Workflows",
    },
  },
  overview: {
    eyebrow: "Corporate Technology Reality",
    title:
      "Modern corporate headquarters require dependable daily IT, auditable approvals, and unobtrusive physical security.",
    paragraphs: [
      "As commercial enterprises expand across business units and regional offices, operational friction accumulates rapidly: manual procurement and HR approvals, inconsistent Wi-Fi across conference floors, overcrowded server closets, and disconnected badge and attendance systems.",
      "GENZ DIGITAL helps corporate leadership consolidate software workflows, enterprise IT infrastructure, structured server rooms, physical access control, and AI document automation under consistent architectural and IT consultancy governance.",
    ],
  },
  challenges: {
    eyebrow: "Corporate Business Challenges",
    title: "Operational Friction Inside Growing Commercial Organizations",
    description:
      "Key technical bottlenecks holding back multi-department offices and corporate groups.",
    items: [
      {
        number: "01",
        title: "Fragmented Departmental Approvals & Spreadsheet Reporting",
        detail:
          "Procurement requisitions, vendor quotations, asset requests, and branch KPIs travel slowly across email threads with little auditability.",
      },
      {
        number: "02",
        title: "Aging Office Networks & Unstructured Server Closets",
        detail:
          "Flat office LANs, overloaded consumer wireless routers, and unmonitored server cabinets cause recurring video-call drops and outage risks.",
      },
      {
        number: "03",
        title: "Disconnected Badge Entry, Visitor Logs & Attendance Systems",
        detail:
          "Reception paper registers, separate door locks, and manual USB attendance exports create administrative drag and security blind spots.",
      },
      {
        number: "04",
        title: "Manual Back-Office Document Processing Overload",
        detail:
          "Finance and administrative staff spend hours weekly re-keying supplier invoices, contracts, and forms across accounting and ERP portals.",
      },
    ],
  },
  solutions: {
    eyebrow: "Corporate Solution Mapping",
    title: "Five Technology Pillars for Modern Corporate Operations",
    description:
      "Engineered independently or deployed together during headquarters buildouts and IT modernization.",
    items: [
      {
        code: "CORP 01",
        title: "Enterprise Software",
        summary:
          "Custom multi-department portals, procurement/approval workflows, asset registries, and executive dashboards tailored to corporate governance.",
        capabilities: [
          "Role-Based Access Control (RBAC) across business units",
          "Auditable approval routing & threshold rules",
          "REST / GraphQL integration with accounting & HR tools",
        ],
      },
      {
        code: "CORP 02",
        title: "IT Infrastructure",
        summary:
          "Structured office cabling, segmented corporate and guest Wi-Fi, dual-ISP failover, and encrypted VPN links connecting branch offices.",
        capabilities: [
          "Dedicated VLANs for staff, servers, VoIP & guest Wi-Fi",
          "Centralized SNMP & link availability monitoring",
          "Standardized branch-to-HQ connectivity",
        ],
      },
      {
        code: "CORP 03",
        title: "Data Center & Corporate Server Rooms",
        summary:
          "Clean, cooled, UPS-backed corporate server rooms hosting internal applications, storage arrays, and isolated backup targets.",
        capabilities: [
          "Structured 42U cabinet layouts & airflow discipline",
          "Virtualized compute & RAID storage pools",
          "Rack thermal, humidity & power telemetry alerts",
        ],
      },
      {
        code: "CORP 04",
        title: "CCTV & Access Control",
        summary:
          "Unobtrusive lobby turnstiles, encrypted RFID/biometric departmental doors, automated HR attendance sync, and role-governed IP CCTV.",
        capabilities: [
          "Zone-tiered access for finance, HR & server rooms",
          "Automated multi-branch attendance synchronization",
          "VLAN-isolated IP surveillance with audit trails",
        ],
      },
      {
        code: "CORP 05",
        title: "AI Automation",
        summary:
          "OCR invoice/document processing pipelines, internal SOP knowledge assistants, and automated ticket/request routing with human sign-off.",
        capabilities: [
          "Structured invoice & PO extraction with validation rules",
          "Permission-scoped internal policy Q&A assistants",
          "Human-in-the-loop review queues protecting records",
        ],
      },
    ],
  },
  serviceConnections: {
    eyebrow: "Connected GENZ DIGITAL Services",
    title: "Explore the Engineering Services Powering Corporate Clients",
    description:
      "Every capability connects directly to our specialized service divisions.",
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
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "data-center-design-implementation",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "access-control-systems",
      },
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "ai-automation",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "it-consultancy",
      },
    ],
  },
  scenarios: {
    eyebrow: "Application Scenarios",
    title: "Representative Corporate Engineering Scenarios",
    description:
      "How integrated systems simplify everyday headquarters and multi-branch management.",
    items: [
      {
        tag: "New HQ Buildout",
        title: "Turnkey Corporate Floor IT, Server Room & Access Launch",
        context:
          "A multi-floor corporate office moving into a new commercial tower requires structured cabling, enterprise Wi-Fi, a cooled server room, lobby turnstiles, and restricted IT/finance doors ready before staff move in.",
        integratedStack:
          "Network Infrastructure + Data Center Room + RFID/Biometric Access + IP CCTV",
        operationalValue:
          "Single coordinated handover aligned with interior fit-out schedules",
      },
      {
        tag: "Back-Office Efficiency",
        title: "Automated Procurement & Invoice Verification Portal",
        context:
          "A corporate group consolidates multi-company purchase approvals and vendor invoice intake inside a custom Next.js portal backed by OCR extraction and finance review queues.",
        integratedStack:
          "Custom Software Development + AI Document Automation + RBAC Security",
        operationalValue:
          "Faster approval cycles with full audit trail visibility",
      },
      {
        tag: "Multi-Branch Sync",
        title: "Unified Branch Attendance, VPN & Monitoring Stack",
        context:
          "Regional commercial offices connect securely to headquarters via encrypted VPNs, syncing biometric attendance automatically into central HR while HQ monitors branch link and server health.",
        integratedStack:
          "LAN/WAN Infrastructure + Biometric Access + API Integration + Monitoring",
        operationalValue:
          "Eliminates manual branch reconciliations and surprise link outages",
      },
    ],
  },
  process: {
    eyebrow: "Corporate Implementation Process",
    title: "Five Phased Steps Built Around Business Continuity",
    description:
      "Structured execution designed to avoid interrupting active office operations.",
    steps: [
      {
        step: "01",
        title: "Executive & IT Audit",
        detail:
          "Align business goals, office floor plans, existing software/networks, and security governance.",
      },
      {
        step: "02",
        title: "Unified Architecture Plan",
        detail:
          "Deliver software specs, VLAN/Wi-Fi layouts, server sizing, and access door schedules.",
      },
      {
        step: "03",
        title: "Controlled Staging",
        detail:
          "Pre-configure servers, firewalls, controllers, and software milestones before site cutover.",
      },
      {
        step: "04",
        title: "Off-Hours Deployment",
        detail:
          "Schedule cabling, rack cutovers, and door fit-outs cleanly around office working hours.",
      },
      {
        step: "05",
        title: "Handover & Support",
        detail:
          "Deliver full as-built documentation and staff training, with optional agreed ongoing support.",
      },
    ],
  },
  faqs: {
    eyebrow: "Corporate Solutions FAQ",
    title: "Common Questions From Corporate Leadership & IT Teams",
    description:
      "Practical answers on coordinating office buildouts, multi-branch systems, and phased modernization.",
    items: [
      {
        question:
          "Can GENZ DIGITAL coordinate with our interior architect and MEP contractor during a new office buildout?",
        answer:
          "Yes. Early coordination during floor-plan design lets us place server rooms, riser paths, access-control door conduits, ceiling Wi-Fi drops, and camera angles cleanly before walls and ceilings close.",
      },
      {
        question:
          "Can we start with corporate IT infrastructure or access control and add custom software later?",
        answer:
          "Yes. Every division can be engaged independently, while shared standards (VLAN segmentation, ONVIF hardware, open APIs) ensure future software or AI initiatives integrate cleanly.",
      },
      {
        question:
          "How do you separate corporate guest Wi-Fi from internal accounting and ERP servers?",
        answer:
          "We enforce strict VLAN isolation and firewall rules so guest devices have internet-only access with zero network visibility into corporate workstations, printers, cameras, or servers.",
      },
      {
        question:
          "Can custom corporate workflows be hosted on our own headquarters server room?",
        answer:
          "Yes. We build containerized Linux and PostgreSQL applications that deploy cleanly either on your on-premise corporate server room or in cloud/hybrid infrastructure.",
      },
    ],
  },
  cta: {
    eyebrow: "Corporate Technology Consultation",
    title: "Planning an Office Buildout, System Integration, or IT Modernization?",
    description:
      "Speak with GENZ DIGITAL's architects to align your software, headquarters IT, security, and automation roadmap.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore All Industries",
    secondaryHref: "/industries",
  },
};
