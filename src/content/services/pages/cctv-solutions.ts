import type { PhysicalSecurityPageContent } from "@/components/services/security";

export const cctvSolutionsContent: PhysicalSecurityPageContent = {
  slug: "cctv-solutions",
  canonicalPath: "/services/cctv-solutions",
  divisionSlug: "physical-security-surveillance",
  divisionTitle: "Physical Security & Intelligent Surveillance",
  breadcrumbLabel: "CCTV Camera Solutions",
  seo: {
    title: "Enterprise IP CCTV Camera Solutions, NVR & Surveillance Integration",
    description:
      "GENZ DIGITAL engineers and integrates IP CCTV camera networks, Network Video Recorders, surveillance infrastructure, camera installation planning, secure remote monitoring, centralized management, and resilient video storage.",
    keywords: [
      "IP CCTV camera solutions Bangladesh",
      "enterprise NVR surveillance systems",
      "centralized surveillance management",
      "CCTV network infrastructure planning",
      "commercial video storage and recording",
    ],
  },
  hero: {
    eyebrow: "Physical Security & Surveillance • Systems Integration",
    h1: "Engineered IP CCTV Networks, Resilient NVR Storage & Centralized Surveillance Management.",
    subtitle:
      "We go far beyond box-selling cameras — planning optical coverage, segmented PoE/fiber surveillance networks, redundant NVR storage, and secure remote or centralized monitoring tailored to commercial and industrial sites.",
    highlights: [
      "Standards-Compliant ONVIF IP Camera Integration",
      "Sized Network Video Recorders & RAID Storage",
      "Dedicated PoE & Fiber Surveillance Infrastructure",
      "Role-Governed Centralized & Remote Monitoring",
    ],
    visual: {
      src: "/images/solutions/solution-physical-security.webp",
      alt: "Unbranded matte-slate enterprise IP dome surveillance camera mounted cleanly in a modern commercial corridor",
      captionTitle: "Site-Engineered IP Surveillance Integration",
      captionSubtitle: "Optical Planning • Isolated VLANs • Reliable NVR Retention",
    },
  },
  introduction: {
    eyebrow: "Integration-First Surveillance",
    title:
      "Dependable surveillance is an infrastructure and engineering discipline — not a commodity camera purchase.",
    paragraphs: [
      "Ad-hoc CCTV installations frequently fail right when footage is needed most: cameras blinded by doorway backlight, overloaded switches dropping frames, undersized hard drives overwriting recordings prematurely, or default passwords exposing video feeds on corporate networks.",
      "GENZ DIGITAL operates as a dedicated security systems integration partner. We combine optical coverage planning, clean structured cabling, isolated surveillance VLANs, accurately sized NVR storage, and hardened viewing portals so your surveillance infrastructure operates reliably day after day.",
    ],
    roleClarityHeading:
      "How GENZ DIGITAL Delivers CCTV Projects — Clear Scope Boundaries",
    roleClarityNote:
      "GENZ DIGITAL does not manufacture CCTV cameras or NVR appliances. We specify, integrate, customize, and build software around standards-compliant third-party hardware.",
    roleClarity: [
      {
        scope: "Hardware Supply",
        title: "Vendor-Neutral Specification",
        detail:
          "Specifying and coordinating standards-compliant ONVIF IP cameras, PoE switches, NVRs, and surveillance-grade drives matched to site needs.",
      },
      {
        scope: "Systems Integration",
        title: "Network, Cabling & NVR Setup",
        detail:
          "Engineering dedicated PoE/fiber networks, VLAN isolation, clean camera mounting plans, UPS continuity, and hardened NVR commissioning.",
      },
      {
        scope: "Customization",
        title: "Retention & Viewing Policies",
        detail:
          "Tailoring bitrate profiles, motion schedules, retention windows, privacy masks, and role-based viewing permissions per facility zone.",
      },
      {
        scope: "Software Development",
        title: "Optional Custom Interfaces",
        detail:
          "Building custom monitoring portals, alert integrations, or business-software links when standard VMS/NVR consoles are not enough.",
      },
    ],
  },
  components: {
    eyebrow: "System Components",
    title: "Core Building Blocks of an Enterprise IP CCTV Architecture",
    description:
      "Every physical, network, and storage component sized together to prevent bottlenecks.",
    items: [
      {
        code: "CAM 01",
        layer: "Optical Edge",
        name: "IP CCTV Cameras (Indoor, Outdoor & Low-Light)",
        description:
          "Standards-compliant dome, bullet, turret, and varifocal IP cameras selected according to lighting, distance, and weather exposure.",
        highlights: [
          "ONVIF-compliant stream interoperability",
          "Wide Dynamic Range (WDR) for backlit entrances",
          "Weather- and vandal-rated enclosures where required",
        ],
      },
      {
        code: "CAM 02",
        layer: "Recording Core",
        name: "Network Video Recorders (NVR) & VMS Hosts",
        description:
          "Dedicated recording appliances or enterprise VMS servers sized accurately for total camera channels, resolution, and frame-rate throughput.",
        highlights: [
          "Continuous, motion-triggered & scheduled recording",
          "Redundant RAID disk pools for drive-failure resilience",
          "Clean audit trails for footage playback & export",
        ],
      },
      {
        code: "CAM 03",
        layer: "Transport Layer",
        name: "Surveillance Network & PoE Infrastructure",
        description:
          "Managed PoE switches, Cat6A camera runs, and optical fiber uplinks carrying high-bitrate video cleanly without congesting office IT.",
        highlights: [
          "Dedicated surveillance VLAN & firewall isolation",
          "Calculated PoE power headroom & surge protection",
          "Fiber uplinks for expansive yards and multi-floor risers",
        ],
      },
      {
        code: "CAM 04",
        layer: "Power Continuity",
        name: "UPS Backup & Clean Enclosures",
        description:
          "Protected rack and field-cabinet UPS units ensuring cameras, PoE switches, and NVRs continue recording through power transitions.",
        highlights: [
          "Coordinated runtime for generator transfer windows",
          "Clean wall/rack enclosures with labeled patch panels",
          "Thermal ventilation protecting continuous recording drives",
        ],
      },
      {
        code: "CAM 05",
        layer: "Storage Retention",
        name: "Surveillance-Grade Storage & Archiving",
        description:
          "Continuous-duty storage drives and structured NAS/SAN expansion designed around your exact retention policy (e.g., 30, 60, or 90+ days).",
        highlights: [
          "Bitrate & codec modeling before procurement",
          "RAID parity & drive health telemetry alerts",
          "Controlled export workflows for authorized reviews",
        ],
      },
      {
        code: "CAM 06",
        layer: "Management Plane",
        name: "Centralized & Remote Viewing Clients",
        description:
          "Hardened control-room consoles and encrypted VPN-backed remote access allowing authorized supervisors to monitor live and recorded views.",
        highlights: [
          "Role-scoped camera visibility & PTZ permissions",
          "Encrypted remote viewing without unsafe port forwarding",
          "Health alerts for offline cameras or storage errors",
        ],
      },
    ],
  },
  capabilities: {
    eyebrow: "Technical Capabilities",
    title: "Seven Core CCTV Integration Capabilities",
    description:
      "Structured engineering spanning planning, infrastructure, recording, and centralized governance.",
    items: [
      {
        code: "CCTV 01",
        title: "IP CCTV Cameras",
        description:
          "Selecting and integrating appropriate IP camera optics for lobbies, corridors, loading docks, server rooms, and exterior perimeters.",
        deliverables: [
          "Focal-length & field-of-view coverage engineering",
          "Indoor, low-light & weather-resistant specification",
          "Hardened device configuration & unique credentials",
        ],
      },
      {
        code: "CCTV 02",
        title: "Network Video Recorders",
        description:
          "Sizing, staging, and commissioning NVR appliances and recording servers with reliable throughput, RAID redundancy, and retention predictability.",
        deliverables: [
          "Channel bitrate & decode-capacity sizing",
          "RAID storage configuration & drive health alerts",
          "Firmware baseline & administrative access lockdown",
        ],
      },
      {
        code: "CCTV 03",
        title: "Surveillance Infrastructure",
        description:
          "Building clean PoE switching, Cat6A/fiber cabling, surge protection, UPS backup, and isolated security VLANs dedicated to video traffic.",
        deliverables: [
          "Structured camera cabling & weatherproof terminations",
          "PoE budget calculation & fiber distribution uplinks",
          "VLAN isolation protecting corporate office networks",
        ],
      },
      {
        code: "CCTV 04",
        title: "Camera Installation Planning",
        description:
          "Detailed pre-deployment site blueprints mapping mounting heights, angles, lighting challenges, blind-spot mitigation, and privacy exclusion zones.",
        deliverables: [
          "Floor-plan camera placement & coverage maps",
          "Cable pathway, conduit & power drop schedules",
          "Privacy mask boundaries for non-monitored areas",
        ],
      },
      {
        code: "CCTV 05",
        title: "Remote Monitoring",
        description:
          "Enabling authorized managers to review live and recorded footage remotely through encrypted VPN or hardened authenticated gateways.",
        deliverables: [
          "Encrypted remote access with role-based permissions",
          "Sub-stream tuning for smooth mobile/branch viewing",
          "Elimination of exposed public NVR ports",
        ],
      },
      {
        code: "CCTV 06",
        title: "Centralized Surveillance Management",
        description:
          "Consolidating multiple NVRs, buildings, or floors into a unified management console with device-health status and operator access logging.",
        deliverables: [
          "Multi-recorder VMS console setup & monitor layouts",
          "Camera offline & disk-fault alerting",
          "Operator user roles & footage export audit logs",
        ],
      },
      {
        code: "CCTV 07",
        title: "Storage & Recording Solutions",
        description:
          "Engineering predictable retention capacity using surveillance-rated drives, RAID arrays, and optional NAS/archive tiering.",
        deliverables: [
          "Retention-period storage calculation spreadsheets",
          "Continuous vs. event-driven bitrate optimization",
          "Automated storage health & capacity alerts",
        ],
      },
    ],
  },
  customization: {
    eyebrow: "Customization Options",
    title: "Tailoring Standard IP CCTV to Your Facility Realities",
    description:
      "Every site has distinct lighting, retention policies, and network constraints — we configure each layer accordingly.",
    items: [
      {
        option: "Retention & Bitrate Engineering",
        description:
          "Balance high-clarity continuous recording at critical entry points with motion-adaptive bitrates in low-traffic zones to hit exact retention targets cost-effectively.",
        suitableFor: "Warehouses, retail centers & commercial offices",
      },
      {
        option: "Role-Based Multi-Department Viewing",
        description:
          "Grant reception, warehouse supervisors, and security leadership access strictly to their authorized camera groups without exposing sensitive rooms.",
        suitableFor: "Multi-department enterprises & campuses",
      },
      {
        option: "Hybrid Local NVR + Encrypted Remote Review",
        description:
          "Keep primary high-resolution recordings on local on-premise NVRs while providing low-bandwidth authenticated remote viewing for authorized executives.",
        suitableFor: "Organizations managing multiple sites across Bangladesh",
      },
      {
        option: "Pathway to AI Analytics & Access Correlation",
        description:
          "Deploy standards-compliant ONVIF cameras and isolated VLANs today so future AI video analytics or access-event linking can be added without re-cabling.",
        suitableFor: "Growing facilities planning phased security upgrades",
      },
    ],
  },
  architectureDiagram: {
    eyebrow: "Security System Diagram",
    title: "Reference Enterprise IP CCTV & NVR Architecture",
    description:
      "Clean separation of physical capture, PoE/fiber transport, resilient storage, and governed monitoring.",
    stages: [
      {
        layer: "EDGE CAPTURE",
        title: "ONVIF IP Cameras",
        elements: "Indoor Domes • Outdoor Bullets • WDR Optics",
        role: "Captures planned coverage zones with permanent privacy masks over excluded areas.",
      },
      {
        layer: "TRANSPORT",
        title: "Isolated Surveillance Network",
        elements: "Managed PoE Switches • Fiber Uplinks • CCTV VLAN",
        role: "Delivers PoE power and video streams cleanly while isolated from office workstations.",
      },
      {
        layer: "RECORDING",
        title: "NVR / VMS & RAID Storage",
        elements: "Enterprise NVRs • Surveillance Drives • UPS Power",
        role: "Records continuous and event-driven video reliably across configured retention periods.",
      },
      {
        layer: "MONITORING",
        title: "Central & Encrypted Remote Access",
        elements: "Operator Console • VPN Remote View • Audit Logs",
        role: "Provides role-governed live review, playback, and camera/disk health alerting.",
      },
    ],
    governanceRail:
      "Unique device credentials, disabled unsafe cloud-P2P backdoors where policy requires, VLAN firewall rules, permanent privacy masks, and logged footage exports.",
    footnote:
      "Reference architecture illustration. Camera counts, cable runs, and storage sizing are finalized after site discovery.",
  },
  integrations: {
    eyebrow: "Integration Possibilities",
    title: "Connecting IP CCTV With Broader Security & IT Systems",
    description:
      "Because GENZ DIGITAL builds on open ONVIF and enterprise IT standards, CCTV fits seamlessly into larger architectures.",
    items: [
      {
        target: "Physical Access",
        title: "Access Control Event Linking",
        description:
          "Pair doorway cameras with access control events so forced-door or unauthorized-entry alerts bring up the exact camera view immediately.",
      },
      {
        target: "Applied AI",
        title: "Video Analytics Readiness",
        description:
          "Feed compliant RTSP/ONVIF streams into local people-counting, occupancy, or restricted-area intrusion analytics modules.",
      },
      {
        target: "IT Infrastructure",
        title: "Enterprise Fiber & Server Rooms",
        description:
          "Share structured fiber backbones, cooled server cabinets, and UPS infrastructure safely via strict VLAN segmentation.",
      },
      {
        target: "Monitoring",
        title: "Centralized IT/NOC Health Alerts",
        description:
          "Expose NVR storage status, PoE switch health, and offline-camera alerts inside unified infrastructure monitoring dashboards.",
      },
      {
        target: "Custom Software",
        title: "Bespoke Operations Dashboards",
        description:
          "Integrate camera health, incident logs, or authorized live views into custom web portals engineered by our Software division.",
      },
      {
        target: "Network Infrastructure",
        title: "VLAN Segmentation & Device Hardening",
        description:
          "Isolate IP cameras and NVRs onto dedicated security VLANs with disciplined firewall policies, credential management, and segmented management subnets.",
      },
    ],
  },
  useCases: {
    eyebrow: "Business Use Cases",
    title: "Practical IP Surveillance Deployments Across Sectors",
    description:
      "Tailored commercial and industrial surveillance architectures.",
    items: [
      {
        sector: "Corporate Offices",
        title: "Entry, Lobby & Server Room Coverage",
        description:
          "Clean dome coverage across entrances, reception zones, corridors, and IT server rooms with role-governed review.",
        focus: "Unobtrusive aesthetics & audit readiness",
      },
      {
        sector: "Manufacturing & Warehouses",
        title: "Perimeter, Dock & Storage Aisle Surveillance",
        description:
          "Fiber-linked high-resolution cameras covering loading bays, material gates, and warehouse aisles with extended NVR retention.",
        focus: "Wide-area clarity & shrinkage deterrence",
      },
      {
        sector: "Retail & Commercial Plazas",
        title: "Multi-Floor Public & Back-of-House Monitoring",
        description:
          "Centralized security desk visibility covering entrances, escalators, stock rooms, and service corridors.",
        focus: "Incident verification & central control",
      },
      {
        sector: "Education Campuses",
        title: "Perimeter & Common-Area Safety Monitoring",
        description:
          "Campus fiber backbone connecting gatehouses, walkways, and building entrances while respecting private classrooms and offices.",
        focus: "Proportionate campus safety",
      },
      {
        sector: "Healthcare Facilities",
        title: "Public Corridors, Pharmacies & Entry Points",
        description:
          "Reliable recording across waiting areas, pharmacy stores, and ambulance bays with strict privacy boundaries.",
        focus: "Facility safety & controlled storage areas",
      },
      {
        sector: "Banking & Secure Premises",
        title: "High-Retention Redundant Recording",
        description:
          "Hardened VLAN-isolated surveillance networks with RAID-protected NVRs and strict multi-role playback audits.",
        focus: "Evidence integrity & hardened access",
      },
    ],
  },
  deployment: {
    eyebrow: "Deployment Methodology",
    title: "Six Disciplined Steps From Site Survey to Commissioning",
    description:
      "Structured engineering ensuring clean cabling, verified coverage, and hardened operation.",
    steps: [
      {
        step: "01",
        title: "Site Survey & Coverage Planning",
        detail:
          "Inspect floor plans, lighting cycles, mounting surfaces, cable routes, and privacy boundaries.",
      },
      {
        step: "02",
        title: "Architecture, Network & Storage Sizing",
        detail:
          "Calculate PoE budgets, fiber uplinks, VLAN boundaries, NVR throughput, and exact storage retention.",
      },
      {
        step: "03",
        title: "Hardware Staging & Hardening",
        detail:
          "Pre-configure IP addressing, unique credentials, time sync (NTP), and baseline security policies prior to mounting.",
      },
      {
        step: "04",
        title: "Coordinated Installation & Cabling",
        detail:
          "Execute neat conduit/tray cabling, weatherproof exterior sealing, clean rack dressing, and camera mounting.",
      },
      {
        step: "05",
        title: "Optical Aiming, Masking & Testing",
        detail:
          "Fine-tune focus and WDR in day/night lighting, apply privacy masks, and verify RAID recording & remote VPN access.",
      },
      {
        step: "06",
        title: "Operator Training & Documentation",
        detail:
          "Hand over camera maps, port sheets, and playback training — with ongoing technical support available where agreed.",
      },
    ],
  },
  privacyAndCompliance: {
    heading: "Privacy, Data Protection & Lawful-Use Considerations",
    intro:
      "Enterprise CCTV systems must protect property and safety responsibly without enabling invasive or unlawful monitoring.",
    principles: [
      "Place cameras strictly in authorized operational, perimeter, and common zones — never in private spaces.",
      "Apply permanent digital privacy masks to block neighboring properties, external streets, or sensitive screens.",
      "Enforce defined recording retention limits aligned with operational necessity and institutional policy.",
      "Restrict live viewing and footage exports through individual user accounts, RBAC, and immutable audit trails.",
      "Isolate IP cameras from public internet exposure to prevent unauthorized third-party stream access.",
      "Deploying organizations remain responsible for visible CCTV notices, internal policies, and compliance with applicable laws.",
    ],
    boundaryNote:
      "GENZ DIGITAL is an independent systems integrator and does not manufacture cameras or claim unverified hardware vendor partnerships. Site installation scope and geographic coverage are confirmed individually during project scoping.",
  },
  faqs: {
    eyebrow: "CCTV Solutions FAQ",
    title: "Answers for Facility & Security Decision-Makers",
    description:
      "Practical clarity on IP vs. analog upgrades, storage sizing, remote viewing security, and scope.",
    items: [
      {
        question: "Does GENZ DIGITAL manufacture CCTV cameras or act as a retail camera shop?",
        answer:
          "No. We are a technology engineering and systems integration company. We specify standards-compliant third-party IP cameras and recording hardware, engineer the supporting network and storage infrastructure, and integrate or customize monitoring software around your requirements.",
      },
      {
        question: "How do you calculate how much NVR storage we need?",
        answer:
          "We calculate exact terabyte requirements based on camera count, resolution, frame rate, codec efficiency, lighting noise, recording schedule (continuous vs. motion), RAID overhead, and your target retention period before finalizing hardware.",
      },
      {
        question: "How is remote CCTV viewing kept secure from unauthorized access?",
        answer:
          "Rather than exposing raw NVR ports directly to the public internet, we architect encrypted VPN tunnels or hardened authenticated gateways paired with individual user credentials and role-based permissions.",
      },
      {
        question: "Can we upgrade from legacy analog CCTV to an IP surveillance architecture?",
        answer:
          "Yes. During site discovery we evaluate existing cable pathways, power closets, and coverage gaps to plan a clean phased migration to structured Cat6A/fiber IP cameras without disrupting security coverage.",
      },
      {
        question: "Can standard IP CCTV be expanded with custom dashboards or AI analytics later?",
        answer:
          "Yes. Because we standardize on ONVIF-compliant IP cameras and segmented surveillance VLANs, you can add custom dashboards, access-control linking, or local AI video analytics later without replacing the core network.",
      },
    ],
  },
  related: {
    eyebrow: "Related Security & Infrastructure Services",
    title: "Build a Complete Surveillance & Facility Architecture",
    description:
      "Explore customized surveillance architectures, access control, AI video analytics, or enterprise networking.",
    refs: [
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "customized-cctv-solutions",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "access-control-systems",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "biometric-access-control",
      },
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "intelligent-video-analytics",
      },
      {
        divisionSlug: "it-infrastructure-networking",
        serviceSlug: "network-infrastructure",
      },
      {
        divisionSlug: "it-infrastructure-networking",
        serviceSlug: "network-infrastructure",
      },
    ],
  },
  cta: {
    eyebrow: "Surveillance Architecture Review",
    title: "Planning a Structured IP CCTV Deployment or Upgrade?",
    description:
      "Discuss your site layout, retention goals, and network readiness with GENZ DIGITAL's security systems architects.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore Customized CCTV Solutions",
    secondaryHref: "/services/custom-cctv-solutions",
  },
};
