import type { IndustryDetailContent } from "@/types";

export const manufacturingIndustry: IndustryDetailContent = {
  slug: "manufacturing",
  canonicalPath: "/industries/manufacturing",
  name: "Manufacturing & Industrial Operations",
  shortName: "Manufacturing",
  icon: "factory",
  cardSummary:
    "Industrial IoT telemetry, calibrated computer vision inspection, smart plant monitoring, ruggedized campus infrastructure, and workflow automation for factories and production facilities.",
  solutionHighlights: [
    "Industrial IoT & Equipment Telemetry",
    "Computer Vision & Visual Inspection",
    "Smart Utility & Cold-Room Monitoring",
    "Plant Fiber & OT/IT Infrastructure",
    "Production & Dispatch Automation",
  ],
  seo: {
    title: "Manufacturing & Industrial IoT, Vision & Plant Infrastructure in Bangladesh",
    description:
      "GENZ DIGITAL engineers Industrial IoT monitoring, computer vision inspection pilots, smart environmental and power telemetry, factory fiber networks, and operational automation for manufacturing facilities.",
    keywords: [
      "manufacturing IT and IoT solutions Bangladesh",
      "industrial IoT monitoring factories",
      "factory computer vision visual inspection",
      "industrial network and OT IT segmentation",
      "plant automation and telemetry Bangladesh",
    ],
  },
  hero: {
    eyebrow: "Industries • Manufacturing & Industrial",
    h1: "Industrial IoT Telemetry, Visual Quality Assistance & Resilient Plant Infrastructure.",
    subtitle:
      "Manufacturing plants depend on continuous equipment uptime, utility accountability, and strict physical security across wide industrial sites. We bridge factory-floor telemetry, campus fiber networks, vision systems, and operational software cleanly.",
    visual: {
      src: "/images/industries/industry-manufacturing.webp",
      alt: "Industrial IoT edge gateway and environmental sensor hardware for factory telemetry",
      captionTitle: "Factory-Floor Telemetry & Segmented OT/IT",
      captionSubtitle: "Industrial IoT • Visual Inspection • Plant Fiber • Automation",
    },
  },
  overview: {
    eyebrow: "Industrial Engineering Reality",
    title:
      "Factories generate critical operational signals every second — yet most remain invisible until a breakdown halts the line.",
    paragraphs: [
      "Industrial facilities across garments, textiles, pharmaceuticals, food processing, and light manufacturing face harsh physical environments: long inter-building distances, electrical noise, continuous multi-shift operation, and tight delivery schedules.",
      "GENZ DIGITAL designs practical industrial architectures that respect existing machinery — combining non-invasive Industrial IoT telemetry, fiber-optic plant networks separated cleanly from office IT, calibrated computer vision pilots, perimeter/gate surveillance, and operational software connecting production floors to management visibility.",
    ],
  },
  challenges: {
    eyebrow: "Manufacturing Challenges",
    title: "Operational Visibility & Infrastructure Risks Across Production Sites",
    description:
      "Core bottlenecks affecting industrial throughput, utility costs, and plant security.",
    items: [
      {
        number: "01",
        title: "Unplanned Downtime & Blind Machine Utilization",
        detail:
          "Supervisors rely on end-of-shift paper tallies to track equipment run hours, idle periods, and abnormal electrical loads.",
      },
      {
        number: "02",
        title: "Rising Power, Boiler & Utility Waste Across Production Sheds",
        detail:
          "Without panel-level sub-metering and environmental telemetry, energy spikes, poor power factor, or storage temperature drift go unnoticed until costs escalate.",
      },
      {
        number: "03",
        title: "Fragile Copper Cabling & Unsegmented Plant Networks",
        detail:
          "Long copper runs across electrically noisy factory floors drop connections, while mixing office PCs, CCTV, and industrial controllers on one flat network heightens disruption risk.",
      },
      {
        number: "04",
        title: "Manual Dispatch, Gatehouse & Shift-Attendance Reconciliation",
        detail:
          "Disconnected gate logs, weighbridge records, and shift attendance create audit friction and slow material reconciliation.",
      },
    ],
  },
  solutions: {
    eyebrow: "Manufacturing Solution Mapping",
    title: "Five Engineering Pillars for Industrial Operations",
    description:
      "Built for continuous shift environments with safe OT/IT boundaries and zero disruption to machine control loops.",
    items: [
      {
        code: "MFG 01",
        title: "Industrial IoT",
        summary:
          "Non-invasive current sensors, documented Modbus/PLC telemetry bridges, and Linux edge gateways delivering live machine run-state and plant metrics.",
        capabilities: [
          "Equipment run/idle tracking & runtime hour logs",
          "Store-and-forward edge buffering during link drops",
          "Read-only OT-to-IT extraction preserving PLC safety",
        ],
      },
      {
        code: "MFG 02",
        title: "Computer Vision",
        summary:
          "Pilot-validated visual inspection stations and non-identifying safety-zone checks calibrated around controlled industrial lighting.",
        capabilities: [
          "Label presence & packaging verification pilots",
          "Local on-premise ONNX Runtime inference nodes",
          "Operator review screens for flagged exceptions",
        ],
      },
      {
        code: "MFG 03",
        title: "Smart Monitoring",
        summary:
          "Continuous monitoring of electrical substations, generator loads, cold-room/store humidity, compressed air rooms, and perimeter security.",
        capabilities: [
          "Substation & line-level Modbus energy metering",
          "Thermal, humidity & water-leak threshold alerts",
          "Centralized plant engineering wallboard",
        ],
      },
      {
        code: "MFG 04",
        title: "Industrial Infrastructure",
        summary:
          "Single-mode optical fiber rings linking production sheds, offices, and gatehouses alongside cooled on-site server rooms and segmented VLANs.",
        capabilities: [
          "EMI-immune inter-building fiber backbones",
          "Strict IT, OT, CCTV & guest VLAN isolation",
          "Redundant local servers for ERP & VMS retention",
        ],
      },
      {
        code: "MFG 05",
        title: "Operational Automation",
        summary:
          "Custom dispatch portals, maintenance ticketing triggered by sensor/runtime alerts, and automated multi-shift biometric/RFID attendance sync.",
        capabilities: [
          "Inventory, asset & preventative maintenance workflows",
          "Gate-pass & loading-bay CCTV event bookmarking",
          "Automated shift attendance integration to HR/payroll",
        ],
      },
    ],
  },
  serviceConnections: {
    eyebrow: "Connected GENZ DIGITAL Services",
    title: "Specialized Services Supporting Industrial & Factory Clients",
    description:
      "Direct links into our IoT, AI Vision, Infrastructure, Security, and Software divisions.",
    refs: [
      { divisionSlug: "iot-smart-automation", serviceSlug: "iot-solutions" },
      { divisionSlug: "ai-intelligent-automation", serviceSlug: "computer-vision" },
      {
        divisionSlug: "it-infrastructure-networking",
        serviceSlug: "network-infrastructure",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "customized-cctv-solutions",
      },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "custom-software-development",
      },
      {
        divisionSlug: "it-infrastructure-networking",
        serviceSlug: "network-infrastructure",
      },
    ],
  },
  scenarios: {
    eyebrow: "Application Scenarios",
    title: "Industrial Convergence Scenarios",
    description:
      "How physical infrastructure, telemetry, and software combine across plant campuses.",
    items: [
      {
        tag: "Energy & Uptime",
        title: "Multi-Shed Electrical Load & Machine Runtime Wallboard",
        context:
          "A multi-shed plant tracks main panel power demand, generator runtime, and critical machine utilization across three shifts via split-core CTs and Modbus meters wired over an isolated OT VLAN.",
        integratedStack:
          "Industrial IoT Gateways + Fiber Backbone + PostgreSQL + Live Next.js Wallboard",
        operationalValue:
          "Immediate visibility into idle energy waste and shift downtime patterns",
      },
      {
        tag: "Logistics & Security",
        title: "Loading-Bay Dispatch Verification & Gatehouse Control",
        context:
          "Warehouse dispatch records automatically bookmark overhead loading-dock IP cameras while biometric/RFID shift gates feed attendance cleanly to HR software.",
        integratedStack:
          "Customized CCTV + Access Control + Custom Dispatch Integration",
        operationalValue:
          "Rapid visual audit trails for shipments and accurate shift rosters",
      },
      {
        tag: "Quality Assistance",
        title: "Fixed-Station Packaging & Label Verification Pilot",
        context:
          "A controlled lighting station on a packaging line runs local ONNX Runtime inference to flag missing batch labels or misaligned seals for immediate operator inspection.",
        integratedStack:
          "Computer Vision + Local Linux Edge Node + Operator Review UI",
        operationalValue:
          "Consistent secondary quality check reducing manual fatigue",
      },
    ],
  },
  process: {
    eyebrow: "Industrial Deployment Process",
    title: "Five Shift-Safe Implementation Stages",
    description:
      "Designed to deploy cleanly without stopping live production schedules.",
    steps: [
      {
        step: "01",
        title: "Plant Walkdown & Protocol Audit",
        detail:
          "Inspect sheds, electrical panels, fiber routes, existing PLCs/meters, and shift maintenance windows.",
      },
      {
        step: "02",
        title: "OT / IT Architecture Blueprint",
        detail:
          "Separate industrial telemetry, CCTV, and office networks with documented fail-safe boundaries.",
      },
      {
        step: "03",
        title: "Single-Line Pilot Validation",
        detail:
          "Verify telemetry accuracy or vision station calibration on one line before plant-wide expansion.",
      },
      {
        step: "04",
        title: "Scheduled Maintenance Rollout",
        detail:
          "Install fiber runs, enclosures, sensors, and gateways cleanly during planned shift shutdowns.",
      },
      {
        step: "05",
        title: "Plant Handover & Support",
        detail:
          "Train plant engineers on dashboards and calibration checks, with optional agreed ongoing support.",
      },
    ],
    sectorNote:
      "GENZ DIGITAL preserves existing industrial safety interlocks and machine warranties by using read-only data extraction or non-invasive external sensors wherever required.",
  },
  faqs: {
    eyebrow: "Manufacturing Solutions FAQ",
    title: "Key Questions From Plant Directors & Industrial Engineers",
    description:
      "Practical answers on legacy machines, plant environments, and phased rollouts.",
    items: [
      {
        question:
          "Can you gather runtime and energy telemetry from older machines without modifying their PLCs?",
        answer:
          "Yes. Non-invasive split-core current sensors, dry-contact status relays, and panel-level Modbus power meters provide reliable runtime and load visibility without altering proprietary machine controllers.",
      },
      {
        question: "Why is optical fiber recommended across large factory compounds?",
        answer:
          "Optical fiber carries high bandwidth cleanly across hundreds of meters between sheds and gatehouses while remaining immune to electromagnetic interference from heavy motors and switchgear.",
      },
      {
        question: "How do you validate a computer vision inspection system before full investment?",
        answer:
          "We begin with a controlled pilot using real lighting and product samples from your line to measure realistic detection precision and operator workflow fit before scaling.",
      },
      {
        question: "Can plant monitoring dashboards run strictly on our on-premise factory server?",
        answer:
          "Yes. Our containerized Linux telemetry and dashboard platforms operate completely on-premise if your policy restricts sending production data to external clouds.",
      },
    ],
  },
  cta: {
    eyebrow: "Industrial Engineering Review",
    title: "Modernizing Plant Telemetry, Fiber Infrastructure, or Facility Security?",
    description:
      "Discuss your factory layout and operational visibility goals with GENZ DIGITAL's industrial engineering team.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore IoT & Industrial IoT",
    secondaryHref: "/services/iot-solutions",
  },
};
