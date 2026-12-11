import { approvedCompanyCapabilities } from "@/config/capabilities";
import type { IotServicePageContent } from "@/components/services/iot";

export const iotSolutionsContent: IotServicePageContent = {
  slug: "iot-solutions",
  canonicalPath: "/services/iot-solutions",
  divisionSlug: "iot-smart-automation",
  divisionTitle: "IoT & Smart Automation",
  breadcrumbLabel: "IoT Solutions & Industrial IoT",
  diagramVariant: "iot-telemetry",
  seo: {
    title: "Enterprise IoT Solutions, Sensor Integration & Industrial IoT in Bangladesh",
    description:
      "GENZ DIGITAL builds enterprise IoT and Industrial IoT solutions — connecting field sensors, Linux edge gateways, real-time monitoring, custom IoT dashboards, remote device management, and industrial data integration.",
    keywords: [
      "IoT solutions Bangladesh",
      "industrial IoT Bangladesh",
      "sensor integration and real-time monitoring",
      "custom IoT dashboards",
      "hardware and software integration IoT",
    ],
  },
  hero: {
    eyebrow: "IoT & Smart Automation • Connected Telemetry & IIoT",
    h1: "Connected IoT & Industrial Telemetry Systems Engineered From Sensor to Dashboard.",
    subtitle:
      "Turn physical equipment, environmental sensors, and utility meters into live operational visibility — combining standards-based third-party sensors and edge gateways with secure telemetry pipelines, custom IoT dashboards, and industrial data integration.",
    highlights: [
      "Standards-Based Sensor & Gateway Integration",
      "Real-Time Monitoring & Custom IoT Dashboards",
      "Industrial Equipment & Operational Visibility",
      "OT/IT Segmented Security & Offline Buffering",
    ],
    visual: {
      src: "/images/solutions/solution-iot-smart-systems.webp",
      alt: "Finned industrial IoT edge gateway and environmental sensor module mounted on anodized aluminum with emerald and cyan telemetry LEDs",
      captionTitle: "Edge-to-Dashboard Telemetry Engineering",
      captionSubtitle: "Modbus • MQTT (TLS) • Linux Edge Gateways • PostgreSQL & Next.js",
    },
  },
  introduction: {
    eyebrow: "Connected Systems Engineering",
    title:
      "Field devices only create business value when noisy hardware signals become clean, secure, actionable operational data.",
    paragraphs: [
      "Across factories, warehouses, cold-storage rooms, data centers, and remote utility sites, critical parameters — temperature, humidity, electrical load, machine run-state, water levels, and environmental safety — are still checked manually on clipboards or discovered only after equipment fails.",
      "GENZ DIGITAL integrates standards-based third-party sensors, meters, and Linux edge gateways with custom ingestion backends and web dashboards. We do not manufacture proprietary sensors; instead, we engineer the complete hardware-to-software telemetry architecture so your team owns the data, avoids vendor lock-in, and integrates live field readings directly into operational software.",
    ],
    principles: [
      {
        title: "Open Industrial Standards Over Lock-In",
        description:
          "Standardizing on MQTT, Modbus RTU/TCP, REST APIs, and Linux edge gateways protects your long-term hardware flexibility and software maintainability.",
      },
      {
        title: "Store-and-Forward Edge Resilience",
        description:
          "Edge gateways buffer readings locally during internet or power-network glitches and backfill records cleanly once connectivity returns.",
      },
      {
        title: "Segmented OT / IT Security Hygiene",
        description:
          "Field sensors and gateways operate on isolated OT/IoT VLANs with authenticated, encrypted uplinks rather than sitting exposed on corporate or public networks.",
      },
    ],
  },
  capabilityTracks: [
    {
      id: "iot-solutions-track",
      eyebrow: "Track 01 — Enterprise IoT Solutions",
      title: "Core IoT Platform & Connected Device Capabilities",
      description:
        "End-to-end telemetry engineering spanning field sensors, gateways, real-time dashboards, and device fleet governance.",
      items: [
        {
          code: "IOT 01",
          title: "Connected Devices",
          description:
            "Designing reliable device connectivity architectures across Ethernet, Wi-Fi, RS-485/Modbus, and gateway-bridged field nodes matched to site conditions.",
          deliverables: [
            "Device topology & power/connectivity planning",
            "Unique per-device credential provisioning",
            "Heartbeat & online/offline availability tracking",
          ],
        },
        {
          code: "IOT 02",
          title: "Sensor Integration",
          description:
            "Integrating third-party temperature, humidity, water-leak, air-quality, pressure, tank-level, and electrical current sensors cleanly via open protocols.",
          deliverables: [
            "Sensor accuracy, range & enclosure specification",
            "Calibration offset & drift-check workflows",
            "Clean RS-485 / dry-contact / IP gateway wiring plans",
          ],
        },
        {
          code: "IOT 03",
          title: "Real-Time Monitoring",
          description:
            "Continuous sub-minute or scheduled telemetry ingestion with configurable threshold alerts for critical environmental or equipment deviations.",
          deliverables: [
            "Multi-level warning & critical threshold rules",
            "Alert deduplication & escalation routing",
            "Live status views for operations & maintenance leads",
          ],
        },
        {
          code: "IOT 04",
          title: "IoT Dashboards",
          description:
            "Bespoke web dashboards built in Next.js and TypeScript displaying live site maps, sensor trends, device health, and exportable compliance logs.",
          deliverables: [
            "Role-governed multi-site & zone dashboards",
            "Interactive historical charts & CSV/report exports",
            "Responsive desktop, wallboard & tablet layouts",
          ],
        },
        {
          code: "IOT 05",
          title: "Hardware & Software Integration",
          description:
            "Custom Python, Node.js, or Go edge adapters and middleware connecting physical meters, controllers, and sensors cleanly to business applications.",
          deliverables: [
            "Protocol parsing (Modbus, MQTT, serial/IP APIs)",
            "Bidirectional status & approved command bridges",
            "Structured REST/webhook feeds to ERP or portals",
          ],
        },
        {
          code: "IOT 06",
          title: "Remote Device Management",
          description:
            "Centralized device registry tracking gateway heartbeats, firmware inventory, configuration baselines, and diagnostic logs across distributed sites.",
          deliverables: [
            "Asset inventory & gateway health dashboards",
            "Controlled remote diagnostics over isolated VPN",
            "Offline-device alerting & audit change tracking",
          ],
        },
        {
          code: "IOT 07",
          title: "Data Collection & Visualization",
          description:
            "Durable time-series storage and structured analytics transforming raw sensor streams into clear daily, shift, and monthly operational trends.",
          deliverables: [
            "PostgreSQL time-series & Redis live-state pipelines",
            "Automated rollups, anomaly flags & trend views",
            "Clean analytical tables ready for Business Intelligence",
          ],
        },
      ],
    },
    {
      id: "industrial-iot-track",
      eyebrow: "Track 02 — Industrial IoT (IIoT)",
      title: "Factory-Floor & Industrial Telemetry Capabilities",
      description:
        "Practical industrial monitoring designed around existing plant machinery, documented Modbus/PLC interfaces, and safe OT/IT boundaries.",
      items: [
        {
          code: "IIOT 01",
          title: "Industrial Monitoring",
          description:
            "Site-wide tracking of plant ambient conditions, compressed air/utility rooms, transformer/panel loads, and cold-chain storage compliance.",
          deliverables: [
            "Zone-by-zone plant environmental telemetry",
            "Continuous compliance logs for storage & QA audits",
            "Alert escalation before spoilage or overheating",
          ],
        },
        {
          code: "IIOT 02",
          title: "Equipment Monitoring",
          description:
            "Tracking machine run/idle states, cycle counts, motor current draw, and operating hours through non-invasive CTs or documented PLC registers.",
          deliverables: [
            "Non-invasive current/status sensor retrofits",
            "Runtime utilization & downtime reason logging",
            "Maintenance-interval reminders tied to run hours",
          ],
        },
        {
          code: "IIOT 03",
          title: "Sensor-Based Automation",
          description:
            "Triggering approved operational notifications, ventilation/relay controls, or maintenance tickets when sensor thresholds are crossed.",
          deliverables: [
            "Deterministic threshold & hysteresis control rules",
            "Preserved hardware safety interlocks & manual overrides",
            "Logged automated vs. manual event audit trails",
          ],
        },
        {
          code: "IIOT 04",
          title: "Industrial Data Integration",
          description:
            "Bridging plant-floor Modbus/gateway telemetry securely into ERP production logs, inventory platforms, and headquarters reporting databases.",
          deliverables: [
            "Read-only OT-to-IT data diode or firewall patterns",
            "Normalized shift & batch production telemetry feeds",
            "Zero disruption to existing PLC control loops",
          ],
        },
        {
          code: "IIOT 05",
          title: "Operational Visibility",
          description:
            "Unified plant and multi-factory dashboards giving production managers and leadership real-time visibility into uptime, energy, and site conditions.",
          deliverables: [
            "Plant-floor live wallboard & executive rollups",
            "Shift-by-shift downtime & utility comparisons",
            "Exportable operational performance reports",
          ],
        },
      ],
    },
  ],
  architecture: {
    eyebrow: "Solution Architecture",
    title: "Reference Edge-to-Dashboard IoT & IIoT Architecture",
    description:
      "Clean four-layer design keeping field protocols local, uplinks encrypted, and operational dashboards responsive.",
    stages: [
      {
        layer: "LAYER 01",
        title: "Field Sensors & Industrial Meters",
        elements: "Temp/Humidity • Power CTs • Modbus / I/O",
        role: "Captures physical environmental, electrical, and equipment-state signals reliably.",
      },
      {
        layer: "LAYER 02",
        title: "Industrial Linux Edge Gateway",
        elements: "Modbus Adapter • Local Buffer • TLS MQTT",
        role: "Normalizes field protocols, buffers during outages, and authenticates encrypted uplinks.",
      },
      {
        layer: "LAYER 03",
        title: "Telemetry Broker & Data Core",
        elements: "Python / Go Workers • PostgreSQL • Redis",
        role: "Ingests streams, evaluates alert thresholds, tracks device health, and persists history.",
      },
      {
        layer: "LAYER 04",
        title: "IoT Dashboards & Enterprise APIs",
        elements: "Next.js Portal • Alerting • ERP/BI REST API",
        role: "Delivers role-scoped live visualization, compliance exports, and software integrations.",
      },
    ],
    securityRail:
      "Isolated OT/IoT VLANs, read-only industrial data extraction where safety requires, unique per-device TLS credentials, and zero direct public internet exposure of field controllers.",
    footnote:
      "Reference IoT architecture. Exact sensor types, polling intervals, and on-premise vs. cloud hosting are confirmed during site discovery.",
  },
  supportedStack: {
    eyebrow: "Supported Hardware & Software",
    title: "Approved Protocols, Hardware Categories & Software Stack",
    description:
      "Transparent scope distinguishing standards-based third-party hardware from GENZ DIGITAL's engineering and software stack.",
    groups: [
      {
        category: "Supported Third-Party Hardware Categories",
        role: "Vendor-neutral specification & integration (GENZ DIGITAL does not manufacture sensors or gateways)",
        items: [
          ...approvedCompanyCapabilities.iotAndSmartAutomation
            .supportedHardwareCategories,
        ],
      },
      {
        category: "Supported Protocols & Field Standards",
        role: "Open industrial and commercial protocols enabling maintainable, non-proprietary builds",
        items: [
          ...approvedCompanyCapabilities.iotAndSmartAutomation
            .protocolsAndStandards,
        ],
      },
      {
        category: "Software, Data & Dashboard Engineering",
        role: "Custom edge adapters, telemetry backends, and live visualization portals built in-house",
        items: [
          ...approvedCompanyCapabilities.iotAndSmartAutomation
            .softwareAndDataStack,
        ],
      },
      {
        category: "OT / IT Security & Safety Controls",
        role: "Built-in protection across field networks, gateways, and operator consoles",
        items: [
          ...approvedCompanyCapabilities.iotAndSmartAutomation
            .securityAndSafety,
        ],
      },
    ],
    accuracyNotice:
      "GENZ DIGITAL specifies and integrates standards-compliant third-party sensors, meters, and gateways — we do not manufacture IoT hardware or claim unverified OEM partnerships. Integration with existing PLCs or legacy machinery requires verifying documented Modbus, serial, or dry-contact interfaces during technical discovery.",
  },
  useCases: {
    eyebrow: "Practical Use Cases",
    title: "How Live Sensor Telemetry Solves Daily Operational Risks",
    description:
      "Representative telemetry flows turning raw physical measurements into immediate team action.",
    items: [
      {
        tag: "Cold-Chain & Storage",
        title: "Continuous Temperature & Humidity Compliance",
        summary:
          "Monitor pharmaceutical stores, food cold rooms, and sensitive raw-material warehouses automatically around the clock.",
        inputSignal:
          "Calibrated temperature, humidity & door-open sensors via local gateway",
        actionOutcome:
          "Instant threshold alerts plus audit-ready historical compliance logs",
      },
      {
        tag: "Manufacturing",
        title: "Non-Invasive Equipment Runtime & Load Visibility",
        summary:
          "Track whether key production machines are running, idling, or drawing abnormal power without voiding machine warranties.",
        inputSignal:
          "Split-core electrical current transformers & run-status contacts",
        actionOutcome:
          "Live shift utilization dashboard & preventive maintenance triggers",
      },
      {
        tag: "Data Centers & IT",
        title: "Server Room Thermal, Power & Leak Protection",
        summary:
          "Protect critical server racks from HVAC failure, rising humidity, UPS battery transitions, or under-floor condensation.",
        inputSignal:
          "Rack-level thermal probes, water-leak rope sensors & UPS telemetry",
        actionOutcome:
          "Immediate critical alerts to IT operations before hardware shuts down",
      },
    ],
  },
  industryApplications: {
    eyebrow: "Industry Applications",
    title: "Applied IoT & Industrial Telemetry Across Key Sectors",
    description:
      "Where connected devices and industrial data integration deliver measurable reliability.",
    items: [
      {
        sector: "Manufacturing & Garments",
        title: "Plant Utility, Machine & Boiler Monitoring",
        description:
          "Centralizing generator fuel/load metrics, machine runtime status, and ambient floor temperature across multi-shed plants.",
        focus: "Downtime visibility & energy accountability",
      },
      {
        sector: "Pharmaceuticals & Healthcare",
        title: "Controlled Storage & Lab Telemetry",
        description:
          "Automated temperature and humidity logging across cold storage, pharmacies, and clean zones with exception alerts.",
        focus: "Continuous environmental audit logs",
      },
      {
        sector: "Warehousing & Cold Storage",
        title: "Multi-Chamber Thermal & Door Monitoring",
        description:
          "Detecting left-open chiller doors and compressor drift early across large logistics and agricultural cold storages.",
        focus: "Inventory spoilage prevention",
      },
      {
        sector: "Data Centers & Telecom Rooms",
        title: "Remote Cabinet & Site Telemetry",
        description:
          "Unifying power load, rack temperature, humidity, and cabinet status across central and remote equipment rooms.",
        focus: "Proactive infrastructure protection",
      },
      {
        sector: "Commercial Real Estate",
        title: "Utility Sub-Metering & Pump Monitoring",
        description:
          "Tracking overhead tank levels, generator status, and electrical distribution panels from one engineering console.",
        focus: "Preventive utility management",
      },
      {
        sector: "Food & Beverage Processing",
        title: "Process Zone & Energy Telemetry",
        description:
          "Monitoring chilling lines, power factor, and storage conditions continuously without manual log sheets.",
        focus: "Quality consistency & utility control",
      },
    ],
  },
  process: {
    eyebrow: "Implementation Process",
    title: "Six Disciplined Stages From Sensor Audit to Live Telemetry",
    description:
      "De-risking field hardware integration through bench validation before full plant rollout.",
    steps: [
      {
        step: "01",
        title: "Site, Equipment & Protocol Audit",
        detail:
          "Inspect physical environments, power availability, existing PLC/meter documentation, and network coverage.",
      },
      {
        step: "02",
        title: "Hardware & Telemetry Architecture Design",
        detail:
          "Specify compatible third-party sensors, gateways, OT VLAN isolation, alert thresholds, and dashboard views.",
      },
      {
        step: "03",
        title: "Bench Pilot & Protocol Validation",
        detail:
          "Validate real sensor readings, Modbus register maps, offline buffering, and TLS MQTT ingestion on a pilot kit.",
      },
      {
        step: "04",
        title: "Field Installation & OT Segmentation",
        detail:
          "Coordinate clean sensor mounting, protected industrial enclosures, labeled wiring, and firewall-isolated gateway links.",
      },
      {
        step: "05",
        title: "Dashboard, Alert & Calibration QA",
        detail:
          "Cross-check dashboard values against calibrated reference instruments and test threshold alert escalation end to end.",
      },
      {
        step: "06",
        title: "Handover, Training & Optional Support",
        detail:
          "Deliver architecture docs, calibration checklists, and operator training — with ongoing technical support where scoped.",
      },
    ],
  },
  faqs: {
    eyebrow: "IoT & Industrial IoT FAQ",
    title: "Key Questions Before Deploying Connected Telemetry",
    description:
      "Clear technical answers on existing machinery, offline resilience, security, and hosting.",
    items: [
      {
        question:
          "Can you monitor older factory machinery that does not have modern internet connectivity?",
        answer:
          "Often yes. We can read documented Modbus/RS-485 registers where available, or install non-invasive external sensors (such as split-core current transformers, dry-contact status relays, or thermal probes) bridged through a local Linux edge gateway without modifying internal machine controllers.",
      },
      {
        question: "What happens to sensor readings if the site loses internet connectivity?",
        answer:
          "Our Linux edge gateways use local store-and-forward buffering so timestamped readings are saved safely on site and automatically synchronized to the central platform once connectivity is restored.",
      },
      {
        question: "Can IoT dashboards run entirely on our local on-premise servers?",
        answer:
          "Yes. Our containerized PostgreSQL, broker, and Next.js dashboard stack runs cleanly on on-premise Linux servers inside your facility as well as in cloud or hybrid environments.",
      },
      {
        question: "Does GENZ DIGITAL manufacture custom IoT sensors or PCBs?",
        answer:
          "No. We specify and integrate proven, standards-compliant third-party industrial sensors, meters, and gateways, focusing our engineering on system architecture, protocol adapters, secure networking, and custom software platforms.",
      },
      {
        question: "How do you isolate IoT devices from core corporate networks?",
        answer:
          "We isolate field devices onto dedicated OT/IoT VLANs with strict firewall rules, require encrypted authenticated uplinks from gateways, disable unnecessary ports, and govern operator consoles with Role-Based Access Control.",
      },
    ],
  },
  related: {
    eyebrow: "Related Engineering Services",
    title: "Extend IoT Telemetry Across Your Facility & Software Stack",
    description:
      "Combine IoT solutions with smart building automation, data centers, custom software, or network security.",
    refs: [
      {
        divisionSlug: "iot-smart-automation",
        serviceSlug: "smart-building-automation",
      },
      {
        divisionSlug: "iot-smart-automation",
        serviceSlug: "smart-monitoring-systems",
      },
      {
        divisionSlug: "iot-smart-automation",
        serviceSlug: "hardware-software-integration",
      },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "custom-software-development",
      },
      {
        divisionSlug: "data-center-infrastructure",
        serviceSlug: "data-center-design-implementation",
      },
      {
        divisionSlug: "it-infrastructure-networking",
        serviceSlug: "network-infrastructure",
      },
    ],
  },
  cta: {
    eyebrow: "IoT & Telemetry Feasibility Consultation",
    title: "Ready to Bring Real-Time Telemetry to Your Facility or Equipment?",
    description:
      "Discuss your target sensors, industrial protocols, and operational dashboard goals with GENZ DIGITAL's engineering team.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore Smart Automation",
    secondaryHref: "/services/smart-automation",
  },
};
