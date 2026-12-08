import { approvedCompanyCapabilities } from "@/config/capabilities";
import { siteConfig } from "@/config/site";

export interface EditableCompanyFact {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly isPlaceholder: boolean;
  readonly guidance: string;
}

export interface EditorialPrinciple {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface InnovationPillar {
  readonly tag: string;
  readonly title: string;
  readonly description: string;
}

export interface AboutProcessStage {
  readonly step: string;
  readonly title: string;
  readonly deliverable: string;
  readonly description: string;
}

export interface CapabilityDomainBlock {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly href: string;
  readonly linkLabel: string;
  readonly items: readonly string[];
}

/**
 * Editable Corporate Profile Fields
 * ---------------------------------
 * Replace placeholder values below once verified company facts are finalized.
 * Unprovided details (founding year, headcount, office address, leadership,
 * registration, and company milestones) are intentionally marked as placeholders.
 */
export const editableCompanyProfileFacts: readonly EditableCompanyFact[] = [
  {
    id: "company-name",
    label: "Company Name",
    value: siteConfig.name,
    isPlaceholder: false,
    guidance: "Approved brand name.",
  },
  {
    id: "base-region",
    label: "Primary Operating Base",
    value: "Bangladesh (On-Site Engineering & Global Remote Software Delivery)",
    isPlaceholder: false,
    guidance: "Approved geographic positioning.",
  },
  {
    id: "founding-year",
    label: "Founded",
    value: "[Placeholder — Insert Verified Founding Year]",
    isPlaceholder: true,
    guidance: "Update with official incorporation or founding year.",
  },
  {
    id: "team-size",
    label: "Engineering & Operations Team",
    value: "[Placeholder — Insert Verified Team Size / Structure]",
    isPlaceholder: true,
    guidance: "Update with verified employee or specialist count.",
  },
  {
    id: "office-locations",
    label: "Office Location(s)",
    value: siteConfig.contactPlaceholders.officePlaceholder,
    isPlaceholder: true,
    guidance: "Update with verified office street address(es) in Bangladesh.",
  },
  {
    id: "leadership-governance",
    label: "Leadership & Legal Profile",
    value: "[Placeholder — Insert Leadership Bios & Registration Info]",
    isPlaceholder: true,
    guidance: "Update with verified executive leadership and trade registration.",
  },
  {
    id: "company-milestones",
    label: "Company History & Milestones",
    value: "[Placeholder — Insert Verified Key Milestones]",
    isPlaceholder: true,
    guidance: "Add dated company milestones only when verified.",
  },
  {
    id: "credentials",
    label: "Verified Accreditations",
    value: "[Placeholder — Add Official Accreditations or Memberships Only]",
    isPlaceholder: true,
    guidance: "Do not display unverified certifications or partner tiers.",
  },
] as const;

export const aboutPageContent = {
  seo: {
    title: "About Us — Multidisciplinary Technology Engineering in Bangladesh",
    description:
      "GENZ DIGITAL is a Bangladesh-based technology engineering company uniting software, AI automation, IT infrastructure, data centers, security, IoT, and cybersecurity.",
    keywords: [
      "About GENZ DIGITAL",
      "Bangladesh technology engineering company",
      "enterprise software and infrastructure engineering Bangladesh",
      "AI automation and computer vision company Bangladesh",
      "data center and physical security integration Bangladesh",
      "IoT and cybersecurity consultancy Bangladesh",
    ],
  },

  hero: {
    eyebrow: "About GENZ DIGITAL • Bangladesh Technology Engineering",
    h1: "Multidisciplinary Technology Engineering Built for Organizations That Cannot Afford Fragmented Systems.",
    description:
      "GENZ DIGITAL is a Bangladesh-based technology engineering company working across custom software, AI and intelligent automation, IT infrastructure, data center solutions, intelligent physical security, IoT, and cybersecurity.",
    primaryCta: {
      label: "Get a Free Consultation",
      href: "/contact",
    },
    secondaryCta: {
      label: "Explore Our Services",
      href: "/services",
    },
    visual: {
      src: "/images/homepage/hero-systems.jpg",
      alt: "Abstract architectural visualization of GENZ DIGITAL integrated software, AI, infrastructure, and security engineering layers",
      captionTitle: "Integrated Digital & Physical Systems Architecture",
      captionSubtitle:
        "Software • AI • Infrastructure • Security • IoT • Cybersecurity",
    },
    structuralHighlights: [
      { label: "Core Divisions", value: "06" },
      { label: "Specialized Services", value: "38" },
      { label: "Target Sectors", value: "08" },
      { label: "Engineering Base", value: "Bangladesh" },
    ],
  },

  introduction: {
    eyebrow: "Company Introduction",
    title:
      "One Engineering Organization Bridging Software Code and Physical Infrastructure",
    paragraphs: [
      "Modern organizations rarely struggle because of a single isolated tool. They struggle because their business software, AI workflows, network backbones, server rooms, surveillance systems, and facility sensors are planned and delivered by disconnected vendors who never speak the same technical language.",
      "GENZ DIGITAL was structured to solve that divide. Based in Bangladesh, we bring software engineers, applied AI specialists, network and data center architects, physical security integrators, IoT engineers, and cybersecurity advisors together under unified architectural standards.",
      "Whether a startup needs a resilient web platform, an industrial group needs factory-floor IoT and fiber connectivity, a healthcare campus needs controlled facility access and high-availability servers, or an international business needs custom software engineering and technical consultancy — we design every system around real operational constraints.",
    ],
    visual: {
      src: "/images/services/infra-enterprise.jpg",
      alt: "Enterprise IT infrastructure racks and structured cabling engineered for operational reliability",
      caption:
        "Disciplined engineering spans both production codebases and physical infrastructure layers.",
    },
    profileCard: {
      badge: "Editable Corporate Profile",
      title: "Verified Positioning & Editable Company Facts",
      notice:
        "Fields marked as placeholders have not yet been supplied and can be updated centrally in src/content/about/index.ts without changing page layout.",
    },
  },

  purpose: {
    eyebrow: "Our Purpose",
    title: "Why GENZ DIGITAL Exists",
    statement:
      "To help organizations replace fragmented, vendor-locked IT patches with cohesive, secure, and maintainable technology systems engineered for real-world operations.",
    pillars: [
      {
        number: "01",
        title: "Eliminate Integration Friction",
        description:
          "Software platforms, cameras, biometric controllers, IoT gateways, and core switches should share clear APIs, segmented networks, and documented ownership rather than brittle workarounds.",
      },
      {
        number: "02",
        title: "Bring Engineering Rigor to Every Layer",
        description:
          "From TypeScript schemas and PostgreSQL indexing to structured fiber pathways, UPS power budgets, and NVR storage math — discipline in the fundamentals determines long-term uptime.",
      },
      {
        number: "03",
        title: "Build for Long-Term Institutional Ownership",
        description:
          "Clients deserve open standards, clean documentation, and transparent handover so their internal teams remain in control of their digital and physical assets.",
      },
    ] satisfies readonly EditorialPrinciple[],
  },

  missionVision: {
    eyebrow: "Direction & Commitment",
    title: "Mission & Vision",
    description:
      "Clear engineering priorities guiding how we architect systems, advise leadership teams, and deliver across every engagement.",
    mission: {
      badge: "Our Mission",
      title:
        "Deliver practical, security-minded technology engineering that directly strengthens how organizations operate.",
      description:
        "We partner with startups, SMEs, enterprises, industrial operators, institutions, and international organizations to design, build, integrate, and govern software, AI, infrastructure, physical security, and IoT systems that solve real business bottlenecks without unnecessary complexity.",
      commitments: [
        "Scope every solution around verified operational requirements rather than generic templates.",
        "Embed network segmentation, access governance, and clear documentation into every build.",
        "Communicate technical trade-offs honestly — including costs, maintenance realities, and realistic system limits.",
      ],
    },
    vision: {
      badge: "Our Vision",
      title:
        "To be recognized as a benchmark Bangladesh-based engineering partner for unified digital and physical technology systems.",
      description:
        "We envision an enterprise and industrial landscape where organizations in Bangladesh and abroad operate on resilient infrastructure, responsible applied AI, transparent software platforms, and intelligent, privacy-respecting facilities engineered to international quality standards.",
      commitments: [
        "Raise the standard of full-stack systems integration across software, infrastructure, and edge hardware.",
        "Advance responsible, pilot-validated AI, computer vision, and IoT adoption across key regional industries.",
        "Cultivate enduring technical partnerships anchored in transparency, craft, and measurable utility.",
      ],
    },
  },

  divisionsIntro: {
    eyebrow: "Our Six Technology Divisions",
    title: "Six Specialized Practices Operating Under One Roof",
    description:
      "Engage a single division for a targeted initiative or combine multiple practices under one architectural roadmap. Every division links directly to its full service catalog.",
  },

  philosophy: {
    eyebrow: "Our Engineering Philosophy",
    title: "Six Principles That Govern Every Line of Code and Every Cable Run",
    description:
      "Technology trends evolve quickly, but reliable engineering rests on durable architectural fundamentals.",
    principles: [
      {
        number: "01",
        title: "Systems Thinking Over Silos",
        description:
          "We evaluate how software workloads impact server capacity, how IP cameras and IoT devices affect network traffic, and how physical entry policies align with software roles before implementation starts.",
      },
      {
        number: "02",
        title: "Open Standards & Zero Artificial Lock-In",
        description:
          "We standardize on widely supported open technologies — TypeScript, Next.js, Python, Go, PostgreSQL, Linux, ONVIF, MQTT, and Modbus — so your organization retains long-term freedom.",
      },
      {
        number: "03",
        title: "Security by Architecture",
        description:
          "Least-privilege access, encrypted communications, VLAN and DMZ segmentation, and hardened configurations are designed into initial blueprints rather than added after an incident.",
      },
      {
        number: "04",
        title: "Calibrated Pragmatism",
        description:
          "We avoid over-engineering for buzzwords. A well-indexed PostgreSQL database or a cleanly segmented local server often outperforms fragile, over-complicated stacks in real operations.",
      },
      {
        number: "05",
        title: "Respect for Physical Environments",
        description:
          "Real-world sites involve voltage fluctuations, ambient humidity, electromagnetic noise, lighting changes, and multi-shift human workflows. Our physical designs account for site conditions first.",
      },
      {
        number: "06",
        title: "Documentation as a Core Deliverable",
        description:
          "Clean source repositories, architecture diagrams, rack elevations, IP/VLAN registries, and operational runbooks are treated as essential outputs of every completed engagement.",
      },
    ] satisfies readonly EditorialPrinciple[],
  },

  innovation: {
    eyebrow: "Our Approach to Innovation",
    title: "Practical, Pilot-Validated Innovation — Never Hype",
    description:
      "Applying AI, computer vision, and IoT inside live businesses requires discipline. We treat emerging technology as an engineering tool that must prove clear operational value before full-scale commitment.",
    visual: {
      src: "/images/homepage/division-ai.jpg",
      alt: "Applied AI, neural pipeline architecture, and computer vision system visualization",
      captionTitle: "Responsible Applied Intelligence",
      captionSubtitle:
        "Pilot Validation • Human-in-the-Loop Controls • Privacy-Conscious Design",
    },
    pillars: [
      {
        tag: "Validation First",
        title: "Controlled Pilots Before Plant-Wide or Enterprise Rollout",
        description:
          "For computer vision, AI document pipelines, or industrial telemetry, we validate accuracy against real site lighting, real document samples, and actual operating noise before scaling.",
      },
      {
        tag: "Human Oversight",
        title: "Deterministic Guardrails & Human-in-the-Loop Workflows",
        description:
          "AI assistants and automation pipelines are paired with validation schemas, confidence thresholds, audit trails, and clear operator review queues for business-critical decisions.",
      },
      {
        tag: "Privacy & Governance",
        title: "Proportionate, Lawful & Privacy-Conscious Deployments",
        description:
          "Across video analytics, surveillance, and biometric access systems, we support on-premise processing, privacy-zone masking, data minimization, alternative credentials, and strict retention policies.",
      },
      {
        tag: "Incremental Evolution",
        title: "Modernizing Around Existing Investments",
        description:
          "Wherever existing ONVIF cameras, enterprise ERPs, or server infrastructure remain sound, we engineer clean API bridges and phased upgrades instead of pushing unnecessary rip-and-replace budgets.",
      },
    ] satisfies readonly InnovationPillar[],
  },

  process: {
    eyebrow: "Our Solution Development Process",
    title: "Seven Disciplined Stages from Technical Discovery to Handover",
    description:
      "Every software build, AI workflow, infrastructure deployment, and security integration follows a transparent, milestone-driven engineering sequence.",
    stages: [
      {
        step: "01",
        title: "Discovery & Site Audit",
        deliverable: "Requirements & Constraints Brief",
        description:
          "Evaluate business workflows, existing applications, network topology, physical site conditions, and governance boundaries.",
      },
      {
        step: "02",
        title: "Scoping & Planning",
        deliverable: "Technical Roadmap & Milestones",
        description:
          "Define exact scope, architecture trade-offs, bill of materials or sprint plan, security boundaries, and acceptance criteria.",
      },
      {
        step: "03",
        title: "Architecture & Design",
        deliverable: "Blueprints, UX & Schemas",
        description:
          "Produce UI/UX flows, data schemas, VLAN/network diagrams, rack layouts, camera coverage maps, and integration specifications.",
      },
      {
        step: "04",
        title: "Engineering & Staging",
        deliverable: "Tested Builds & Bench Staging",
        description:
          "Develop typed software modules, calibrate AI/vision pipelines, configure Linux/virtualized servers, and pre-stage edge hardware.",
      },
      {
        step: "05",
        title: "Cross-Layer Integration",
        deliverable: "Unified Connected System",
        description:
          "Connect web/mobile platforms, AI services, access controllers, surveillance storage, and IoT gateways across segmented networks.",
      },
      {
        step: "06",
        title: "Verification & Hardening",
        deliverable: "QA & Security Checklists",
        description:
          "Run functional QA, failover and load checks, sensor/camera verification, role-permission reviews, and configuration hardening.",
      },
      {
        step: "07",
        title: "Deployment & Handover",
        deliverable: "As-Built Docs & Team Onboarding",
        description:
          "Execute controlled production cutover with full documentation, staff training, and structured post-deployment support where scoped.",
      },
    ] satisfies readonly AboutProcessStage[],
  },

  whyChoose: {
    eyebrow: "Why Choose GENZ DIGITAL",
    title: "Built for Accountability Across Both Digital and Physical Technology",
    description:
      "Organizations work with GENZ DIGITAL when they want straightforward engineering expertise instead of sales promises or fragmented sub-contracting.",
    visual: {
      src: "/images/homepage/division-datacenter.jpg",
      alt: "Precision data center racks and structured high-availability infrastructure",
      caption:
        "Architecture, execution, and handover guided by clear engineering accountability.",
    },
    reasons: [
      {
        number: "01",
        title: "Unified Multidisciplinary Engineering",
        description:
          "Software developers, AI specialists, infrastructure engineers, security integrators, and IoT architects collaborate directly inside one team.",
      },
      {
        number: "02",
        title: "Tailored Architecture, Not Cookie-Cutter Packages",
        description:
          "Every software platform, server room, surveillance layout, and automation workflow is sized specifically to your site, budget, and operational reality.",
      },
      {
        number: "03",
        title: "Bangladesh On-Site Execution & Remote Global Delivery",
        description:
          "We deliver on-site infrastructure, data center, surveillance, and IoT engineering across Bangladesh alongside remote software, AI, and advisory delivery for international clients.",
      },
      {
        number: "04",
        title: "Vendor-Neutral Technical Advisory",
        description:
          "We recommend architectures and hardware categories based on openness, reliability, and total cost of ownership — not proprietary lock-in.",
      },
      {
        number: "05",
        title: "Honest, Responsible Engineering Language",
        description:
          "We never make exaggerated security guarantees, fabricate certifications, or overstate AI accuracy. Every capability is scoped transparently.",
      },
      {
        number: "06",
        title: "Structured Post-Deployment Continuity",
        description:
          "Clean documentation enables internal self-sufficiency, while optional agreed maintenance and technical support scopes keep mission-critical systems evolving smoothly.",
      },
    ] satisfies readonly EditorialPrinciple[],
  },

  capabilities: {
    eyebrow: "Our Technology Capabilities",
    title: "Approved Engineering Stack Across Six Technical Domains",
    description:
      "Every technology listed below reflects GENZ DIGITAL's active, approved engineering capabilities across code, applied AI, infrastructure, security, IoT, and governance.",
    domains: [
      {
        id: "software-web",
        title: "Software & Web Engineering",
        subtitle:
          "Custom business applications, corporate web platforms, APIs, and containerized runtime delivery.",
        href: "/services/software-development",
        linkLabel: "Explore Software Engineering",
        items: [
          ...approvedCompanyCapabilities.softwareAndWeb.languagesAndFrameworks,
          ...approvedCompanyCapabilities.softwareAndWeb.databasesAndCaching,
          ...approvedCompanyCapabilities.softwareAndWeb.apisAndArchitecture.slice(
            0,
            3,
          ),
          ...approvedCompanyCapabilities.softwareAndWeb.deliveryAndRuntime.slice(
            0,
            3,
          ),
        ],
      },
      {
        id: "mobile",
        title: "Mobile App Engineering",
        subtitle:
          "Android, iOS, and cross-platform mobile business applications with resilient API integration.",
        href: "/services/mobile-app-development",
        linkLabel: "Explore Mobile Development",
        items: [
          ...approvedCompanyCapabilities.mobile.platforms,
          ...approvedCompanyCapabilities.mobile.operationalCapabilities,
        ],
      },
      {
        id: "ai-vision",
        title: "AI, Automation & Computer Vision",
        subtitle:
          "Applied machine learning, workflow orchestration, visual inspection, and configurable video analytics.",
        href: "/services/ai-solutions",
        linkLabel: "Explore AI & Automation",
        items: [
          ...approvedCompanyCapabilities.aiAndVision.coreAiFrameworks,
          "Workflow Orchestration",
          "Document Extraction & OCR Pipelines",
          "OpenCV",
          "Edge Video Inference",
          "ONVIF / RTSP Video Streams",
        ],
      },
      {
        id: "infrastructure-datacenter",
        title: "IT Infrastructure, Networking & Cloud",
        subtitle:
          "Data centers, enterprise switching, optical fiber, virtualization, and hybrid cloud architecture.",
        href: "/services/it-infrastructure",
        linkLabel: "Explore IT Infrastructure",
        items: [
          ...approvedCompanyCapabilities.infrastructureAndDataCenter.enterpriseAndDataCenter.slice(
            0,
            4,
          ),
          ...approvedCompanyCapabilities.infrastructureAndDataCenter.networking.slice(
            0,
            4,
          ),
          "Hybrid On-Premise & Cloud Interconnects",
          "Centralized Infrastructure Monitoring",
        ],
      },
      {
        id: "physical-security",
        title: "Physical Security & Intelligent Surveillance",
        subtitle:
          "ONVIF IP CCTV, custom VMS dashboards, RFID/biometric access control, and lawful retention governance.",
        href: "/services/cctv-solutions",
        linkLabel: "Explore Physical Security",
        items: [
          ...approvedCompanyCapabilities.physicalSecurityAndSurveillance.surveillanceAndVms.slice(
            0,
            4,
          ),
          ...approvedCompanyCapabilities.physicalSecurityAndSurveillance.accessAndIdentity.slice(
            0,
            4,
          ),
          "Surveillance VLAN & Firewall Isolation",
        ],
      },
      {
        id: "iot-cybersecurity",
        title: "IoT, Smart Automation & Cybersecurity",
        subtitle:
          "Industrial telemetry, smart building controls, security architecture, and vendor-neutral IT consultancy.",
        href: "/services/iot-solutions",
        linkLabel: "Explore IoT & Cybersecurity",
        items: [
          ...approvedCompanyCapabilities.iotAndSmartAutomation.protocolsAndStandards.slice(
            0,
            3,
          ),
          "Linux-Based Industrial Edge Gateways",
          "OT / IT VLAN & Firewall Segmentation",
          ...approvedCompanyCapabilities.cybersecurityAndConsultancy.cybersecurityFocus.slice(
            0,
            4,
          ),
          "Vendor-Neutral Technology Planning",
        ],
      },
    ] satisfies readonly CapabilityDomainBlock[],
  },

  industries: {
    eyebrow: "Industries We Support",
    title: "Domain-Specific Engineering Across Eight Core Sectors",
    description:
      "Every sector carries distinct uptime, safety, compliance, and physical-environment demands. Explore our dedicated guides for each industry we serve.",
  },

  cta: {
    eyebrow: "Start a Technical Conversation",
    title: "Looking for an Engineering Partner Built for Long-Term Reliability?",
    description:
      "Whether you are scoping a custom software platform, planning a data center or network upgrade, integrating intelligent security and IoT, or seeking independent IT consultancy, let's discuss your requirements.",
    primaryLabel: "Get a Free Consultation",
    primaryHref: "/contact",
    secondaryLabel: "Explore Our Services",
    secondaryHref: "/services",
    tertiaryLabel: "Explore Industries We Serve",
    tertiaryHref: "/industries",
  },
} as const;
