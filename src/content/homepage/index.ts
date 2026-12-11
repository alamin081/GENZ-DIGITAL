import type { ServiceSlug } from "@/types";
import {
  featuredSolutionsConfig,
  type FeaturedSolutionItem,
} from "@/config/solutions";

export type { FeaturedSolutionItem };

export interface WhyChooseItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface IndustryItem {
  readonly title: string;
  readonly summary: string;
  readonly focusAreas: string;
  readonly href: string;
  readonly image: {
    readonly src: string;
    readonly alt: string;
  };
  readonly icon:
    | "building-2"
    | "factory"
    | "graduation-cap"
    | "heart-pulse"
    | "shopping-bag"
    | "landmark"
    | "building"
    | "layers";
}

export interface TechnologyGroup {
  readonly category: string;
  readonly subtitle: string;
  readonly items: readonly string[];
}

export interface DemoProjectItem {
  readonly slug: string;
  readonly title: string;
  readonly sector: string;
  readonly summary: string;
  readonly image: {
    readonly src: string;
    readonly alt: string;
  };
  readonly architectureHighlights: readonly string[];
  readonly divisions: readonly string[];
  readonly href: string;
}

export interface ProcessStage {
  readonly step: string;
  readonly title: string;
  readonly description: string;
}

export interface IntegratedLayer {
  readonly code: string;
  readonly title: string;
  readonly elements: string;
  readonly role: string;
}

export interface InsightArticlePreview {
  readonly slug: string;
  readonly category: string;
  readonly readingTime: string;
  readonly title: string;
  readonly excerpt: string;
  readonly image: {
    readonly src: string;
    readonly alt: string;
  };
  readonly href: string;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export const divisionVisualAssets: Record<
  ServiceSlug,
  { readonly src: string; readonly alt: string }
> = {
  "software-engineering": {
    src: "/images/solutions/solution-software-engineering.webp",
    alt: "Enterprise ERP, SaaS, and mobile business dashboard engineered by GENZ DIGITAL",
  },
  "ai-intelligent-automation": {
    src: "/images/solutions/solution-ai-automation.webp",
    alt: "Applied artificial intelligence workflow automation and neural pipeline visual",
  },
  "it-infrastructure-networking": {
    src: "/images/solutions/solution-it-networking.webp",
    alt: "Enterprise Layer-3 network switches, Cat6A cabling, and optical fiber infrastructure",
  },
  "data-center-infrastructure": {
    src: "/images/solutions/solution-data-center.webp",
    alt: "Modern high-availability enterprise data center server corridor and precision racks",
  },
  "physical-security-surveillance": {
    src: "/images/solutions/solution-physical-security.webp",
    alt: "Enterprise security operations control room, IP CCTV video wall, and biometric gates",
  },
  "iot-smart-automation": {
    src: "/images/solutions/solution-iot-smart-systems.webp",
    alt: "Industrial IoT edge gateway and smart building telemetry hardware",
  },
};

export const homepageContent = {
  hero: {
    eyebrow: "TECHNOLOGY ENGINEERING & SYSTEMS",
    headline: "Everything Your Business Needs to Go Digital and Grow.",
    description:
      "GENZ DIGITAL partners with startups, SMEs, industrial enterprises, and international organizations to design and deliver custom software, applied AI, IT infrastructure, data centers, intelligent surveillance, and IoT automation.",
    primaryCta: {
      label: "Explore Our Solutions",
      href: "#core-divisions",
    },
    secondaryCta: {
      label: "Explore Our Solutions",
      href: "#core-divisions",
    },
    image: {
      src: "/images/homepage/hero-datacenter-corridor.webp",
      alt: "Enterprise data center corridor with green LED server racks, white ceiling light strips, and dark granite floor",
    },
    scopeHighlights: [
      "Custom Software & Applied AI",
      "Data Centers & Enterprise Networks",
      "Intelligent CCTV & Access Control",
      "Industrial IoT & Smart Automation",
    ],
  },

  introduction: {
    eyebrow: "About GENZ DIGITAL",
    title:
      "Built for organizations that need software precision and physical infrastructure reliability.",
    image: {
      src: "/images/homepage/home-company-overview.webp",
      alt: "GENZ DIGITAL engineering workstation displaying integrated system architecture and telemetry dashboards",
    },
    verifiedStats: [
      { value: "06", label: "Core Solutions" },
      { value: "32", label: "Capabilities" },
      { value: "08", label: "Sectors Served" },
      { value: "BD + Global", label: "Delivery Scope" },
    ],
    paragraphs: [
      "GENZ DIGITAL helps businesses build, modernize, and scale mission-critical operations by uniting custom software, applied AI, enterprise networking, data centers, intelligent surveillance, and IoT under one accountable engineering roof.",
      "Based in Bangladesh and built for both on-site physical infrastructure and remote global software delivery, we eliminate handoff friction between application teams and facility engineers.",
    ],
    pillars: [
      {
        title: "Engineering-First Approach",
        description:
          "Every engagement begins with technical discovery, clear architectural blueprints, and realistic operational constraints rather than off-the-shelf templates.",
      },
      {
        title: "Unified Software & Infrastructure",
        description:
          "Applications, AI models, servers, cabling, cameras, and edge sensors are planned together so systems interoperate cleanly from day one.",
      },
      {
        title: "Built for Long-Term Operation",
        description:
          "Clean documentation, standards-aligned security practices, and maintainable architectures ensure your team can scale without vendor lock-in.",
      },
    ],
  },

  featuredSolutions: featuredSolutionsConfig,

  whyChoose: [
    {
      number: "01",
      title: "Integrated Technology Expertise",
      description:
        "Software developers, AI engineers, network specialists, and security systems integrators collaborate inside one engineering organization.",
    },
    {
      number: "02",
      title: "Customized Engineering",
      description:
        "Every platform, server topology, and surveillance layout is engineered around your facility, regulatory context, and operational workflows.",
    },
    {
      number: "03",
      title: "Scalable Architecture",
      description:
        "Modular codebases, expandable fiber backbones, and standards-based hardware allow multi-site expansion without costly rebuilds.",
    },
    {
      number: "04",
      title: "Security-Focused Solutions",
      description:
        "Least-privilege access, encrypted communications, segmented VLANs, and physical security controls are designed in from initial blueprints.",
    },
    {
      number: "05",
      title: "Business-Oriented Implementation",
      description:
        "Technical choices are tied directly to uptime, operational visibility, efficiency, and total cost of ownership — not unnecessary complexity.",
    },
    {
      number: "06",
      title: "Structured Ongoing Technical Support",
      description:
        "Where included in an agreed service or maintenance scope, our team provides structured post-deployment support, monitoring guidance, and system updates.",
    },
  ] satisfies readonly WhyChooseItem[],

  industries: [
    {
      title: "Corporate & Enterprise",
      summary:
        "Enterprise software, structured office networks, smart rooms, and biometric access control.",
      focusAreas: "Enterprise IT, Access & BMS",
      href: "/industries/corporate-business",
      image: {
        src: "/images/industries/industry-corporate.webp",
        alt: "Modern corporate enterprise office headquarters with smart lighting and glass access control",
      },
      icon: "building-2",
    },
    {
      title: "Manufacturing",
      summary:
        "Factory floor telemetry, production software, perimeter CCTV, safety vision, and industrial networking.",
      focusAreas: "Industrial IoT & Vision",
      href: "/industries/manufacturing",
      image: {
        src: "/images/industries/industry-manufacturing.webp",
        alt: "Automated industrial manufacturing floor with overhead safety vision and IoT control cabinets",
      },
      icon: "factory",
    },
    {
      title: "Education",
      summary:
        "Campus-wide fiber connectivity, digital administration portals, smart labs, and campus surveillance.",
      focusAreas: "Campus Networks & Portals",
      href: "/industries/education",
      image: {
        src: "/images/industries/industry-education.webp",
        alt: "Structured campus IT infrastructure and enterprise network environment for educational institutions",
      },
      icon: "graduation-cap",
    },
    {
      title: "Healthcare",
      summary:
        "High-availability hospital infrastructure, clinical portals, environmental sensors, and zoned access.",
      focusAreas: "Resilient IT & Controlled Zones",
      href: "/industries/healthcare",
      image: {
        src: "/images/industries/industry-healthcare.webp",
        alt: "Modern smart hospital clinical corridor and digital nursing telemetry workstation",
      },
      icon: "heart-pulse",
    },
    {
      title: "Retail & E-commerce",
      summary:
        "Multi-branch commerce software, people-counting analytics, gate control, and resilient POS networks.",
      focusAreas: "Video Analytics & Branch IT",
      href: "/industries/retail",
      image: {
        src: "/images/industries/industry-retail.webp",
        alt: "Commercial retail security monitoring and multi-branch IP surveillance environment",
      },
      icon: "shopping-bag",
    },
    {
      title: "Banking & Finance",
      summary:
        "Segmented branch and HQ networks, high-availability data centers, enterprise software, and MFA access.",
      focusAreas: "Data Centers, Networks & Access",
      href: "/industries/banking-finance",
      image: {
        src: "/images/industries/industry-banking.webp",
        alt: "Modern financial headquarters glass lobby with biometric access turnstiles",
      },
      icon: "landmark",
    },
    {
      title: "Government & Public",
      summary:
        "Surveillance command centers, resilient data infrastructure, digital portals, and facility telemetry.",
      focusAreas: "Command Centers & Public Systems",
      href: "/industries/government",
      image: {
        src: "/images/industries/industry-government.webp",
        alt: "Modern civic infrastructure and public operations monitoring command center",
      },
      icon: "building",
    },
    {
      title: "Smart Buildings",
      summary:
        "Unified BMS automation, energy and air-quality telemetry, turnstiles, and facility dashboards.",
      focusAreas: "IoT BMS, Energy & Security",
      href: "/industries/smart-buildings",
      image: {
        src: "/images/industries/industry-smart-buildings.webp",
        alt: "Modern commercial smart tower exterior at twilight with integrated BMS automation",
      },
      icon: "layers",
    },
  ] satisfies readonly IndustryItem[],

  technologyExpertise: [
    {
      category: "Software & Cloud Engineering",
      subtitle: "Web, mobile, backend services, and deployment automation",
      items: [
        "TypeScript",
        "Next.js",
        "React",
        "Node.js",
        "Python",
        "Go",
        "PostgreSQL",
        "Redis",
        "REST & GraphQL APIs",
        "Docker",
        "Kubernetes",
        "Linux Servers",
      ],
    },
    {
      category: "AI & Intelligent Automation",
      subtitle: "Applied machine learning, computer vision, and workflow pipelines",
      items: [
        "PyTorch",
        "OpenCV",
        "ONNX Runtime",
        "LLM Integration",
        "RAG Pipelines",
        "Workflow Orchestration",
        "Edge Video Inference",
        "Data Pipelines",
      ],
    },
    {
      category: "IT Infrastructure & Data Center",
      subtitle: "Enterprise networking, virtualization, power, and cooling architecture",
      items: [
        "Cat6A & Fiber Optic Cabling",
        "L2/L3 Managed Switching",
        "Firewall & VLAN Segmentation",
        "Server Virtualization",
        "SAN / NAS Storage",
        "UPS & Dual-Path Power",
        "Precision Rack Cooling",
        "NOC Monitoring Tools",
      ],
    },
    {
      category: "Physical Security & IoT Automation",
      subtitle: "Surveillance protocols, biometric controllers, and telemetry standards",
      items: [
        "ONVIF IP Surveillance",
        "Enterprise VMS Platforms",
        "Biometric & RFID Controllers",
        "ANPR Gate Integration",
        "MQTT & Modbus",
        "BACnet / BMS Gateways",
        "Role-Based Access Control",
        "Environmental & Energy Telemetry",
      ],
    },
  ] satisfies readonly TechnologyGroup[],

  demoProjects: [
    {
      slug: "unified-industrial-facility-intelligence",
      title: "Unified Industrial Surveillance, Access & Telemetry Architecture",
      sector: "Manufacturing & Industrial",
      summary:
        "Reference blueprint uniting perimeter IP CCTV with edge video analytics, biometric shift-gate access, and real-time power and environmental IoT monitoring.",
      image: {
        src: "/images/solutions/solution-physical-security.webp",
        alt: "Centralized industrial surveillance control room and biometric access architecture preview",
      },
      architectureHighlights: [
        "Segmented OT/IT fiber backbone with dedicated security VLAN",
        "Biometric turnstiles synced with workforce operations software",
        "Automated perimeter & safety-zone alerting to central command room",
      ],
      divisions: [
        "Physical Security & Surveillance",
        "IoT & Smart Systems",
        "Software Engineering",
      ],
      href: "/portfolio/centralized-industrial-perimeter-cctv-and-command-room",
    },
    {
      slug: "enterprise-ai-workflow-portal",
      title: "Enterprise Operations Portal & AI Document Automation Suite",
      sector: "Corporate & Financial Operations",
      summary:
        "Demonstration platform pairing a role-based Next.js enterprise portal with structured AI document extraction, human-in-the-loop review, and audit trails.",
      image: {
        src: "/images/solutions/solution-ai-automation.webp",
        alt: "Enterprise AI document extraction pipeline and workflow portal visualization",
      },
      architectureHighlights: [
        "Strict TypeScript web platform with granular role permissions",
        "Deterministic validation layer over AI document extraction",
        "Containerized deployment ready for on-premise or private cloud",
      ],
      divisions: [
        "Software Engineering",
        "AI & Intelligent Automation",
        "IT Infrastructure & Networking",
      ],
      href: "/portfolio/ai-document-extraction-and-approval-pipeline",
    },
    {
      slug: "high-availability-corporate-datacenter-bms",
      title: "High-Availability Corporate Data Center & Smart Building Core",
      sector: "Commercial Headquarters",
      summary:
        "Reference infrastructure pairing redundant server racks, optical fiber distribution, rack thermal telemetry, and smart HVAC/lighting automation.",
      image: {
        src: "/images/solutions/solution-data-center.webp",
        alt: "High-availability enterprise data center aisle and smart building telemetry core",
      },
      architectureHighlights: [
        "Redundant power, cooling, and core switching architecture",
        "Continuous rack temperature, humidity, and energy telemetry",
        "Segmented VLAN policies and isolated server management",
      ],
      divisions: [
        "Data Center Solutions",
        "IoT & Smart Systems",
        "Physical Security & Surveillance",
      ],
      href: "/portfolio/high-availability-corporate-server-room-and-datacenter-core",
    },
  ] satisfies readonly DemoProjectItem[],

  processStages: [
    {
      step: "01",
      title: "Discovery",
      description:
        "Audit business goals, existing software, site conditions, network capacity, and operational constraints.",
    },
    {
      step: "02",
      title: "Planning",
      description:
        "Define architecture blueprints, bill of materials, security boundaries, milestones, and acceptance criteria.",
    },
    {
      step: "03",
      title: "Engineering",
      description:
        "Build typed software modules, calibrate AI pipelines, stage servers/switches, and prepare IoT gateways.",
    },
    {
      step: "04",
      title: "Implementation",
      description:
        "Deploy, integrate across layers, execute load/failover QA, and complete structured site commissioning.",
    },
    {
      step: "05",
      title: "Support",
      description:
        "Deliver as-built documentation, team onboarding, and structured ongoing support where scoped.",
    },
  ] satisfies readonly ProcessStage[],

  integratedApproach: {
    eyebrow: "Architectural Advantage",
    title: "Why an Integrated Stack Outperforms Disconnected Vendors",
    description:
      "When software, AI, IoT, IT infrastructure, and physical security are built by separate contractors, enterprises inherit incompatible protocols, blind spots, and finger-pointing during incidents. GENZ DIGITAL designs every layer to speak the same architectural language.",
    layers: [
      {
        code: "LAYER 01",
        title: "Software & AI Intelligence",
        elements: "Executive dashboards, workflow portals, computer vision & alerting logic",
        role: "Turns raw facility and business events into actionable decisions.",
      },
      {
        code: "LAYER 02",
        title: "IoT & Smart Automation",
        elements: "Environmental sensors, energy meters, BMS controllers & edge gateways",
        role: "Automates physical environments and streams live operational telemetry.",
      },
      {
        code: "LAYER 03",
        title: "Physical Security & Surveillance",
        elements: "IP CCTV cameras, biometric access control, turnstiles & gate barriers",
        role: "Protects facilities and feeds structured entry and visual events upward.",
      },
      {
        code: "LAYER 04",
        title: "IT Infrastructure & Data Center",
        elements: "Fiber backbone, managed switches, virtualized servers, UPS & cooling",
        role: "Provides the resilient compute, bandwidth, and uptime foundation.",
      },
      {
        code: "CROSS-CUTTING",
        title: "Unified Systems Architecture & Governance",
        elements: "VLAN segmentation, encrypted transport, role-based access & documentation",
        role: "Keeps every application, server rack, camera, and sensor cleanly integrated across all layers.",
      },
    ] satisfies readonly IntegratedLayer[],
    scenarioTitle: "How It Works Together in Practice",
    scenarioDescription:
      "Consider an enterprise headquarters or manufacturing campus: fiber networking and redundant servers (Infrastructure) carry isolated streams from IP cameras and biometric gates (Physical Security) alongside power and temperature sensors (IoT). AI analytics detect anomalies in real time and surface unified alerts inside a custom operations web portal (Software & AI) — all engineered to interoperate on clean, segmented network topologies.",
  },

  insights: [
    {
      slug: "unified-software-and-infrastructure-architecture",
      category: "Software & Architecture",
      readingTime: "6 min read",
      title:
        "Why Enterprise Digital Transformation Fails When Software and Infrastructure Are Planned Separately",
      excerpt:
        "How aligning application architecture, structured networking, and VLAN boundaries during discovery prevents costly rework.",
      image: {
        src: "/images/solutions/solution-software-engineering.webp",
        alt: "Enterprise software platform and infrastructure architecture visualization",
      },
      href: "/blog/unified-software-and-infrastructure-architecture",
    },
    {
      slug: "ai-video-analytics-on-enterprise-cctv",
      category: "AI & Surveillance",
      readingTime: "5 min read",
      title:
        "Practical Computer Vision: Adding AI Video Analytics to Commercial & Industrial CCTV Networks",
      excerpt:
        "Evaluating camera placement, edge versus server inference, storage sizing, and bandwidth for reliable video analytics.",
      image: {
        src: "/images/solutions/solution-physical-security.webp",
        alt: "Enterprise IP CCTV control room with AI video analytics overlays",
      },
      href: "/blog/ai-video-analytics-on-enterprise-cctv",
    },
    {
      slug: "designing-resilient-sme-and-enterprise-server-rooms",
      category: "Data Centers",
      readingTime: "7 min read",
      title:
        "Core Principles for Resilient On-Premise Server Rooms and Data Center Readiness in Bangladesh",
      excerpt:
        "Power continuity, thermal management, structured cabling discipline, and environmental telemetry for critical facilities.",
      image: {
        src: "/images/solutions/solution-data-center.webp",
        alt: "Resilient enterprise server room and high-availability data center corridor",
      },
      href: "/blog/designing-resilient-sme-and-enterprise-server-rooms",
    },
  ] satisfies readonly InsightArticlePreview[],

  faqs: [
    {
      question: "What types of organizations does GENZ DIGITAL work with?",
      answer:
        "GENZ DIGITAL serves startups, growing SMEs, large enterprises, industrial facilities, commercial buildings, institutions, and international organizations seeking reliable software engineering, AI automation, IT infrastructure, physical security, and IoT solutions.",
    },
    {
      question:
        "Can we engage GENZ DIGITAL for a single service, or only for integrated multi-division projects?",
      answer:
        "Both options are supported. Many clients engage a single division — such as custom software development, a data center upgrade, or a customized CCTV and access control deployment — while others use our cross-disciplinary team to deliver connected digital and physical systems under one roadmap.",
    },
    {
      question:
        "How does GENZ DIGITAL handle both Bangladesh-based and international projects?",
      answer:
        "For software engineering, AI automation, and cloud architecture, we collaborate remotely with clients worldwide using structured milestones and transparent documentation. For physical infrastructure, data centers, surveillance, access control, and IoT hardware deployments, we execute on-site engineering and integration across Bangladesh.",
    },
    {
      question:
        "Do you integrate with our existing software, servers, or CCTV infrastructure?",
      answer:
        "Yes. During the Discovery and Planning phases, our engineers audit your existing applications, network equipment, or ONVIF-compliant surveillance hardware to determine what can be cleanly modernized or integrated without unnecessary rip-and-replace costs.",
    },
    {
      question:
        "How do you approach data protection and confidentiality during engagements?",
      answer:
        "Clean architecture practices — including network segmentation, least-privilege access design, encrypted data transport, and controlled configurations — are built into our software and infrastructure implementations. Confidentiality agreements and controlled access protocols are followed throughout discovery and delivery.",
    },
    {
      question:
        "Do you provide ongoing technical support after deployment?",
      answer:
        "Ongoing technical support, preventive maintenance, and system evolution are available where included in an agreed post-deployment support scope or service agreement tailored to the deployed solution.",
    },
  ] satisfies readonly FaqItem[],

  finalCta: {
    eyebrow: "Start a Technical Conversation",
    title: "Ready to Scope Your Next Software, AI, or Infrastructure Project?",
    description:
      "Share your operational goals, architectural challenges, or facility requirements with our engineering team for a focused, no-obligation technical consultation.",
    primaryCta: {
      label: "Get a Free Consultation",
      href: "/contact",
    },
    secondaryCta: {
      label: "Explore All Services",
      href: "/services",
    },
  },
} as const;
