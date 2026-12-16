import { servicesConfig } from "@/config/services";
import type {
  ServiceDefinition,
  ServiceDivisionCatalog,
  ServiceItemDetail,
  ServiceSlug,
} from "@/types";

interface RawServiceSpec {
  readonly slug: string;
  readonly title: string;
  readonly shortSummary: string;
  readonly focusTag: string;
  readonly deliverables: readonly string[];
  readonly keywords: readonly string[];
  readonly dedicatedHref?: string;
}

interface RawDivisionExtension {
  readonly divisionNumber: string;
  readonly visual: {
    readonly src: string;
    readonly alt: string;
  };
  readonly overview: string;
  readonly services: readonly RawServiceSpec[];
}

/**
 * Single source of truth for all individual GENZ DIGITAL services.
 * Adding a new service entry here automatically renders its card on /services,
 * creates its SSG landing route at /services/[division]/[service], and registers
 * it in sitemap.ts without modifying layout or routing code.
 */
const DIVISION_EXTENSIONS: Record<ServiceSlug, RawDivisionExtension> = {
  "software-engineering": {
    divisionNumber: "01",
    visual: {
      src: "/images/homepage/division-software.jpg",
      alt: "GENZ DIGITAL Software Engineering division architecture visual",
    },
    overview:
      "Production-grade web platforms, mobile applications, enterprise portals, and API ecosystems built with strict engineering standards, clean codebases, and long-term maintainability.",
    services: [
      {
        slug: "custom-software-development",
        dedicatedHref: "/services/software-development",
        title: "Custom Software Development",
        shortSummary:
          "Bespoke operational platforms and core business applications engineered with modular TypeScript, Python, or Go backends, automated testing, and CI/CD pipelines.",
        focusTag: "Core Engineering",
        deliverables: [
          "Requirements engineering & architecture specification",
          "Modular TypeScript / Python / Go backend & web systems",
          "Automated testing, CI/CD pipelines & handover documentation",
        ],
        keywords: [
          "custom software development Bangladesh",
          "bespoke enterprise applications",
        ],
      },
      {
        slug: "web-development",
        dedicatedHref: "/services/web-development",
        title: "Web Development",
        shortSummary:
          "High-performance Next.js and React websites, SaaS platforms, and customer portals optimized for Core Web Vitals, accessibility, and technical SEO.",
        focusTag: "Web Platforms",
        deliverables: [
          "Modern Next.js & React frontend architecture",
          "Core Web Vitals, accessibility & technical SEO optimization",
          "Responsive multi-device UI systems",
        ],
        keywords: [
          "enterprise web development Bangladesh",
          "Next.js web application development",
        ],
      },
      {
        slug: "mobile-app-development",
        dedicatedHref: "/services/mobile-app-development",
        title: "Mobile App Development",
        shortSummary:
          "Native and cross-platform iOS and Android apps built with offline-resilient sync, secure API authentication, and production app-store readiness.",
        focusTag: "iOS & Android",
        deliverables: [
          "Cross-platform & native mobile architectures",
          "Offline-resilient sync & secure API authentication",
          "App store release readiness & performance profiling",
        ],
        keywords: [
          "mobile app development Bangladesh",
          "enterprise mobile applications",
        ],
      },
      {
        slug: "enterprise-software-solutions",
        title: "Enterprise Software Solutions",
        shortSummary:
          "Scalable ERP extensions, inventory, HR, and multi-branch dashboards featuring role-based access, audit logs, and on-premise or private-cloud deployment.",
        focusTag: "Enterprise Systems",
        deliverables: [
          "Role-based access control & audit logging",
          "Multi-branch data workflows & reporting modules",
          "On-premise or private-cloud deployment readiness",
        ],
        keywords: [
          "enterprise software solutions Bangladesh",
          "business operations software",
        ],
      },
      {
        slug: "api-system-integration",
        title: "API & System Integration",
        shortSummary:
          "Versioned REST, GraphQL, webhook, and event-queue middleware connecting ERP, CRM, hardware controllers, and legacy systems with full observability.",
        focusTag: "Interoperability",
        deliverables: [
          "Versioned REST & GraphQL API design",
          "Legacy system bridges & reliable event queues",
          "End-to-end observability & contract validation",
        ],
        keywords: [
          "API integration services",
          "enterprise system integration Bangladesh",
        ],
      },
    ],
  },

  "ai-intelligent-automation": {
    divisionNumber: "02",
    visual: {
      src: "/images/homepage/division-ai.jpg",
      alt: "GENZ DIGITAL AI and Intelligent Automation division visual",
    },
    overview:
      "Applied artificial intelligence engineered for measurable operational impact — from document automation and LLM integration to edge computer vision and executive analytics.",
    services: [
      {
        slug: "ai-solutions",
        dedicatedHref: "/services/ai-solutions",
        title: "AI Solutions",
        shortSummary:
          "Domain-tuned machine learning, private-cloud or on-premise LLM/RAG pipelines, and enterprise knowledge assistants engineered with strict data governance.",
        focusTag: "Applied AI",
        deliverables: [
          "AI feasibility assessment & data readiness review",
          "Custom LLM / RAG pipelines with deterministic guardrails",
          "Private-cloud or on-premise model hosting options",
        ],
        keywords: ["AI solutions Bangladesh", "enterprise AI engineering"],
      },
      {
        slug: "ai-automation",
        dedicatedHref: "/services/ai-automation",
        title: "AI Automation",
        shortSummary:
          "OCR document extraction, human-in-the-loop approvals, and intelligent ERP/portal connectors that automate repetitive back-office workflows end to end.",
        focusTag: "Workflow Automation",
        deliverables: [
          "OCR & structured document extraction pipelines",
          "Human-in-the-loop verification workflows",
          "ERP, email, and internal portal automation connectors",
        ],
        keywords: [
          "AI automation Bangladesh",
          "intelligent business process automation",
        ],
      },
      {
        slug: "computer-vision",
        dedicatedHref: "/services/computer-vision",
        title: "Computer Vision",
        shortSummary:
          "Edge-optimized ONNX and GPU vision pipelines for automated visual inspection, object detection, safety compliance, and industrial counting.",
        focusTag: "Visual AI",
        deliverables: [
          "Custom detection & classification model pipelines",
          "Edge GPU / ONNX Runtime optimization",
          "Quality inspection & safety alert integration",
        ],
        keywords: [
          "computer vision solutions Bangladesh",
          "industrial visual inspection AI",
        ],
      },
      {
        slug: "intelligent-video-analytics",
        dedicatedHref: "/services/video-analytics",
        title: "Video Analytics",
        shortSummary:
          "Real-time RTSP/ONVIF stream analytics for people counting, zone occupancy, perimeter intrusion alerts, and privacy-conscious operator dashboards.",
        focusTag: "Video Intelligence",
        deliverables: [
          "Real-time RTSP / ONVIF stream analytics",
          "Zone rules, occupancy & perimeter event engines",
          "Privacy-conscious operator alert dashboards",
        ],
        keywords: [
          "intelligent video analytics",
          "real-time camera analytics Bangladesh",
        ],
      },
      {
        slug: "business-intelligence",
        title: "Business Intelligence",
        shortSummary:
          "Automated ETL pipelines, clean analytical data warehouses, and interactive executive KPI dashboards turning fragmented data into clear forecasts.",
        focusTag: "Data & BI",
        deliverables: [
          "Automated ETL & clean analytical data models",
          "Interactive executive & departmental KPI dashboards",
          "Scheduled operational reporting & forecasting views",
        ],
        keywords: [
          "business intelligence solutions Bangladesh",
          "enterprise analytics dashboards",
        ],
      },
    ],
  },

  "it-infrastructure-data-center": {
    divisionNumber: "03",
    visual: {
      src: "/images/homepage/division-datacenter.jpg",
      alt: "GENZ DIGITAL IT Infrastructure and Data Center corridor visual",
    },
    overview:
      "Resilient physical and virtual IT foundations engineered for continuous operation — covering structured networking, enterprise servers, data center builds, hybrid cloud, and proactive monitoring.",
    services: [
      {
        slug: "it-infrastructure-solutions",
        dedicatedHref: "/services/it-infrastructure",
        title: "IT Infrastructure Solutions",
        shortSummary:
          "End-to-end enterprise IT audits, multi-site campus rollouts, workstation standardization, backup architecture, and complete asset documentation.",
        focusTag: "Core IT",
        deliverables: [
          "End-to-end IT infrastructure audit & roadmap",
          "Multi-site office & campus IT deployment",
          "Standardized operations & asset documentation",
        ],
        keywords: [
          "IT infrastructure solutions Bangladesh",
          "enterprise IT modernization",
        ],
      },
      {
        slug: "data-center-design-implementation",
        dedicatedHref: "/services/data-center-solutions",
        title: "Data Center Design & Implementation",
        shortSummary:
          "Turnkey server rooms and data centers integrating rack architecture, hot/cold aisle cooling, redundant UPS power, fiber trays, and thermal telemetry.",
        focusTag: "Data Center Build",
        deliverables: [
          "Rack layout, power redundancy & thermal engineering",
          "Hot/cold aisle containment & structured fiber trays",
          "Environmental telemetry & commissioning checklists",
        ],
        keywords: [
          "data center design and implementation Bangladesh",
          "enterprise server room build",
        ],
      },
      {
        slug: "server-storage-solutions",
        title: "Server & Storage Solutions",
        shortSummary:
          "High-availability virtualization clusters, redundant SAN/NAS storage arrays, snapshot policies, and tested disaster-recovery failover architectures.",
        focusTag: "Compute & Storage",
        deliverables: [
          "Server sizing, virtualization & HA cluster setup",
          "Redundant SAN/NAS storage & snapshot policies",
          "Disaster recovery & failover testing workflows",
        ],
        keywords: [
          "enterprise server and storage solutions",
          "server virtualization Bangladesh",
        ],
      },
      {
        slug: "network-infrastructure",
        dedicatedHref: "/services/network-infrastructure",
        title: "Network Infrastructure",
        shortSummary:
          "Structured Cat6A and fiber-optic cabling, L2/L3 core switching with VLAN segmentation, redundant routing, and high-density enterprise Wi-Fi.",
        focusTag: "Networking",
        deliverables: [
          "Structured fiber & copper cabling implementation",
          "Core/distribution switching & VLAN segmentation",
          "High-density enterprise Wi-Fi planning & tuning",
        ],
        keywords: [
          "enterprise network infrastructure Bangladesh",
          "structured fiber cabling",
        ],
      },
      {
        slug: "cloud-infrastructure",
        dedicatedHref: "/services/cloud-infrastructure",
        title: "Cloud Infrastructure",
        shortSummary:
          "Hybrid and cloud-native architecture, workload migrations, Kubernetes/Docker orchestration, automated backups, and continuous cloud cost governance.",
        focusTag: "Cloud & Hybrid",
        deliverables: [
          "Cloud architecture design & workload migration",
          "Containerized Kubernetes / Docker environments",
          "Automated backup, scaling & cost optimization",
        ],
        keywords: [
          "cloud infrastructure engineering",
          "hybrid cloud solutions Bangladesh",
        ],
      },
      {
        slug: "infrastructure-monitoring",
        title: "Infrastructure Monitoring",
        shortSummary:
          "Centralized SNMP, server health, bandwidth, and rack power/temperature telemetry dashboards with proactive alerting and incident escalation.",
        focusTag: "Observability & NOC",
        deliverables: [
          "SNMP, server health & bandwidth telemetry dashboards",
          "Threshold alerting & incident escalation workflows",
          "Rack power & temperature monitoring integration",
        ],
        keywords: [
          "IT infrastructure monitoring",
          "NOC observability solutions",
        ],
      },
      {
        slug: "it-consultancy",
        dedicatedHref: "/services/it-consultancy",
        title: "IT Consultancy",
        shortSummary:
          "Vendor-neutral IT strategy, multi-year technology planning, software and infrastructure architecture reviews, and system integration roadmaps.",
        focusTag: "Technical Advisory",
        deliverables: [
          "IT strategy & multi-year technology planning",
          "Infrastructure & software architecture assessments",
          "Digital transformation & system integration roadmaps",
        ],
        keywords: [
          "IT consultancy Bangladesh",
          "enterprise technology advisory",
        ],
      },
      {
        slug: "digital-transformation",
        title: "Digital Transformation",
        shortSummary:
          "Phased modernization diagnostics and cross-division roadmaps unifying legacy software upgrades, AI automation, cloud adoption, and smart facilities.",
        focusTag: "Modernization Roadmap",
        deliverables: [
          "Current-state operational & systems diagnostic",
          "Phased digital + infrastructure transformation plan",
          "Cross-division execution governance & change support",
        ],
        keywords: [
          "digital transformation consultancy Bangladesh",
          "enterprise modernization roadmap",
        ],
      },
    ],
  },

  "physical-security-surveillance": {
    divisionNumber: "04",
    visual: {
      src: "/images/homepage/division-security.jpg",
      alt: "GENZ DIGITAL Physical Security and Intelligent Surveillance installation visual",
    },
    overview:
      "Site-engineered electronic security uniting enterprise IP CCTV, AI video intelligence, biometric and RFID access control, attendance automation, and centralized security management.",
    services: [
      {
        slug: "cctv-camera-solutions",
        dedicatedHref: "/services/cctv-solutions",
        title: "CCTV Camera Solutions",
        shortSummary:
          "Site-mapped commercial and weather-rated indoor, outdoor, and low-light surveillance camera deployments with surge protection and clean commissioning.",
        focusTag: "Surveillance Core",
        deliverables: [
          "Site coverage mapping & blind-spot elimination",
          "Commercial & weather-rated camera deployment",
          "Clean cabling, surge protection & commissioning",
        ],
        keywords: [
          "CCTV camera solutions Bangladesh",
          "commercial security cameras",
        ],
      },
      {
        slug: "customized-cctv-solutions",
        dedicatedHref: "/services/custom-cctv-solutions",
        title: "Customized CCTV Solutions",
        shortSummary:
          "Bespoke optical design, fiber uplinks, retention sizing, and perimeter alarm integration tailored for multi-building campuses, factories, and warehouses.",
        focusTag: "Custom Architecture",
        deliverables: [
          "Bespoke optical & retention-period engineering",
          "Fiber uplink topology for expansive sites",
          "Integration with perimeter lighting & alarms",
        ],
        keywords: [
          "customized CCTV solutions Bangladesh",
          "industrial CCTV system design",
        ],
      },
      {
        slug: "ip-camera-nvr-systems",
        title: "IP Camera & NVR Systems",
        shortSummary:
          "High-resolution ONVIF IP cameras on segmented PoE networks with RAID-backed NVR/VMS storage and encrypted local or remote viewing governance.",
        focusTag: "IP Video & Storage",
        deliverables: [
          "Dedicated PoE surveillance network segmentation",
          "RAID-backed NVR & scalable VMS storage sizing",
          "Encrypted remote & local viewing governance",
        ],
        keywords: ["IP camera and NVR systems", "enterprise VMS storage"],
      },
      {
        slug: "intelligent-video-surveillance",
        title: "Intelligent Video Surveillance",
        shortSummary:
          "Event-driven surveillance combining smart cameras, multi-site VMS video walls, instant alert triage, and audit-ready footage search controls.",
        focusTag: "Smart Surveillance",
        deliverables: [
          "Event-driven recording & instant alert triage",
          "Multi-site unified video management walls",
          "Audit-ready footage search & export controls",
        ],
        keywords: [
          "intelligent video surveillance Bangladesh",
          "enterprise VMS deployment",
        ],
      },
      {
        slug: "ai-powered-video-analytics",
        title: "AI-Powered Video Analytics",
        shortSummary:
          "Automated perimeter intrusion detection, ANPR license-plate gate triggers, crowd density monitoring, and restricted-zone PPE/safety alerts.",
        focusTag: "Security AI",
        deliverables: [
          "Perimeter intrusion & line-crossing intelligence",
          "ANPR vehicle access & gate automation triggers",
          "Safety-zone & restricted-area compliance alerts",
        ],
        keywords: [
          "AI-powered video analytics",
          "ANPR and perimeter AI surveillance",
        ],
      },
      {
        slug: "access-control-systems",
        dedicatedHref: "/services/access-control-systems",
        title: "Access Control Systems",
        shortSummary:
          "Zone-governed door controllers, fail-safe locks, turnstiles, scheduled access rules, real-time entry logs, and emergency muster reporting.",
        focusTag: "Physical Access",
        deliverables: [
          "Zone hierarchy & time-schedule access policies",
          "Door controller, barrier & fail-safe integration",
          "Real-time entry logs & emergency muster reporting",
        ],
        keywords: [
          "access control systems Bangladesh",
          "enterprise door access control",
        ],
      },
      {
        slug: "biometric-access-control",
        dedicatedHref: "/services/biometric-access-control",
        title: "Biometric Access Control",
        shortSummary:
          "Multi-factor fingerprint, palm, and PIN/card biometric terminals with encrypted template storage for server rooms, vaults, and restricted zones.",
        focusTag: "Biometrics",
        deliverables: [
          "Multi-factor biometric + PIN/card authentication",
          "Encrypted template storage & controller hardening",
          "High-security server room & vault zone control",
        ],
        keywords: [
          "biometric access control Bangladesh",
          "fingerprint door security systems",
        ],
      },
      {
        slug: "face-recognition-systems",
        title: "Face Recognition Systems",
        shortSummary:
          "Anti-spoofing touchless facial verification terminals integrated with turnstiles and glass speed-gates for fast, auditable lobby and staff entry.",
        focusTag: "Touchless Entry",
        deliverables: [
          "Anti-spoofing liveness verification terminals",
          "Turnstile & glass flap-barrier integration",
          "Privacy-conscious enrollment & access governance",
        ],
        keywords: [
          "face recognition access control Bangladesh",
          "touchless biometric entry",
        ],
      },
      {
        slug: "rfid-access-control",
        title: "RFID Access Control",
        shortSummary:
          "Encrypted MIFARE/DESFire smart cards and long-range UHF RFID readers with centralized badge issuance for corporate doors and vehicle barriers.",
        focusTag: "Smart Card & UHF",
        deliverables: [
          "Encrypted MIFARE/DESFire credential architecture",
          "Long-range UHF vehicle barrier & gate automation",
          "Centralized card issuance & instant revocation",
        ],
        keywords: [
          "RFID access control Bangladesh",
          "smart card and vehicle gate access",
        ],
      },
      {
        slug: "smart-attendance-systems",
        title: "Smart Attendance Systems",
        shortSummary:
          "Multi-branch biometric and RFID attendance terminals syncing shift rules, overtime logs, and audit views directly with HR and payroll software.",
        focusTag: "Workforce Sync",
        deliverables: [
          "Multi-location real-time attendance synchronization",
          "Shift rules, overtime logs & HR/ERP API hooks",
          "Centralized attendance audit & exception views",
        ],
        keywords: [
          "smart attendance systems Bangladesh",
          "biometric HR attendance integration",
        ],
      },
      {
        slug: "integrated-security-management",
        title: "Integrated Security Management",
        shortSummary:
          "Single-pane command centers and video walls correlating CCTV, access control, alarms, intercoms, and automated incident escalation workflows.",
        focusTag: "Command & PSIM",
        deliverables: [
          "Single-pane alarm, video & door event correlation",
          "Video-wall control room design & ergonomics",
          "Standard operating procedure & escalation automation",
        ],
        keywords: [
          "integrated security management system",
          "security command center Bangladesh",
        ],
      },
    ],
  },

  "iot-smart-automation": {
    divisionNumber: "05",
    visual: {
      src: "/images/homepage/division-iot.jpg",
      alt: "GENZ DIGITAL IoT and Smart Automation edge telemetry visual",
    },
    overview:
      "Connected edge hardware, industrial telemetry, smart building automation, and custom software bridges that turn physical facility signals into real-time operational control.",
    services: [
      {
        slug: "iot-solutions",
        dedicatedHref: "/services/iot-solutions",
        title: "IoT Solutions",
        shortSummary:
          "End-to-end connected hardware architectures uniting sensor selection, secure MQTT edge gateways, cloud ingestion, and real-time alert dashboards.",
        focusTag: "Connected Architecture",
        deliverables: [
          "Sensor & gateway hardware specification",
          "MQTT / secure telemetry ingestion pipelines",
          "Real-time visualization & threshold alerting apps",
        ],
        keywords: ["IoT solutions Bangladesh", "enterprise IoT engineering"],
      },
      {
        slug: "industrial-iot",
        title: "Industrial IoT",
        shortSummary:
          "Segmented OT/IT factory-floor telemetry integrating PLC/Modbus sensors for machine uptime, power consumption, production counters, and safety.",
        focusTag: "IIoT & Telemetry",
        deliverables: [
          "PLC / Modbus / industrial sensor integration",
          "Equipment uptime & energy telemetry dashboards",
          "Segmented OT/IT industrial data transport",
        ],
        keywords: [
          "industrial IoT Bangladesh",
          "factory automation telemetry",
        ],
      },
      {
        slug: "smart-building-automation",
        dedicatedHref: "/services/smart-automation",
        title: "Smart Building Automation",
        shortSummary:
          "BACnet and BMS building control portals automating HVAC, lighting schedules, occupancy zones, and energy optimization across commercial facilities.",
        focusTag: "Smart BMS",
        deliverables: [
          "BACnet / BMS controller integration & scheduling",
          "Automated HVAC & lighting zone optimization",
          "Centralized facility manager control portals",
        ],
        keywords: [
          "smart building automation Bangladesh",
          "building management system BMS",
        ],
      },
      {
        slug: "smart-monitoring-systems",
        title: "Smart Monitoring Systems",
        shortSummary:
          "Continuous temperature, humidity, leak, air-quality, and server-room power sensor grids with multi-channel threshold alerts and compliance logs.",
        focusTag: "Live Monitoring",
        deliverables: [
          "Temperature, humidity, leak & power sensor grids",
          "Multi-channel threshold escalation alerts",
          "Historical compliance logs & anomaly trends",
        ],
        keywords: [
          "smart monitoring systems",
          "environmental and power telemetry Bangladesh",
        ],
      },
      {
        slug: "hardware-software-integration",
        title: "Hardware & Software Integration",
        shortSummary:
          "Custom edge daemons, protocol adapters, and bi-directional APIs bridging physical controllers, gates, and industrial meters with enterprise apps.",
        focusTag: "Edge-to-App Bridges",
        deliverables: [
          "Custom edge daemon & protocol adapter engineering",
          "Bi-directional hardware command & status APIs",
          "Resilient offline buffering & diagnostic logging",
        ],
        keywords: [
          "hardware software integration Bangladesh",
          "custom edge protocol middleware",
        ],
      },
    ],
  },
};

function buildDivisionCatalog(
  division: ServiceDefinition,
): ServiceDivisionCatalog {
  const ext = DIVISION_EXTENSIONS[division.slug];
  const services: ServiceItemDetail[] = ext.services.map((item) => ({
    slug: item.slug,
    divisionSlug: division.slug,
    title: item.title,
    shortSummary: item.shortSummary,
    focusTag: item.focusTag,
    visual: {
      src: `/images/services/svc-${item.slug}.webp`,
      alt: `${item.title} engineering solution by GENZ DIGITAL`,
    },
    deliverables: item.deliverables,
    keywords: item.keywords,
    href: item.dedicatedHref ?? `/services/${division.slug}/${item.slug}`,
    hasDedicatedPage: Boolean(item.dedicatedHref),
  }));

  return {
    ...division,
    divisionNumber: ext.divisionNumber,
    visual: {
      src: `/images/services/div-${division.slug}.webp`,
      alt: ext.visual.alt,
    },
    overview: ext.overview,
    services,
  };
}

export const serviceCatalog: readonly ServiceDivisionCatalog[] =
  servicesConfig.map(buildDivisionCatalog);

export function getAllDivisionsCatalog(): readonly ServiceDivisionCatalog[] {
  return serviceCatalog;
}

export function getDivisionCatalogBySlug(
  slug: string,
): ServiceDivisionCatalog | undefined {
  return serviceCatalog.find((division) => division.slug === slug);
}

export function getAllIndividualServices(): readonly ServiceItemDetail[] {
  return serviceCatalog.flatMap((division) => division.services);
}

export function getIndividualService(
  divisionSlug: string,
  serviceSlug: string,
):
  | {
      readonly division: ServiceDivisionCatalog;
      readonly service: ServiceItemDetail;
    }
  | undefined {
  const division = getDivisionCatalogBySlug(divisionSlug);
  if (!division) {
    return undefined;
  }

  const service = division.services.find((item) => item.slug === serviceSlug);
  if (!service) {
    return undefined;
  }

  return { division, service };
}
