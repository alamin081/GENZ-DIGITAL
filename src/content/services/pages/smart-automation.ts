import { approvedCompanyCapabilities } from "@/config/capabilities";
import type { IotServicePageContent } from "@/components/services/iot";

export const smartAutomationContent: IotServicePageContent = {
  slug: "smart-automation",
  canonicalPath: "/services/smart-automation",
  divisionSlug: "iot-smart-automation",
  divisionTitle: "IoT & Smart Automation",
  breadcrumbLabel: "Smart Automation",
  diagramVariant: "smart-building",
  seo: {
    title: "Smart Building Automation, Energy Monitoring & Facility Control in Bangladesh",
    description:
      "GENZ DIGITAL engineers smart building automation, smart facility monitoring, automated control systems, electrical energy monitoring, integrated dashboards, and business process automation.",
    keywords: [
      "smart building automation Bangladesh",
      "smart facility monitoring",
      "energy monitoring systems Bangladesh",
      "automated building control systems",
      "integrated facility monitoring dashboards",
    ],
  },
  hero: {
    eyebrow: "IoT & Smart Automation • Smart Buildings & Facilities",
    h1: "Smart Building Automation, Energy Visibility & Integrated Facility Control.",
    subtitle:
      "Coordinate HVAC schedules, lighting zones, electrical sub-metering, environmental sensors, and facility workflows inside one unified control platform — engineered to cut waste, improve occupant comfort, and preserve manual fail-safe control.",
    highlights: [
      "Smart Building & Zone Control Integration",
      "Granular Electrical Energy Monitoring",
      "Unified Facility & Security Dashboards",
      "Automated Maintenance & Process Triggers",
    ],
    visual: {
      src: "/images/solutions/solution-iot-smart-systems.webp",
      alt: "Modern smart commercial facility technical environment with structured monitoring and control cabinets",
      captionTitle: "Intelligent Facility Operations & Energy Discipline",
      captionSubtitle: "BACnet / Modbus / MQTT • Energy Metering • Unified BMS Dashboards",
    },
  },
  introduction: {
    eyebrow: "Connected Facility Operations",
    title:
      "Commercial buildings waste significant energy and staff time when HVAC, lighting, power meters, and maintenance workflows run blind.",
    paragraphs: [
      "In many office towers, factories, hospitals, and campuses, air conditioning runs at full load in empty meeting floors, peak electrical demand surprises finance teams only when utility bills arrive, and facility staff learn about pump or power faults after occupants complain.",
      "GENZ DIGITAL integrates standards-based building controllers, energy sub-meters, and environmental sensors with custom facility dashboards and workflow automation — giving building managers clear visibility and scheduled control while preserving physical local overrides and electrical safety interlocks.",
    ],
    principles: [
      {
        title: "Fail-Safe Local Control First",
        description:
          "Automated schedules and remote dashboards never remove physical switches, emergency shutoffs, or manual local overrides required for safe building operation.",
      },
      {
        title: "Measured Energy Accountability",
        description:
          "Floor-by-floor and panel-level sub-metering exposes peak demand spikes, after-hours waste, and abnormal equipment draw with verifiable numbers.",
      },
      {
        title: "Facility Signals Connected to Business Workflows",
        description:
          "When an electrical anomaly, thermal spike, or equipment fault occurs, automated business rules can generate maintenance tickets and notify responsible teams instantly.",
      },
    ],
  },
  capabilityTracks: [
    {
      id: "smart-automation-track",
      eyebrow: "Smart Automation Capabilities",
      title: "Six Core Pillars of Smart Building & Facility Automation",
      description:
        "Bridging physical building subsystems, energy telemetry, operator dashboards, and operational workflows.",
      items: [
        {
          code: "AUTO 01",
          title: "Smart Building Automation",
          description:
            "Coordinated scheduling and occupancy-aware control across commercial HVAC zones, common-area lighting, and building utility systems via BACnet/Modbus gateways.",
          deliverables: [
            "Zone-level scheduling & occupancy logic",
            "BACnet / Modbus controller gateway integration",
            "Preserved local wall overrides & safety interlocks",
          ],
        },
        {
          code: "AUTO 02",
          title: "Smart Facility Monitoring",
          description:
            "Continuous monitoring of ambient temperature, indoor air quality, water tanks, pumps, generators, and critical electrical panels across single or multi-building sites.",
          deliverables: [
            "Unified facility health & utility status maps",
            "Water-leak, pump-fault & generator-run alerting",
            "Historical condition logs for facility audits",
          ],
        },
        {
          code: "AUTO 03",
          title: "Automated Control Systems",
          description:
            "Rule-driven relay and controller actuation for approved lighting banks, exhaust ventilation, irrigation, or load-shedding sequences with strict safety boundaries.",
          deliverables: [
            "Time, sensor-threshold & occupancy control rules",
            "Explicit interlock & manual-override verification",
            "Logged audit trail of every automated command",
          ],
        },
        {
          code: "AUTO 04",
          title: "Energy Monitoring",
          description:
            "Panel- and zone-level electrical metering tracking kWh consumption, peak kW demand, power factor, and generator vs. grid runtime.",
          deliverables: [
            "Modbus smart energy meter & CT integration",
            "Departmental or floor-level energy dashboards",
            "Peak-demand & after-hours waste alerting",
          ],
        },
        {
          code: "AUTO 05",
          title: "Integrated Monitoring Dashboards",
          description:
            "Custom Next.js facility consoles bringing together BMS climate zones, energy meters, server-room telemetry, and security system alerts in one clear interface.",
          deliverables: [
            "Single-pane operator & executive KPI dashboards",
            "Interactive floor-zone status visualization",
            "Role-based access for engineers, managers & tenants",
          ],
        },
        {
          code: "AUTO 06",
          title: "Business Process Automation",
          description:
            "Connecting facility telemetry events directly into maintenance ticketing, preventive service schedules, tenant billing exports, and approval workflows.",
          deliverables: [
            "Automated fault-to-maintenance-ticket creation",
            "Scheduled energy & utility report exports",
            "REST / webhook hooks into ERP or facility portals",
          ],
        },
      ],
    },
  ],
  architecture: {
    eyebrow: "Solution Architecture",
    title: "Reference Smart Building & Facility Automation Architecture",
    description:
      "Uniting physical building subsystems, fail-safe edge controllers, rule engines, and integrated management portals.",
    stages: [
      {
        layer: "LAYER 01",
        title: "Building Subsystems & Meters",
        elements: "HVAC • Lighting Relays • Energy Meters • Sensors",
        role: "Senses environmental/energy conditions and executes local physical actuation safely.",
      },
      {
        layer: "LAYER 02",
        title: "BMS & Edge Control Gateway",
        elements: "BACnet • Modbus • MQTT • Local Schedules",
        role: "Bridges building protocols locally and maintains schedules even if external networks drop.",
      },
      {
        layer: "LAYER 03",
        title: "Rules, Telemetry & Storage Core",
        elements: "Python / Node.js • PostgreSQL • Redis",
        role: "Evaluates energy/comfort thresholds, stores historical utility logs, and triggers workflows.",
      },
      {
        layer: "LAYER 04",
        title: "Integrated Dashboards & Process Apps",
        elements: "Facility Console • Energy Reports • Maintenance API",
        role: "Gives facility teams unified control, executive cost visibility, and automated ticketing.",
      },
    ],
    securityRail:
      "Dedicated BMS/OT VLAN isolation, mandatory physical manual overrides on controlled circuits, role-governed control commands, and encrypted management access.",
    footnote:
      "Reference smart building architecture. Integration with existing HVAC chillers, elevators, or electrical panels depends on documented BACnet/Modbus/dry-contact interfaces verified on site.",
  },
  supportedStack: {
    eyebrow: "Supported Hardware & Software",
    title: "Open Building Standards Paired With Custom Facility Software",
    description:
      "Clear boundaries separating standards-based third-party BMS/metering hardware from GENZ DIGITAL's integration and software engineering.",
    groups: [
      {
        category: "Supported Facility Hardware Categories",
        role: "Standards-compliant third-party controllers, meters, and sensors specified per site",
        items: [
          "Smart Electrical Energy Meters & Current Transformers (Modbus)",
          "BACnet / Modbus BMS Interface Gateways",
          "Indoor Temperature, Humidity, CO2 & Occupancy Sensors",
          "Water-Level, Leak-Detection & Utility Status Probes",
          "DIN-Rail Relay & Lighting Zone Control Modules",
          "Linux-Based Local Facility Edge Controllers",
        ],
      },
      {
        category: "Supported Building & Automation Protocols",
        role: "Non-proprietary communication standards avoiding closed vendor lock-in",
        items: [
          ...approvedCompanyCapabilities.iotAndSmartAutomation
            .protocolsAndStandards,
        ],
      },
      {
        category: "Custom Dashboard & Workflow Stack",
        role: "In-house software engineering powering integrated consoles and business automation",
        items: [
          ...approvedCompanyCapabilities.iotAndSmartAutomation
            .softwareAndDataStack,
        ],
      },
      {
        category: "Safety & Network Governance",
        role: "Operational continuity and VLAN isolation across smart building networks",
        items: [
          ...approvedCompanyCapabilities.iotAndSmartAutomation
            .securityAndSafety,
        ],
      },
    ],
    accuracyNotice:
      "GENZ DIGITAL does not manufacture HVAC equipment, electrical switchgear, or proprietary BMS hardware. All electrical panel wiring and high-voltage relay work is coordinated with qualified electrical/MEP engineers, and existing third-party BMS integrations are verified for open protocol support during site discovery.",
  },
  useCases: {
    eyebrow: "Smart Automation Use Cases",
    title: "Connecting Facility Signals to Energy & Operational Savings",
    description:
      "Real-world automation patterns across modern commercial and institutional facilities.",
    items: [
      {
        tag: "Energy Discipline",
        title: "Floor-Level Energy Metering & After-Hours Waste Alerts",
        summary:
          "Identify exactly which floors, chillers, or panels keep drawing heavy load after office hours or during weekends.",
        inputSignal:
          "Panel-mounted Modbus energy meters streaming kW, kWh & power factor",
        actionOutcome:
          "Live cost-trend dashboard & automated after-hours load alerts",
      },
      {
        tag: "Smart Comfort",
        title: "Scheduled & Occupancy-Aware Lighting & Climate Zones",
        summary:
          "Align conference rooms, corridors, and open office floors with working schedules and occupancy presence without losing manual overrides.",
        inputSignal:
          "Zone occupancy, ambient temperature sensors & working-hour schedules",
        actionOutcome:
          "Automated setpoint/lighting schedules with logged manual overrides",
      },
      {
        tag: "Maintenance Automation",
        title: "Automated Utility Fault to Maintenance Ticket Workflow",
        summary:
          "Eliminate delayed fault discovery on booster pumps, generators, water tanks, or server-room cooling units.",
        inputSignal:
          "Dry-contact fault alarms, tank-level floats & thermal threshold breaches",
        actionOutcome:
          "Instant maintenance ticket creation & escalation alert to facility team",
      },
    ],
  },
  industryApplications: {
    eyebrow: "Industry Applications",
    title: "Smart Automation Tailored to Commercial & Institutional Buildings",
    description:
      "Environments where unified facility visibility and energy governance pay continuous dividends.",
    items: [
      {
        sector: "Corporate Towers & Office Parks",
        title: "Multi-Floor Energy & Zone Automation",
        description:
          "Coordinating common-area lighting, floor sub-metering, indoor air quality, and centralized building operations.",
        focus: "Lower utility waste & occupant comfort",
      },
      {
        sector: "Shopping Malls & Commercial Plazas",
        title: "Tenant Sub-Metering & Common-Area BMS",
        description:
          "Automated tenant electricity consumption logging, chilled-water monitoring, and scheduled atrium lighting control.",
        focus: "Transparent billing data & peak-load control",
      },
      {
        sector: "Hospitals & Healthcare Campuses",
        title: "Critical Utility & Environmental Monitoring",
        description:
          "Monitoring medical-store climate, backup generators, water reserves, and HVAC zones with rapid engineering alerts.",
        focus: "Continuous facility reliability",
      },
      {
        sector: "Universities & Campuses",
        title: "Multi-Building Schedule & Energy Management",
        description:
          "Aligning lecture-hall lighting and cooling schedules with academic calendars while tracking building-by-building power use.",
        focus: "Campus-wide energy accountability",
      },
      {
        sector: "Factories & Industrial Estates",
        title: "Substation, Compressor & Utility Automation",
        description:
          "Monitoring transformer loads, power factor, utility pumps, and plant ventilation alongside automated maintenance workflows.",
        focus: "Utility efficiency & proactive upkeep",
      },
      {
        sector: "Smart Residential & Mixed-Use",
        title: "Centralized Common-Facility Control",
        description:
          "Automating parking ventilation, perimeter lighting schedules, pump rooms, and backup power telemetry.",
        focus: "Dependable shared building systems",
      },
    ],
  },
  process: {
    eyebrow: "Implementation Process",
    title: "Six Coordinated Phases With Facility & MEP Teams",
    description:
      "Ensuring safe electrical integration, clean network isolation, and intuitive operator dashboards.",
    steps: [
      {
        step: "01",
        title: "Facility, Panel & BMS Discovery",
        detail:
          "Audit electrical panels, HVAC/lighting zones, existing BMS protocols (BACnet/Modbus), and operational schedules.",
      },
      {
        step: "02",
        title: "Control, Safety & Dashboard Design",
        detail:
          "Define zone rules, fail-safe manual override paths, OT VLAN boundaries, and integrated dashboard layouts.",
      },
      {
        step: "03",
        title: "Pilot Zone Verification",
        detail:
          "Deploy and validate metering, sensor telemetry, and automated schedules on one representative floor or panel first.",
      },
      {
        step: "04",
        title: "Coordinated Electrical & Network Rollout",
        detail:
          "Work alongside qualified MEP/electrical teams for meter/relay installation while deploying gateways and dashboards.",
      },
      {
        step: "05",
        title: "Fail-Safe, Override & Workflow Testing",
        detail:
          "Test power-loss recovery, manual override switches, energy reading accuracy, and automated maintenance ticket flows.",
      },
      {
        step: "06",
        title: "Operations Training & Handover",
        detail:
          "Train building engineers on schedules, alerts, and reporting — with ongoing technical support available where agreed.",
      },
    ],
  },
  faqs: {
    eyebrow: "Smart Automation FAQ",
    title: "Questions Facility & Operations Teams Ask Most",
    description:
      "Practical answers on retrofitting older buildings, manual overrides, and integration.",
    items: [
      {
        question:
          "Can Smart Automation be added to an existing building, or only during new construction?",
        answer:
          "Both are possible. Energy sub-metering, environmental monitoring, utility alerts, and zone-level automation can often be retrofitted into existing commercial buildings during planned maintenance windows with minimal disruption.",
      },
      {
        question:
          "What happens if the automation server goes offline — do lights or air conditioning stop working?",
        answer:
          "No. We design smart building integrations around local edge controllers and preserved manual physical overrides so occupants and building engineers always retain safe local control.",
      },
      {
        question: "Can our smart facility dashboard also display access control or CCTV alerts?",
        answer:
          "Yes. Because GENZ DIGITAL also delivers Physical Security and Custom Software Engineering, we can combine energy/BMS monitoring with access and surveillance event visibility inside one role-governed portal.",
      },
      {
        question: "Can you integrate with existing HVAC chillers or elevators?",
        answer:
          "Where existing chillers, VRF systems, or elevator controllers expose documented BACnet, Modbus, or dry-contact interfaces, yes. We verify exact protocol compatibility during site discovery before finalizing scope.",
      },
      {
        question: "Will automated energy monitoring help identify billing or peak-demand issues?",
        answer:
          "Yes. Sub-metering by floor, panel, or major equipment makes power consumption, after-hours baseline draw, and peak demand transparent so management can take targeted, data-backed action.",
      },
    ],
  },
  related: {
    eyebrow: "Related Engineering Services",
    title: "Connect Smart Automation With IoT, Security & AI",
    description:
      "Build a unified smart facility spanning telemetry, access control, energy monitoring, and process automation.",
    refs: [
      { divisionSlug: "iot-smart-automation", serviceSlug: "iot-solutions" },
      {
        divisionSlug: "iot-smart-automation",
        serviceSlug: "smart-monitoring-systems",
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
    eyebrow: "Smart Facility Assessment",
    title: "Want Clearer Energy Visibility and Smarter Facility Control?",
    description:
      "Discuss your building systems, sub-metering needs, and automation goals with GENZ DIGITAL's engineering team.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore IoT Solutions & Industrial IoT",
    secondaryHref: "/services/iot-solutions",
  },
};
