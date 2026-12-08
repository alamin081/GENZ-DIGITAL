import type { PortfolioProject } from "@/types";

export const infraAndSecurityDemoProjects: readonly PortfolioProject[] = [
  {
    slug: "multi-site-enterprise-campus-fiber-and-network-modernization",
    canonicalPath:
      "/portfolio/multi-site-enterprise-campus-fiber-and-network-modernization",
    isDemonstration: true,
    demonstrationLabel: "Demonstration Project",
    category: "it-infrastructure",
    categoryLabel: "IT Infrastructure",
    title:
      "Multi-Site Campus Fiber Backbone & Segmented Network Modernization",
    clientSector: "Education & Multi-Building Campuses",
    representativeEnvironment:
      "Demonstration Scenario — Multi-Building Institutional Campus",
    relatedIndustrySlug: "education",
    summary:
      "Reference enterprise networking architecture uniting single-mode optical fiber rings, structured Cat6A floor distribution, high-density enterprise Wi-Fi, and strict VLAN segmentation.",
    services: [
      "it-infrastructure-data-center",
      "cybersecurity-it-consultancy",
    ],
    year: "Reference Demo",
    thumbnail: {
      src: "/images/services/infra-network.jpg",
      alt: "Structured Cat6A and fiber-optic enterprise network patch panels and managed switching",
      caption:
        "Reference campus backbone illustrating structured cabling, clean rack dressing, and VLAN isolation.",
    },
    seo: {
      title:
        "Campus Fiber & Segmented Network Modernization (Demo) | Portfolio",
      description:
        "GENZ DIGITAL demonstration project detailing multi-building fiber backbone cabling, managed L2/L3 switching, enterprise Wi-Fi, and VLAN segmentation.",
      keywords: [
        "campus network infrastructure demonstration",
        "structured cabling and fiber optic Bangladesh",
        "enterprise VLAN segmentation architecture",
        "IT infrastructure reference project",
      ],
    },
    technologyTags: [
      "Structured Cat6A & Fiber-Optic Cabling",
      "Enterprise LAN & WAN Switching / Routing",
      "VLAN & DMZ Network Segmentation",
      "Enterprise Wireless Infrastructure",
      "Firewall & Perimeter Hardening",
      "SNMP & Network Telemetry Monitoring",
    ],
    overview: [
      "Growing institutions and corporate campuses often outgrow ad-hoc flat networks built floor by floor — resulting in chronic Wi-Fi dropouts during peak concurrency, unmanaged daisy-chained switches, and undocumented cabling.",
      "This demonstration project outlines a structured three-tier campus network built around redundant single-mode fiber uplinks, labeled Cat6A horizontal runs, dedicated VLANs, and continuous SNMP link health monitoring.",
    ],
    objectives: [
      "Eliminate single-point link bottlenecks between buildings using redundant fiber-optic uplinks.",
      "Isolate administration, staff/student wireless, IP surveillance, VoIP, and guest traffic onto dedicated VLANs.",
      "Support high-density wireless concurrency across lecture halls, conference rooms, and open offices.",
      "Deliver complete cable labeling, port maps, and SNMP visibility for internal IT administrators.",
    ],
    solutionDescription: {
      headline: "Core-Distribution-Access Topology with Clean Physical Discipline",
      paragraphs: [
        "Inter-building trunks transition to armored single-mode optical fiber terminating in tidy wall-mounted or floor-standing IDF racks with UPS backup. Each floor connects via managed PoE+ access switches feeding enterprise access points and workstation drops.",
        "Firewall policies enforce inter-VLAN routing rules so guest devices and IoT/CCTV endpoints can never traverse directly into administrative servers. SNMP telemetry continuously tracks uplink utilization, switch health, and PoE draw from a centralized NOC dashboard.",
      ],
      architectureLayers: [
        {
          layer: "Physical Layer",
          title: "Single-Mode Fiber Trunks & Certified Cat6A Drops",
          detail:
            "Labeled patch panels, surge-protected outdoor runs, and clean cable management across MDF and IDF cabinets.",
        },
        {
          layer: "Switching & Wireless Layer",
          title: "Managed L2/L3 Switching & High-Density Wi-Fi",
          detail:
            "Channel-planned wireless coverage with centralized controller profiles and isolated guest captive routing.",
        },
        {
          layer: "Governance Layer",
          title: "VLAN Isolation, Dual-ISP Failover & SNMP Monitoring",
          detail:
            "Segmented subnets, redundant WAN failover policies, and proactive alerting on link degradation.",
        },
      ],
    },
    keyDeliverables: [
      "Campus RF site survey, logical L2/L3 topology, and IP/VLAN plan",
      "Labeled fiber and Cat6A physical cabling blueprint with rack elevations",
      "Managed switch, firewall, and enterprise Wi-Fi configuration baseline",
      "As-built port schedules and SNMP monitoring setup",
    ],
    deploymentConsiderations: [
      "Equipment models and fiber routing paths are specified vendor-neutrally following physical site inspection.",
      "Reference architectural blueprint — no fabricated bandwidth claims or unverified client names.",
    ],
    relatedServices: [
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "network-infrastructure",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "it-infrastructure-solutions",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "infrastructure-monitoring",
      },
      {
        divisionSlug: "cybersecurity-it-consultancy",
        serviceSlug: "network-security",
      },
    ],
  },
  {
    slug: "high-availability-corporate-server-room-and-datacenter-core",
    canonicalPath:
      "/portfolio/high-availability-corporate-server-room-and-datacenter-core",
    isDemonstration: true,
    demonstrationLabel: "Demonstration Project",
    category: "data-center",
    categoryLabel: "Data Center",
    title: "High-Availability Corporate Server Room & Data Center Core",
    clientSector: "Banking, Finance & Enterprise Headquarters",
    representativeEnvironment:
      "Demonstration Scenario — Mission-Critical On-Premise Server Facility",
    relatedIndustrySlug: "banking-finance",
    summary:
      "Reference data center architecture combining organized server/storage racks, redundant virtualization clusters, UPS and cooling coordination, environmental rack telemetry, and immutable backup design.",
    services: ["it-infrastructure-data-center", "iot-smart-automation"],
    year: "Reference Demo",
    featured: true,
    thumbnail: {
      src: "/images/homepage/division-datacenter.jpg",
      alt: "Precision on-premise enterprise data center racks with structured airflow and power distribution",
      caption:
        "Reference server room core uniting compute redundancy, clean airflow, and environmental telemetry.",
    },
    seo: {
      title:
        "High-Availability Corporate Data Center Core (Demo Architecture) | Portfolio",
      description:
        "GENZ DIGITAL demonstration project showcasing on-premise server room and data center architecture covering rack layout, virtualization, SAN/NAS storage, power/cooling coordination, and thermal telemetry.",
      keywords: [
        "data center design demonstration Bangladesh",
        "corporate server room architecture",
        "enterprise virtualization and SAN storage",
        "rack thermal monitoring and UPS coordination",
      ],
    },
    technologyTags: [
      "Server Room & Data Center Planning",
      "Rack & Cabinet Layout Engineering",
      "Enterprise Compute & Virtualization",
      "SAN / NAS Storage Architecture",
      "Power & Cooling Coordination",
      "Backup & Recovery Architecture",
      "Server Room Rack Thermal & Power Probes",
    ],
    overview: [
      "Many growing enterprises still house mission-critical databases and ERP servers inside cramped utility rooms with tangled power strips, comfort-grade air conditioners, and single-host failure exposure.",
      "This demonstration blueprint illustrates how GENZ DIGITAL engineers resilient, maintainable on-premise server rooms and compact data centers tailored to local power and climate realities in Bangladesh.",
    ],
    objectives: [
      "Eliminate single-server hardware outages through clustered virtualization and redundant RAID/SAN storage.",
      "Establish structured hot/cold airflow alignment, dual-feed rack PDUs, and coordinated UPS/generator continuity.",
      "Implement automated 3-2-1 backup verification with offline or isolated recovery copies.",
      "Monitor rack inlet/exhaust temperatures, humidity, UPS load, and water-leak risks continuously.",
    ],
    solutionDescription: {
      headline: "Physical Resilience Paired with Clean Virtualized Compute",
      paragraphs: [
        "The room blueprint separates high-density server cabinets, structured network distribution racks, and dedicated power/UPS enclosures with clear service clearance. Dual-power-supply hosts connect across independent A/B PDU paths backed by online double-conversion UPS units coordinated with building generator transfer.",
        "At the compute layer, virtualized Linux and enterprise workloads run across redundant host nodes backed by shared SAN/NAS storage and scheduled off-host backup replication. Environmental rack probes stream continuous thermal and leak telemetry directly to IT operations.",
      ],
      architectureLayers: [
        {
          layer: "Facility & Containment Layer",
          title: "Rack Elevations, Dual-Path Power & Cooling Coordination",
          detail:
            "Structured cable trays, A/B metered PDUs, precision airflow planning, and dedicated environmental probes.",
        },
        {
          layer: "Compute & Storage Layer",
          title: "Clustered Virtualization & Redundant SAN/NAS",
          detail:
            "Dual-NIC multipathing, live host failover capability, and snapshot-backed storage tiers.",
        },
        {
          layer: "Continuity & Access Layer",
          title: "Isolated Backups, Out-of-Band Mgmt & Biometric Entry",
          detail:
            "Dedicated management VLAN, tested backup restore drills, and auditable server-room door control.",
        },
      ],
    },
    keyDeliverables: [
      "Data center floorplan, rack elevation drawings, and BTU/kVA sizing brief",
      "Virtualization cluster, storage architecture, and backup recovery plan",
      "Environmental telemetry setup for temperature, humidity, and water leak alerts",
      "Complete as-built documentation and preventive maintenance checklist",
    ],
    deploymentConsiderations: [
      "Civil, electrical switchgear, and precision HVAC mechanical works are coordinated with licensed facility contractors as required by site scope.",
      "Demonstration architecture — does not claim formal third-party data center tier certification.",
    ],
    relatedServices: [
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "data-center-design-implementation",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "server-storage-solutions",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "infrastructure-monitoring",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "biometric-access-control",
      },
    ],
  },
  {
    slug: "centralized-industrial-perimeter-cctv-and-command-room",
    canonicalPath:
      "/portfolio/centralized-industrial-perimeter-cctv-and-command-room",
    isDemonstration: true,
    demonstrationLabel: "Demonstration Project",
    category: "cctv-surveillance",
    categoryLabel: "CCTV & Surveillance",
    title:
      "Centralized Multi-Shed IP CCTV & Security Command Room Architecture",
    clientSector: "Manufacturing, Logistics & Large Facilities",
    representativeEnvironment:
      "Demonstration Scenario — Multi-Building Industrial Compound",
    relatedIndustrySlug: "manufacturing",
    summary:
      "Reference ONVIF IP surveillance architecture uniting perimeter, loading-bay, and gatehouse cameras over dedicated fiber/PoE links into RAID-backed NVR/VMS storage and an ergonomic control room.",
    services: [
      "physical-security-surveillance",
      "it-infrastructure-data-center",
    ],
    year: "Reference Demo",
    featured: true,
    thumbnail: {
      src: "/images/services/security-cctv.jpg",
      alt: "Enterprise IP CCTV camera deployment and structured multi-zone facility surveillance architecture",
      caption:
        "Reference industrial surveillance blueprint spanning perimeter cameras, fiber uplinks, and VMS control room.",
    },
    seo: {
      title:
        "Industrial Perimeter CCTV & Command Room (Demo Architecture) | Portfolio",
      description:
        "GENZ DIGITAL demonstration project illustrating ONVIF IP CCTV coverage planning, dedicated PoE/fiber security networks, RAID retention storage, and centralized control-room monitoring.",
      keywords: [
        "industrial CCTV architecture demonstration",
        "enterprise IP surveillance Bangladesh",
        "VMS control room design",
        "ONVIF NVR storage architecture",
      ],
    },
    technologyTags: [
      "ONVIF-Compliant IP CCTV Architecture",
      "Network Video Recorders (NVR) & RAID Storage",
      "Enterprise Video Management Systems (VMS)",
      "Dedicated PoE & Fiber Surveillance Networks",
      "Surveillance VLAN & Firewall Isolation",
      "Role-Based Viewing & Access Audit Trails",
    ],
    overview: [
      "Large industrial compounds and logistics yards often struggle with blind perimeter corners, low-light glare at vehicle gates, unstable wireless camera bridges, and recording drives that overwrite evidence far too quickly.",
      "This demonstration project outlines a structured, standards-based IP surveillance design built on ONVIF cameras, EMI-immune inter-building fiber links, engineered RAID storage retention, and role-governed operator consoles.",
    ],
    objectives: [
      "Map camera focal lengths and night-vision placement to eliminate blind spots across gates, loading bays, and perimeters.",
      "Isolate all camera streams on a dedicated surveillance VLAN with zero unmanaged public internet exposure.",
      "Calculate exact bitrate, RAID redundancy, and retention days cleanly before hardware procurement.",
      "Equip security teams with a structured multi-display VMS console and auditable clip export controls.",
    ],
    solutionDescription: {
      headline: "Coverage-Engineered ONVIF Surveillance & Hardened Storage",
      paragraphs: [
        "Every camera zone is planned around pixel-density targets — wide dynamic range models for bright/dark loading-dock transitions, weather-sealed perimeter housings, and surge-protected outdoor PoE enclosures linked via optical fiber back to the central security rack.",
        "Recordings land on redundant RAID-configured NVR/VMS servers with configurable retention schedules and privacy-zone masking over adjacent external areas. Operator accounts follow strict role permissions so live monitoring, playback, and clip export are individually logged.",
      ],
      architectureLayers: [
        {
          layer: "Field Camera Layer",
          title: "Zone-Matched ONVIF IP Cameras & Weatherproof Enclosures",
          detail:
            "Perimeter, gatehouse, corridor, and loading-bay optics chosen for lighting reality and environmental sealing.",
        },
        {
          layer: "Transport & Storage Layer",
          title: "Dedicated Fiber/PoE Security VLAN & RAID Retention",
          detail:
            "Isolated surveillance subnet, UPS-backed switches, and retention-sized enterprise NVR/VMS storage.",
        },
        {
          layer: "Command & Governance Layer",
          title: "Centralized Control Room & Role-Based Audit Logs",
          detail:
            "Ergonomic multi-screen viewing wall, bookmarkable incident clips, and encrypted remote viewing over VPN when authorized.",
        },
      ],
    },
    keyDeliverables: [
      "Site camera coverage map, field-of-view schedule, and lighting review",
      "Bitrate, PoE budget, and RAID retention sizing workbook",
      "Isolated surveillance network topology and VMS role permission design",
      "Commissioning test sheets and operator handover documentation",
    ],
    deploymentConsiderations: [
      "GENZ DIGITAL designs and integrates standards-compliant hardware categories; we do not manufacture cameras or claim undisclosed vendor tier partnerships.",
      "All surveillance deployments follow lawful-use boundaries, clear signage, and configurable retention governance.",
    ],
    relatedServices: [
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "customized-cctv-solutions",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "cctv-camera-solutions",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "integrated-security-management",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "network-infrastructure",
      },
    ],
  },
  {
    slug: "hospital-zoned-biometric-and-rfid-access-control",
    canonicalPath: "/portfolio/hospital-zoned-biometric-and-rfid-access-control",
    isDemonstration: true,
    demonstrationLabel: "Demonstration Project",
    category: "access-control",
    categoryLabel: "Access Control",
    title: "Zoned Biometric, RFID & Turnstile Access Control Architecture",
    clientSector: "Healthcare & Sensitive Institutional Facilities",
    representativeEnvironment:
      "Demonstration Scenario — Multi-Floor Hospital & Diagnostic Facility",
    relatedIndustrySlug: "healthcare",
    summary:
      "Reference physical access management architecture protecting pharmacies, diagnostic labs, ICUs, and server rooms using encrypted RFID credentials, optional biometric verification, fire-alarm fail-safe releases, and auditable entry logs.",
    services: ["physical-security-surveillance", "software-engineering"],
    year: "Reference Demo",
    thumbnail: {
      src: "/images/services/security-biometric.jpg",
      alt: "Modern biometric and encrypted RFID access control terminal mounted at a controlled facility entry",
      caption:
        "Reference multi-zone access control system combining encrypted credentials, fail-safe safety, and audit trails.",
    },
    seo: {
      title:
        "Zoned Biometric & RFID Access Control (Demo Architecture) | Portfolio",
      description:
        "GENZ DIGITAL demonstration project outlining zoned physical access control with encrypted RFID cards, biometric terminals, fire-alarm fail-safe interlocks, and HR attendance API sync.",
      keywords: [
        "biometric access control demonstration Bangladesh",
        "hospital zoned RFID access control",
        "fail safe electronic door lock architecture",
        "access control HR integration",
      ],
    },
    technologyTags: [
      "Electronic Door Lock & Fail-Safe Controller Integration",
      "Encrypted RFID & Smart-Card Access",
      "Fingerprint & Facial Recognition Terminal Integration",
      "Centralized Access & Role Policy Management",
      "Workforce Attendance & HR Software API Sync",
      "Biometric Data Minimization & Alternative Credentials",
    ],
    overview: [
      "Hospitals, laboratories, and sensitive corporate floors require effortless passage for authorized staff during emergencies while keeping pharmacies, server rooms, archive vaults, and clinical wards strictly restricted.",
      "This demonstration project details a zoned access-control architecture supporting encrypted smart cards, optional biometric verification for restricted zones, mandatory fire-panel fail-safe release wiring, and clean API synchronization with shift-attendance platforms.",
    ],
    objectives: [
      "Enforce zone-based, time-scheduled entry policies across public, clinical, pharmacy, and IT server areas.",
      "Preserve life-safety compliance by integrating fire-alarm relay releases and manual break-glass overrides on every controlled door.",
      "Support encrypted RFID cards as a practical alternative credential alongside optional biometric enrollment.",
      "Eliminate manual attendance reconciliation via automated, auditable API synchronization to HR software.",
    ],
    solutionDescription: {
      headline: "Safety-First Door Control with Centralized Policy Governance",
      paragraphs: [
        "Access panels reside in locked technical closets rather than inside exterior readers, preventing lock tampering at the doorway. Every controlled door connects through dedicated backup power and hardwired fire-alarm release relays so corridors unlock automatically during emergencies.",
        "Administrators manage role templates centrally: onboarding a nurse, pharmacist, or IT engineer assigns exact permitted doors and shift windows in seconds, while revocation disables physical credentials across all zones immediately.",
      ],
      architectureLayers: [
        {
          layer: "Doorway & Life-Safety Layer",
          title: "Encrypted Readers, Fail-Safe Locks & Fire Interlocks",
          detail:
            "Tamper-resistant reader wiring, break-glass emergency overrides, and automatic fire-alarm release integration.",
        },
        {
          layer: "Controller & Policy Layer",
          title: "Dedicated Access VLAN & Offline-Capable Panels",
          detail:
            "Local credential caching ensures doors honor valid badges even during temporary network outages.",
        },
        {
          layer: "Software & Audit Layer",
          title: "Centralized Management Console & HR API Bridge",
          detail:
            "Immutable door-event logs, visitor pass issuance, and structured shift-attendance export.",
        },
      ],
    },
    keyDeliverables: [
      "Facility door schedule, zone-permission matrix, and fail-safe wiring design",
      "Encrypted RFID and optional biometric enrollment governance policy",
      "Centralized access management server on isolated security subnet",
      "Documented API bridge for HR/attendance synchronization",
    ],
    deploymentConsiderations: [
      "Biometric templates are minimized and stored strictly per organizational consent policies, with encrypted smart-card alternatives always supported.",
      "Illustrative demonstration architecture — door hardware is specified to match physical frame types during site survey.",
    ],
    relatedServices: [
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "access-control-systems",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "biometric-access-control",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "smart-attendance-systems",
      },
    ],
  },
  {
    slug: "smart-commercial-building-energy-and-bms-telemetry",
    canonicalPath:
      "/portfolio/smart-commercial-building-energy-and-bms-telemetry",
    isDemonstration: true,
    demonstrationLabel: "Demonstration Project",
    category: "iot-smart-automation",
    categoryLabel: "IoT & Smart Automation",
    title: "Smart Commercial Building Energy Sub-Metering & BMS Automation",
    clientSector: "Smart Buildings & Commercial Real Estate",
    representativeEnvironment:
      "Demonstration Scenario — Multi-Story Commercial Office Tower",
    relatedIndustrySlug: "smart-buildings",
    summary:
      "Reference IoT and smart automation architecture unifying floor-level Modbus energy sub-metering, air-quality/thermal telemetry, scheduled HVAC/lighting automation, and a single facility operations dashboard.",
    services: ["iot-smart-automation", "software-engineering"],
    year: "Reference Demo",
    thumbnail: {
      src: "/images/homepage/division-iot.jpg",
      alt: "Connected IoT edge gateway, environmental sensors, and smart building telemetry visual",
      caption:
        "Reference smart building stack combining open-protocol telemetry with fail-safe manual overrides.",
    },
    seo: {
      title:
        "Smart Building Energy & BMS Telemetry (Demo Architecture) | Portfolio",
      description:
        "GENZ DIGITAL demonstration project showcasing smart building IoT automation with Modbus energy sub-metering, BACnet/MQTT gateways, and centralized facility dashboards.",
      keywords: [
        "smart building IoT demonstration Bangladesh",
        "Modbus energy sub metering architecture",
        "BMS automation and MQTT telemetry",
        "facility monitoring dashboard project",
      ],
    },
    technologyTags: [
      "MQTT (TLS-Secured Telemetry)",
      "Modbus RTU / Modbus TCP",
      "BACnet / BMS Gateway Interfaces",
      "Linux-Based Industrial Edge Gateways",
      "Electrical Energy Meters & Current Transformers (CT)",
      "PostgreSQL",
      "Next.js",
      "Manual Override & Hardware Fail-Safe Preservation",
    ],
    overview: [
      "Commercial towers often experience soaring electricity bills because chiller schedules, common-area lighting, water pumps, and tenant floor loads operate without granular sub-metering or unified visibility.",
      "This demonstration architecture illustrates how GENZ DIGITAL connects panel-level Modbus meters, environmental sensors, and BMS controllers through Linux edge gateways into one open-standards facility dashboard — while preserving full local manual overrides.",
    ],
    objectives: [
      "Track real-time kW demand, power factor, and generator load per floor, chiller plant, and common utility.",
      "Automate common-area lighting and HVAC zone schedules based on occupancy hours and ambient temperature.",
      "Detect abnormal pump runs, overhead tank levels, or server-room overheating before equipment damage occurs.",
      "Avoid proprietary BMS vendor lock-in through open Modbus, BACnet, and TLS-secured MQTT protocols.",
    ],
    solutionDescription: {
      headline: "Open-Protocol Edge Telemetry + Unified Facility Operations UI",
      paragraphs: [
        "Electrical risers and mechanical plant rooms connect via industrial RS-485 Modbus RTU/TCP buses into hardened Linux edge gateways that buffer data locally during link drops and publish encrypted MQTT telemetry across an isolated OT VLAN.",
        "A containerized PostgreSQL time-series schema and Next.js operations portal present floor-by-floor energy consumption, environmental heatmaps, alarm acknowledgments, and scheduled automation rules — while local wall switches and hardware interlocks remain permanently operable.",
      ],
      architectureLayers: [
        {
          layer: "Field Sensing & Metering Layer",
          title: "Modbus Energy Meters, CTs & Environmental Probes",
          detail:
            "Non-invasive current transformers, power quality meters, CO2/temperature/humidity sensors, and tank/pump relays.",
        },
        {
          layer: "Edge & Protocol Layer",
          title: "Linux Gateways with Store-and-Forward MQTT/TLS",
          detail:
            "Protocol translation from Modbus/BACnet to authenticated TLS telemetry isolated on a dedicated building OT VLAN.",
        },
        {
          layer: "Visualization & Control Layer",
          title: "Unified Next.js Facility Dashboard & Alerting",
          detail:
            "Live utility visibility, scheduled zone rules, threshold notifications, and exportable monthly energy reports.",
        },
      ],
    },
    keyDeliverables: [
      "Building sensor, meter, and BACnet/Modbus point list architecture",
      "Hardened Linux edge gateway configuration and OT/IT firewall rules",
      "Real-time facility energy and environmental monitoring web portal",
      "Fail-safe manual override verification and operations training guide",
    ],
    deploymentConsiderations: [
      "All electrical panel meter installations are executed with qualified electricians under proper lockout/tagout safety procedures.",
      "Demonstration architecture — energy savings depend on baseline operating schedules and facility behavior.",
    ],
    relatedServices: [
      {
        divisionSlug: "iot-smart-automation",
        serviceSlug: "smart-building-automation",
      },
      { divisionSlug: "iot-smart-automation", serviceSlug: "iot-solutions" },
      {
        divisionSlug: "iot-smart-automation",
        serviceSlug: "smart-monitoring-systems",
      },
      {
        divisionSlug: "iot-smart-automation",
        serviceSlug: "hardware-software-integration",
      },
    ],
  },
  {
    slug: "enterprise-network-segmentation-and-security-hardening-blueprint",
    canonicalPath:
      "/portfolio/enterprise-network-segmentation-and-security-hardening-blueprint",
    isDemonstration: true,
    demonstrationLabel: "Demonstration Project",
    category: "cybersecurity",
    categoryLabel: "Cybersecurity",
    title:
      "Enterprise VLAN/DMZ Segmentation & Infrastructure Security Hardening",
    clientSector: "Banking, Finance & Regulated Enterprises",
    representativeEnvironment:
      "Demonstration Scenario — Multi-Branch Enterprise IT & Physical Security Network",
    relatedIndustrySlug: "banking-finance",
    summary:
      "Reference defense-in-depth security architecture separating corporate IT, servers, physical security cameras, IoT devices, and guest Wi-Fi alongside hardened Linux baselines and centralized log visibility.",
    services: [
      "cybersecurity-it-consultancy",
      "it-infrastructure-data-center",
    ],
    year: "Reference Demo",
    thumbnail: {
      src: "/images/homepage/division-cybersecurity.jpg",
      alt: "Defense-in-depth enterprise network segmentation and infrastructure security architecture visual",
      caption:
        "Reference defense-in-depth blueprint isolating high-risk zones and centralizing security telemetry.",
    },
    seo: {
      title:
        "Enterprise Network Segmentation & Hardening (Demo Architecture) | Portfolio",
      description:
        "GENZ DIGITAL demonstration project outlining defense-in-depth VLAN/DMZ segmentation, Linux server hardening, least-privilege administration, and centralized security log integration.",
      keywords: [
        "enterprise network security demonstration Bangladesh",
        "VLAN DMZ segmentation architecture",
        "infrastructure security hardening blueprint",
        "cybersecurity architecture reference project",
      ],
    },
    technologyTags: [
      "Network Security & VLAN / DMZ Segmentation",
      "Infrastructure & Server Hardening",
      "Defense-in-Depth Security Architecture",
      "Structured Security & Configuration Assessments",
      "Security Monitoring & Log Integration",
      "Practical Risk Assessment & Remediation Planning",
    ],
    overview: [
      "Flat corporate networks where staff workstations, public-facing web servers, IP cameras, and biometric controllers share the same subnet dramatically increase lateral movement risk if any single endpoint is compromised.",
      "This demonstration blueprint outlines how GENZ DIGITAL restructures enterprise network boundaries, hardens server configurations, removes default credentials across physical security/IoT hardware, and aggregates security logs for timely incident visibility.",
    ],
    objectives: [
      "Partition corporate users, DMZ web services, core servers, management interfaces, CCTV/access hardware, and guest Wi-Fi into strictly firewalled zones.",
      "Enforce least-privilege access, encrypted administrative tunnels, and MFA-ready remote VPN policies.",
      "Harden Linux server baselines, disable unused ports/services, and eliminate shared default device passwords.",
      "Centralize firewall, authentication, and critical server logs into a structured monitoring and alerting pipeline.",
    ],
    solutionDescription: {
      headline: "Least-Privilege Zones, Hardened Hosts & Auditable Telemetry",
      paragraphs: [
        "Starting with an asset and traffic-flow inventory, the reference design maps explicit east-west and north-south firewall rules allowing only documented application ports between zones. Out-of-band server management (BMC/IPMI) and surveillance/IoT subnets are blocked entirely from direct internet egress.",
        "Servers are provisioned from repeatable hardened Linux baselines with strict SSH key policies, automated security patching workflows, and forwarded syslog/auditd streams feeding centralized security dashboards for anomaly review.",
      ],
      architectureLayers: [
        {
          layer: "Perimeter & Zone Layer",
          title: "VLAN / DMZ Segmentation & Explicit Firewall Policies",
          detail:
            "Default-deny inter-VLAN rules isolating corporate users, DMZ apps, core databases, management ports, and CCTV/IoT hardware.",
        },
        {
          layer: "Host & Identity Layer",
          title: "Hardened Linux Baselines & Least-Privilege Admin Access",
          detail:
            "Key-only SSH, role-separated administrative accounts, encrypted VPN access, and credential rotation standards.",
        },
        {
          layer: "Visibility & Recovery Layer",
          title: "Centralized Log Aggregation & Offline Backup Testing",
          detail:
            "Structured authentication and firewall alerting paired with immutable recovery verification.",
        },
      ],
    },
    keyDeliverables: [
      "Current-state configuration & risk assessment report with prioritized remediation",
      "Target VLAN/DMZ segmentation blueprint and firewall rule matrix",
      "Server and network device hardening checklists",
      "Centralized log forwarding architecture and incident escalation runbook",
    ],
    deploymentConsiderations: [
      "Responsible security notice: strong architecture significantly reduces operational risk but no security control can guarantee absolute immunity from all threats.",
      "Demonstration blueprint only — does not claim formal third-party compliance certification or unapproved offensive testing services.",
    ],
    relatedServices: [
      {
        divisionSlug: "cybersecurity-it-consultancy",
        serviceSlug: "cybersecurity-solutions",
      },
      {
        divisionSlug: "cybersecurity-it-consultancy",
        serviceSlug: "network-security",
      },
      {
        divisionSlug: "cybersecurity-it-consultancy",
        serviceSlug: "infrastructure-security",
      },
      {
        divisionSlug: "cybersecurity-it-consultancy",
        serviceSlug: "security-assessment",
      },
    ],
  },
];
