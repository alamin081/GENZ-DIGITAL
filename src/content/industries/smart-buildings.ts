import type { IndustryDetailContent } from "@/types";

export const smartBuildingsIndustry: IndustryDetailContent = {
  slug: "smart-buildings",
  canonicalPath: "/industries/smart-buildings",
  name: "Smart Buildings & Commercial Properties",
  shortName: "Smart Buildings",
  icon: "layers",
  cardSummary:
    "Unified IoT building automation, smart lobby and elevator access, integrated IP CCTV, panel-level electrical energy monitoring, and centralized facility management dashboards.",
  solutionHighlights: [
    "IoT Building & HVAC/Lighting Automation",
    "Smart Turnstiles, Parking & Elevator Access",
    "Integrated Building CCTV & Command Room",
    "Granular Floor & Tenant Energy Monitoring",
    "Centralized Building Management Dashboards",
  ],
  seo: {
    title: "Smart Building Automation, BMS, Energy Monitoring & Access in Bangladesh",
    description:
      "GENZ DIGITAL engineers smart building ecosystems uniting IoT automation, smart lobby and parking access, integrated IP CCTV, floor-level energy monitoring, and centralized facility management dashboards.",
    keywords: [
      "smart building automation Bangladesh",
      "commercial building BMS and IoT integration",
      "building energy sub-metering dashboards",
      "smart lobby turnstile and elevator access",
      "centralized building management platform",
    ],
  },
  hero: {
    eyebrow: "Industries • Smart Buildings & Commercial Towers",
    h1: "Converged Smart Building Automation, Energy Metering & Unified Property Control.",
    subtitle:
      "Modern commercial towers, mixed-use developments, and corporate campuses save operating cost and elevate tenant experience when HVAC, lighting, energy meters, lobby access, and CCTV operate through one intelligent facility layer.",
    visual: {
      src: "/images/industries/industry-smart-buildings.webp",
      alt: "Modern smart commercial building lobby featuring glass access turnstiles and architectural ceiling surveillance",
      captionTitle: "Single-Pane Smart Building Convergence",
      captionSubtitle: "IoT & BMS • Smart Access • Integrated CCTV • Energy Telemetry",
    },
  },
  overview: {
    eyebrow: "Smart Property Architecture",
    title:
      "True smart buildings are built on shared fiber backbones and open protocols — not five incompatible contractor apps.",
    paragraphs: [
      "Developers and property managers routinely end up with separate uncommunicating systems: one console for electrical sub-meters, another for lobby turnstiles, a third for CCTV, and manual spreadsheets for tenant utility bills and maintenance requests.",
      "GENZ DIGITAL integrates smart building automation, encrypted RFID/touchless entry, UHF parking barriers, IP CCTV, Modbus energy metering, and custom facility dashboards over one cleanly segmented building network — preserving local manual overrides and life-safety compliance throughout.",
    ],
  },
  challenges: {
    eyebrow: "Commercial Property Challenges",
    title: "Hidden Operating Waste & Fragmented Building Systems",
    description:
      "Everyday management hurdles facing commercial towers and mixed-use properties.",
    items: [
      {
        number: "01",
        title: "Unmeasured Common-Area & Floor Energy Waste",
        detail:
          "Chillers, corridor lighting, and basement ventilation consume excessive power outside occupied hours without sub-meter visibility.",
      },
      {
        number: "02",
        title: "Disconnected Lobby Access, Parking Gates & Visitor Handling",
        detail:
          "Slow manual visitor registers, separate parking tags, and uncoordinated elevator access create lobby bottlenecks.",
      },
      {
        number: "03",
        title: "Isolated Building Consoles Slowing Facility Response",
        detail:
          "Building engineers must switch across multiple vendor applications to check pump alarms, energy peaks, door events, and CCTV feeds.",
      },
      {
        number: "04",
        title: "Manual Tenant Sub-Meter Readings & Maintenance Tracking",
        detail:
          "Walking floor panels monthly to copy kWh numbers and handling tenant fault calls over phone creates billing delays and missed SLAs.",
      },
    ],
  },
  solutions: {
    eyebrow: "Smart Building Solution Mapping",
    title: "Five Converged Pillars for Smart Commercial Properties",
    description:
      "Engineered on open BACnet, Modbus, MQTT, and ONVIF standards.",
    items: [
      {
        code: "SMB 01",
        title: "IoT Automation",
        summary:
          "Scheduled and occupancy-aware control across common lighting, HVAC zones, ventilation fans, and utility pumps with preserved physical overrides.",
        capabilities: [
          "BACnet / Modbus BMS gateway integration",
          "Occupancy & working-schedule automation rules",
          "Hardware fail-safe & manual override preservation",
        ],
      },
      {
        code: "SMB 02",
        title: "Smart Access",
        summary:
          "Architectural glass turnstiles, encrypted RFID/touchless lobby entry, floor-restricted elevator relays, UHF parking gates, and digital visitor passes.",
        capabilities: [
          "Unified tenant badge across parking, lobby & floors",
          "Host-approved temporary visitor access flows",
          "Mandatory fire-alarm fail-safe barrier release",
        ],
      },
      {
        code: "SMB 03",
        title: "CCTV Integration",
        summary:
          "Building-wide ONVIF IP surveillance across lobbies, parking ramps, elevators, and perimeters correlated cleanly with door and alarm events.",
        capabilities: [
          "Dedicated building security VLAN & NVR storage",
          "Event bookmarking on forced-door or gate triggers",
          "Optional anonymous lobby occupancy & parking analytics",
        ],
      },
      {
        code: "SMB 04",
        title: "Energy Monitoring",
        summary:
          "Automated floor, tenant, and major-equipment electrical sub-metering tracking kWh, peak kW demand, power factor, and generator runtime.",
        capabilities: [
          "Automated tenant sub-meter log exports for billing",
          "After-hours load & peak-demand alerting",
          "Chiller, lift & common-area consumption breakdown",
        ],
      },
      {
        code: "SMB 05",
        title: "Centralized Management",
        summary:
          "A unified custom web console giving property managers single-pane visibility over utilities, energy trends, security alerts, and maintenance tickets.",
        capabilities: [
          "Interactive floor-by-floor status visualization",
          "Automated fault-to-maintenance ticket generation",
          "Role-scoped views for owners, engineers & security",
        ],
      },
    ],
  },
  serviceConnections: {
    eyebrow: "Connected GENZ DIGITAL Services",
    title: "Engineering Divisions Powering Smart Buildings",
    description:
      "Explore our smart automation, access control, CCTV, networking, and custom software services.",
    refs: [
      {
        divisionSlug: "iot-smart-automation",
        serviceSlug: "smart-building-automation",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "access-control-systems",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "customized-cctv-solutions",
      },
      { divisionSlug: "iot-smart-automation", serviceSlug: "iot-solutions" },
      {
        divisionSlug: "it-infrastructure-networking",
        serviceSlug: "network-infrastructure",
      },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "web-development",
      },
    ],
  },
  scenarios: {
    eyebrow: "Application Scenarios",
    title: "Smart Commercial Tower Scenarios",
    description:
      "How building systems work together across a modern commercial property.",
    items: [
      {
        tag: "Energy & Billing",
        title: "Automated Multi-Tenant Electrical Sub-Metering & Peak Alerts",
        context:
          "Modbus smart meters installed across tenant DBs and chiller feeders stream live kW and cumulative kWh to a centralized dashboard, eliminating manual monthly readings and flagging abnormal peak demand.",
        integratedStack:
          "Modbus Energy Meters + Edge Gateways + PostgreSQL + Management Portal",
        operationalValue:
          "Transparent tenant utility exports and immediate energy waste visibility",
      },
      {
        tag: "Lobby Experience",
        title: "Unified Turnstile, Elevator & Visitor Pass Flow",
        context:
          "Tenants enter via encrypted smart cards or touchless terminals that unlock only their authorized elevator floors, while pre-registered visitors receive time-limited lobby entry passes.",
        integratedStack:
          "Smart Access Control + Elevator Relay Integration + Visitor Web Portal",
        operationalValue:
          "Refined tenant experience with auditable building entry control",
      },
      {
        tag: "Unified Command",
        title: "Single-Pane Building Utility & Security Operations Console",
        context:
          "Facility engineers monitor water tank levels, generator run status, basement CO/ventilation sensors, door alarms, and lobby camera health from one clean control room screen.",
        integratedStack:
          "Smart Automation + Customized CCTV + Integrated Next.js Console",
        operationalValue:
          "Faster fault triage without juggling disconnected vendor software",
      },
    ],
  },
  process: {
    eyebrow: "Smart Building Implementation Process",
    title: "Five MEP-Coordinated Engineering Phases",
    description:
      "Aligned smoothly with architects, MEP consultants, and property operations teams.",
    steps: [
      {
        step: "01",
        title: "Building & MEP Discovery",
        detail:
          "Review risers, electrical panels, HVAC/elevator interfaces, lobby barriers, and network topology.",
      },
      {
        step: "02",
        title: "Converged Building Architecture",
        detail:
          "Design shared fiber risers, isolated BMS/CCTV/Access VLANs, energy metering, and dashboard UX.",
      },
      {
        step: "03",
        title: "Model Floor / Pilot Verification",
        detail:
          "Test sub-metering, zone schedules, access hardware, and dashboard feeds on one representative floor.",
      },
      {
        step: "04",
        title: "Coordinated Multi-Floor Rollout",
        detail:
          "Install gateways, meters, turnstiles, cameras, and unified consoles cleanly alongside MEP trades.",
      },
      {
        step: "05",
        title: "Commissioning & FM Handover",
        detail:
          "Verify fail-safes, manual overrides, and reporting accuracy — training property engineers thoroughly.",
      },
    ],
    sectorNote:
      "All high-voltage switchgear, HVAC mechanical work, and fire-alarm panels are coordinated with qualified MEP/electrical contractors while GENZ DIGITAL engineers the open-protocol integration, networking, security, and software layers.",
  },
  faqs: {
    eyebrow: "Smart Buildings FAQ",
    title: "Common Questions From Developers & Property Managers",
    description:
      "Practical answers on retrofits, open standards, tenant billing data, and reliability.",
    items: [
      {
        question: "When is the best time to involve GENZ DIGITAL on a new commercial building?",
        answer:
          "Engaging during the MEP and interior design stage allows us to plan clean fiber risers, turnstile conduits, metering panels, and control-room layouts before civil finishes close — avoiding costly retrofits.",
      },
      {
        question: "Can an existing commercial building be upgraded with smart energy monitoring and access?",
        answer:
          "Yes. Split-core Modbus energy meters, wireless/wired environmental probes, modern lobby turnstiles, and a unified management dashboard can be retrofitted cleanly floor by floor.",
      },
      {
        question: "Will building systems keep running safely if the central dashboard server restarts?",
        answer:
          "Yes. Local access controllers, edge BMS gateways, and physical manual overrides operate independently so doors, lighting, and HVAC never fail silently during software updates.",
      },
      {
        question: "Why use open standards like BACnet, Modbus, MQTT, and ONVIF?",
        answer:
          "Open standards prevent your building from being trapped inside a single closed hardware vendor's licensing model, making future expansion and equipment replacement straightforward.",
      },
    ],
  },
  cta: {
    eyebrow: "Smart Building Architecture Review",
    title: "Designing a Smart Commercial Tower or Upgrading Property Operations?",
    description:
      "Speak with GENZ DIGITAL's IoT, physical security, and software architects for a unified building technology plan.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore Smart Automation",
    secondaryHref: "/services/smart-automation",
  },
};
