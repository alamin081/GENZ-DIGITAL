import type { ServiceSlug } from "@/types";

export interface HeroSlideItem {
  readonly id: string;
  readonly eyebrow: string;
  readonly headline: string;
  readonly highlightWord?: string;
  readonly description: string;
  readonly ctaLabel: string;
  readonly ctaHref: string;
  readonly image: { readonly src: string; readonly alt: string };
}

export interface FeaturedSolutionItem {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly focus: string;
  readonly href: string;
  readonly icon:
    | "code-2"
    | "workflow"
    | "server"
    | "cctv"
    | "scan-eye"
    | "fingerprint"
    | "cpu"
    | "shield-check";
}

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
    src: "/images/homepage/division-software.webp",
    alt: "Software engineers developing enterprise web and backend systems on dual monitors",
  },
  "ai-intelligent-automation": {
    src: "/images/homepage/division-ai.webp",
    alt: "Applied artificial intelligence and optical workflow automation visual",
  },
  "it-infrastructure-networking": {
    src: "/images/homepage/hero-infrastructure-real.webp",
    alt: "Structured Cat6A enterprise network cabling, fiber uplinks, and managed switching rack",
  },
  "data-center-infrastructure": {
    src: "/images/homepage/division-datacenter.webp",
    alt: "Modern high-availability enterprise data center server racks with structured fiber cabling",
  },
  "physical-security-surveillance": {
    src: "/images/homepage/division-security.webp",
    alt: "Enterprise IP CCTV surveillance camera mounted on a modern architectural building",
  },
  "iot-smart-automation": {
    src: "/images/homepage/division-iot.webp",
    alt: "Close-up of an industrial IoT microchip processor and smart automation circuit board",
  },
};

export const homepageContent = {
  hero: {
    eyebrow: "Technology Engineering & Systems Integration — Bangladesh",
    headline:
      "Software, AI, and Mission-Critical Infrastructure Engineered as One System.",
    description:
      "GENZ DIGITAL partners with startups, SMEs, industrial enterprises, and international organizations to design and deliver custom software, applied AI, IT infrastructure and networking, data centers, physical security and surveillance, and IoT smart systems.",
    primaryCta: {
      label: "Get a Free Consultation",
      href: "/contact",
    },
    secondaryCta: {
      label: "Explore Our Solutions",
      href: "#core-divisions",
    },
    image: {
      src: "/images/homepage/hero-systems.jpg",
      alt: "GENZ DIGITAL integrated software, AI, and enterprise data center infrastructure visualization",
    },
    scopeHighlights: [
      "Custom Software & Applied AI",
      "IT Infrastructure & Networking",
      "Data Centers & Resilient Compute",
      "Physical Security, CCTV & IoT Systems",
    ],
    slides: [
      {
        id: "software-engineering",
        eyebrow: "Software Engineering",
        headline: "Enterprise Software Engineered to Scale with Your Business.",
        highlightWord: "Software",
        description:
          "Custom web, mobile, and API platforms built with clean architecture, rigorous testing, and long-term maintainability.",
        ctaLabel: "Explore Software Development",
        ctaHref: "/services/software-engineering",
        image: {
          src: "/images/homepage/hero-software-real.webp",
          alt: "Real close-up photograph of clean software engineering code on a dark laptop display",
        },
      },
      {
        id: "ai-automation",
        eyebrow: "AI & Intelligent Automation",
        headline: "Applied AI & Intelligent Automation for Real Operations.",
        highlightWord: "AI",
        description:
          "Production AI workflows, computer vision, and process automation engineered around verifiable business logic.",
        ctaLabel: "Explore AI Solutions",
        ctaHref: "/services/ai-intelligent-automation",
        image: {
          src: "/images/homepage/hero-ai.webp",
          alt: "Next-generation AI compute core with glowing blue optical neural pathways",
        },
      },
      {
        id: "it-infrastructure",
        eyebrow: "IT Infrastructure & Data Center",
        headline: "Enterprise IT Infrastructure Built for Continuous Uptime.",
        highlightWord: "Infrastructure",
        description:
          "Structured Cat6A and fiber-optic networks, managed switching, VLAN segmentation, and proactive infrastructure monitoring.",
        ctaLabel: "Explore IT & Networking",
        ctaHref: "/services/it-infrastructure-networking",
        image: {
          src: "/images/homepage/hero-infrastructure-real.webp",
          alt: "Real photograph of structured enterprise Cat6A network cabling and numbered server rack patch panel",
        },
      },
      {
        id: "data-center-infrastructure",
        eyebrow: "Data Center & Infrastructure Solutions",
        headline: "High-Availability Data Centers & Hybrid Cloud Foundations.",
        description:
          "Turnkey server rooms, redundant compute and storage clusters, precision cooling, and hybrid cloud architectures.",
        ctaLabel: "Explore Data Center Solutions",
        ctaHref: "/services/data-center-infrastructure",
        image: {
          src: "/images/homepage/division-datacenter.webp",
          alt: "Modern high-availability enterprise data center server racks with structured fiber cabling",
        },
      },
      {
        id: "physical-security-surveillance",
        eyebrow: "Physical Security & Surveillance",
        headline: "Intelligent CCTV & Access Control for Modern Facilities.",
        highlightWord: "CCTV",
        description:
          "Site-engineered IP surveillance, AI video analytics, biometric access control, and centralized command monitoring.",
        ctaLabel: "Explore Security Systems",
        ctaHref: "/services/physical-security-surveillance",
        image: {
          src: "/images/homepage/hero-security-cctv.webp",
          alt: "Enterprise IP bullet and dome CCTV surveillance cameras mounted on a modern corporate glass facade",
        },
      },
      {
        id: "iot-smart-automation",
        eyebrow: "IoT & Smart Automation",
        headline: "Connected IoT & Smart Automation Built for Scale.",
        highlightWord: "IoT",
        description:
          "Industrial telemetry, smart building BMS controls, environmental sensors, and real-time energy dashboards across sites.",
        ctaLabel: "Explore IoT Systems",
        ctaHref: "/services/iot-smart-automation",
        image: {
          src: "/images/homepage/hero-iot-real.webp",
          alt: "Real photograph of an engineer assembling a precision blue embedded IoT circuit board and microchip",
        },
      },
    ] satisfies readonly HeroSlideItem[],
  },

  introduction: {
    eyebrow: "About GENZ DIGITAL",
    title:
      "Built for organizations that need software precision and physical infrastructure reliability.",
    paragraphs: [
      "GENZ DIGITAL is a digital-focused company established to help businesses build, improve, and grow their digital presence through modern technology and creative digital solutions. Modern organizations rarely face purely digital or purely physical challenges — they depend on custom software and AI workflows running on resilient networks, servers, sensors, and security systems.",
      "Based in Bangladesh and built to serve local and international clients, GENZ DIGITAL brings six specialized engineering divisions under one accountable technical roof — eliminating handoff gaps between application developers, network and data center architects, and physical security integrators.",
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

  featuredSolutions: [
    {
      id: "custom-software",
      title: "Custom Software Development",
      summary:
        "Tailored web portals, enterprise operations platforms, mobile applications, and resilient API ecosystems built for maintainability.",
      focus: "Web, Mobile & Cloud Platforms",
      href: "/services#service-custom-software-development",
      icon: "code-2",
    },
    {
      id: "ai-automation",
      title: "AI Automation",
      summary:
        "Document processing, intelligent workflow orchestration, and LLM-powered internal tools designed around verifiable business logic.",
      focus: "Applied AI & Process Automation",
      href: "/services#service-ai-automation",
      icon: "workflow",
    },
    {
      id: "data-center-solutions",
      title: "Data Center Solutions",
      summary:
        "Structured cabling, high-availability server architecture, virtualization, precision cooling, and power continuity for enterprise facilities.",
      focus: "Core Compute & Power Redundancy",
      href: "/services#service-data-center-design-implementation",
      icon: "server",
    },
    {
      id: "customized-cctv",
      title: "Customized CCTV Systems",
      summary:
        "Site-engineered IP camera coverage, resilient NVR/VMS storage topologies, and centralized monitoring rooms tailored to facility layouts.",
      focus: "Enterprise IP Video Surveillance",
      href: "/services#service-customized-cctv-solutions",
      icon: "cctv",
    },
    {
      id: "ai-video-analytics",
      title: "AI-Powered Video Analytics",
      summary:
        "Real-time perimeter intrusion alerts, ANPR vehicle recognition, occupancy insights, and automated safety compliance monitoring.",
      focus: "Edge & Server Computer Vision",
      href: "/services#service-ai-powered-video-analytics",
      icon: "scan-eye",
    },
    {
      id: "access-control",
      title: "Access Control Systems",
      summary:
        "Biometric terminals, RFID credentials, turnstile barriers, visitor management, and auditable zone-level physical access policies.",
      focus: "Biometric, RFID & Gate Control",
      href: "/services#service-access-control-systems",
      icon: "fingerprint",
    },
    {
      id: "iot-automation",
      title: "IoT Automation",
      summary:
        "Industrial telemetry, smart HVAC and lighting automation, environmental sensors, and real-time energy dashboards across sites.",
      focus: "Smart Buildings & Industrial Telemetry",
      href: "/services#service-iot-solutions",
      icon: "cpu",
    },
    {
      id: "network-infrastructure",
      title: "Enterprise Network Infrastructure",
      summary:
        "Structured Cat6A and optical fiber backbones, redundant L2/L3 switching, segmented VLANs, and high-density campus wireless engineering.",
      focus: "Structured Cabling & Core Networking",
      href: "/services/network-infrastructure",
      icon: "server",
    },
  ] satisfies readonly FeaturedSolutionItem[],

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
      title: "Corporate & Commercial",
      summary:
        "Enterprise software, structured office networks, smart meeting environments, and biometric access control.",
      focusAreas: "Enterprise IT, Access & BMS",
      href: "/services#service-custom-software-development",
      icon: "building-2",
    },
    {
      title: "Manufacturing",
      summary:
        "Factory floor telemetry, production software, perimeter CCTV, safety video analytics, and industrial networking.",
      focusAreas: "Industrial IoT, Vision & OT Security",
      href: "/services#service-iot-solutions",
      icon: "factory",
    },
    {
      title: "Education",
      summary:
        "Campus-wide connectivity, digital administration portals, smart classrooms, and centralized campus surveillance.",
      focusAreas: "Campus Networks & Digital Portals",
      href: "/services#service-network-infrastructure",
      icon: "graduation-cap",
    },
    {
      title: "Healthcare",
      summary:
        "High-availability infrastructure, secure clinical portals, environmental monitoring, and controlled facility access.",
      focusAreas: "Resilient IT & Controlled Zones",
      href: "/services#service-it-infrastructure-solutions",
      icon: "heart-pulse",
    },
    {
      title: "Retail & Shopping Centers",
      summary:
        "Multi-branch software, intelligent video analytics, parking and gate management, and resilient point-of-sale networks.",
      focusAreas: "Video Analytics & Branch IT",
      href: "/services#service-intelligent-video-analytics",
      icon: "shopping-bag",
    },
    {
      title: "Banking & Financial Services",
      summary:
        "Hardened network architecture, data center resilience, structured infrastructure, and enterprise physical access integration.",
      focusAreas: "Data Centers, Networks & Access",
      href: "/services#service-data-center-design-implementation",
      icon: "landmark",
    },
    {
      title: "Government & Public Infrastructure",
      summary:
        "Large-scale surveillance command centers, secure data infrastructure, digital service portals, and resilient campus networks.",
      focusAreas: "Command Centers & Public Systems",
      href: "/services#service-customized-cctv-solutions",
      icon: "building",
    },
    {
      title: "Smart Buildings",
      summary:
        "Unified BMS automation, energy and air-quality telemetry, IP intercoms, turnstiles, and centralized facility dashboards.",
      focusAreas: "IoT BMS, Energy & Security",
      href: "/services#service-smart-building-automation",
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
      category: "Physical Security, IoT & Edge Protocols",
      subtitle: "Surveillance standards, access controllers, and building telemetry gateways",
      items: [
        "ONVIF IP Surveillance",
        "Enterprise VMS Platforms",
        "Biometric & RFID Controllers",
        "ANPR Gate Integration",
        "MQTT & Modbus",
        "BACnet / BMS Gateways",
        "VLAN & Network Segmentation",
        "Edge Gateway Telemetry",
      ],
    },
  ] satisfies readonly TechnologyGroup[],

  demoProjects: [
    {
      slug: "unified-industrial-facility-intelligence",
      title: "Unified Industrial Surveillance, Access & Telemetry Architecture",
      sector: "Manufacturing & Industrial",
      summary:
        "A reference deployment blueprint uniting perimeter IP CCTV with edge video analytics, biometric shift-gate access control, and real-time power and environmental IoT monitoring inside one operator dashboard.",
      architectureHighlights: [
        "Segmented OT/IT fiber backbone with dedicated security VLAN",
        "Biometric turnstiles synced with workforce operations software",
        "Automated perimeter & safety-zone alerting to central command room",
      ],
      divisions: [
        "Physical Security & Surveillance",
        "IoT & Smart Automation",
        "Software Engineering",
      ],
      href: "/portfolio/centralized-industrial-perimeter-cctv-and-command-room",
    },
    {
      slug: "enterprise-ai-workflow-portal",
      title: "Enterprise Operations Portal & AI Document Automation Suite",
      sector: "Corporate & Financial Operations",
      summary:
        "A demonstration platform combining a role-based Next.js enterprise portal with structured AI document extraction, human-in-the-loop review queues, and complete audit trails.",
      architectureHighlights: [
        "Strict TypeScript web platform with granular role permissions",
        "Deterministic validation layer over AI document extraction",
        "Containerized deployment ready for on-premise or private cloud",
      ],
      divisions: [
        "Software Engineering",
        "AI & Intelligent Automation",
        "IT Infrastructure & Data Center",
      ],
      href: "/portfolio/ai-document-extraction-and-approval-pipeline",
    },
    {
      slug: "high-availability-corporate-datacenter-bms",
      title: "High-Availability Corporate Data Center & Smart Building Core",
      sector: "Commercial Headquarters",
      summary:
        "A reference infrastructure architecture pairing redundant server racks, structured fiber distribution, precision cooling telemetry, and smart HVAC/lighting automation under disciplined network governance.",
      architectureHighlights: [
        "Redundant power, cooling, and core switching architecture",
        "Continuous rack temperature, humidity, and energy telemetry",
        "Isolated management VLANs and structured failover controls",
      ],
      divisions: [
        "IT Infrastructure & Data Center",
        "IoT & Smart Automation",
        "Software Engineering",
      ],
      href: "/portfolio/high-availability-corporate-server-room-and-datacenter-core",
    },
  ] satisfies readonly DemoProjectItem[],

  processStages: [
    {
      step: "01",
      title: "Discovery",
      description:
        "Assess business objectives, existing infrastructure, facility conditions, and compliance or operational constraints.",
    },
    {
      step: "02",
      title: "Planning",
      description:
        "Define technical scope, bill of materials or architecture roadmap, security boundaries, milestones, and acceptance criteria.",
    },
    {
      step: "03",
      title: "Design",
      description:
        "Produce UX flows, system schemas, network topologies, rack elevations, camera coverage maps, and integration specs.",
    },
    {
      step: "04",
      title: "Development",
      description:
        "Build clean software modules, configure AI models, stage servers and network hardware, and prepare edge/IoT firmware.",
    },
    {
      step: "05",
      title: "Integration",
      description:
        "Connect software platforms, AI pipelines, physical security controllers, IoT gateways, and core infrastructure into one cohesive system.",
    },
    {
      step: "06",
      title: "Testing",
      description:
        "Execute functional QA, load and failover validation, physical coverage verification, and security posture checks.",
    },
    {
      step: "07",
      title: "Deployment",
      description:
        "Roll out smoothly into production with handover documentation, team onboarding, and agreed post-deployment support where scoped.",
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
        elements: "Cross-division systems integration, VLAN segmentation, documentation & operational handover",
        role: "Aligns every digital application, server rack, camera, and sensor under one maintainable blueprint.",
      },
    ] satisfies readonly IntegratedLayer[],
    scenarioTitle: "How It Works Together in Practice",
    scenarioDescription:
      "Consider an enterprise headquarters or manufacturing campus: fiber networking and redundant servers (Infrastructure) carry isolated streams from IP cameras and biometric gates (Physical Security) alongside power and temperature sensors (IoT). AI analytics detect anomalies in real time and surface unified alerts inside a custom operations web portal (Software & AI) — all planned cleanly under unified architecture governance.",
  },

  insights: [
    {
      slug: "unified-software-and-infrastructure-architecture",
      category: "Architecture",
      readingTime: "6 min read",
      title:
        "Why Enterprise Digital Transformation Fails When Software and Infrastructure Are Planned Separately",
      excerpt:
        "How aligning application architecture, structured networking, and security boundaries during discovery prevents costly rework after deployment.",
      href: "/blog/unified-software-and-infrastructure-architecture",
    },
    {
      slug: "ai-video-analytics-on-enterprise-cctv",
      category: "AI & Security",
      readingTime: "5 min read",
      title:
        "Practical Computer Vision: Adding AI Video Analytics to Commercial & Industrial CCTV Networks",
      excerpt:
        "Evaluating camera placement, edge versus server inference, storage sizing, and bandwidth requirements for reliable video analytics.",
      href: "/blog/ai-video-analytics-on-enterprise-cctv",
    },
    {
      slug: "designing-resilient-sme-and-enterprise-server-rooms",
      category: "Data Centers",
      readingTime: "7 min read",
      title:
        "Core Principles for Resilient On-Premise Server Rooms and Data Center Readiness in Bangladesh",
      excerpt:
        "Power continuity, thermal management, structured cabling discipline, and environmental telemetry essentials for mission-critical facilities.",
      href: "/blog/designing-resilient-sme-and-enterprise-server-rooms",
    },
  ] satisfies readonly InsightArticlePreview[],

  faqs: [
    {
      question: "What types of organizations does GENZ DIGITAL work with?",
      answer:
        "GENZ DIGITAL serves startups, growing SMEs, large enterprises, industrial facilities, commercial buildings, institutions, and international organizations seeking reliable software engineering, AI automation, IT infrastructure and networking, data centers, physical security, and IoT smart systems.",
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
        "For software engineering, AI automation, and cloud architecture, we collaborate remotely with clients worldwide using structured milestones and transparent documentation. For physical infrastructure, networking, data centers, surveillance, access control, and IoT hardware deployments, we execute on-site engineering and integration across Bangladesh.",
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
        "Disciplined access control, encrypted data transport, segmented networking, and confidentiality agreements are built into every engagement from discovery through handover.",
    },
    {
      question:
        "Do you provide ongoing technical support after deployment?",
      answer:
        "Ongoing technical support, preventive maintenance, and system evolution are available where included in an agreed post-deployment support scope or service agreement tailored to the deployed solution.",
    },
  ] satisfies readonly FaqItem[],

  finalCta: {
    titleLine1: "Feeling Stuck?",
    titleLine2: "Reach Out",
    description:
      "Whatever your need is, our engineering solutions are geared to serve you anywhere and anytime.",
    primaryCta: {
      label: "Start Chatting Now",
    },
    secondaryCta: {
      label: "Call Now",
    },
  },
} as const;
