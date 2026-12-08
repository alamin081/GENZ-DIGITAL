import type { InfrastructurePageContent } from "@/components/services/infrastructure";

export const dataCenterSolutionsContent: InfrastructurePageContent = {
  slug: "data-center-solutions",
  canonicalPath: "/services/data-center-solutions",
  divisionSlug: "it-infrastructure-data-center",
  divisionTitle: "IT Infrastructure & Data Center",
  breadcrumbLabel: "Data Center Solutions",
  seo: {
    title: "Data Center Planning, Server Rooms & Implementation in Bangladesh",
    description:
      "GENZ DIGITAL delivers structured data center planning, server and storage infrastructure, rack and cabinet layouts, power and cooling coordination, environmental monitoring, and turnkey implementation.",
    keywords: [
      "data center solutions Bangladesh",
      "data center planning and implementation",
      "enterprise server room design",
      "rack and cabinet solutions",
      "server and storage infrastructure Bangladesh",
    ],
  },
  hero: {
    eyebrow: "IT Infrastructure & Data Center • Mission-Critical Facilities",
    h1: "Structured Data Center Planning, Server Rooms & Turnkey Facility Implementation.",
    subtitle:
      "We help organizations design and build clean, maintainable server rooms and enterprise data centers — uniting rack architecture, compute and storage infrastructure, power and cooling coordination, and environmental monitoring.",
    highlights: [
      "Data Center Space & Capacity Planning",
      "Enterprise Server, Storage & Rack Solutions",
      "Power Continuity & Precision Cooling Coordination",
      "Environmental Telemetry & Management Visibility",
    ],
    visual: {
      src: "/images/homepage/division-datacenter.jpg",
      alt: "Symmetrical modern enterprise data center corridor with matte-black server racks and clean airflow design",
      captionTitle: "Disciplined Server Room & Data Center Architecture",
      captionSubtitle: "Racks • Compute & Storage • Power/Cooling Coordination • Telemetry",
    },
  },
  introduction: {
    eyebrow: "Facility Engineering Discipline",
    title:
      "A dependable data center balances compute density, clean airflow, power continuity, and effortless physical serviceability.",
    paragraphs: [
      "Overheated server closets, tangled power and fiber cords, undersized UPS capacity, and unmonitored humidity silently shorten hardware life and turn routine maintenance into high-risk downtime events.",
      "GENZ DIGITAL approaches server room and data center implementation with disciplined engineering rigor — planning floor layouts, rack elevations, hot/cold airflow paths, compute and storage clusters, structured overhead or under-floor cabling, and environmental telemetry tailored to your space, workload density, and operational budget.",
    ],
    principles: [
      {
        title: "Thermal & Airflow Hygiene",
        description:
          "Proper rack orientation, blanking panels, structured cable pathways, and cooling coordination prevent hot spots and extend equipment longevity.",
      },
      {
        title: "Scalable Modular Racks & Power",
        description:
          "Cabinet space, PDU circuits, and structured fiber trunks are planned with headroom so adding servers or storage never requires tearing apart existing racks.",
      },
      {
        title: "Continuous Environmental Visibility",
        description:
          "Temperature, humidity, power load, water-leak, and physical access telemetry alert operators before environmental drift harms production hardware.",
      },
    ],
  },
  components: {
    eyebrow: "Data Center Infrastructure Components",
    title: "Integrated Physical & Compute Elements Inside the Facility",
    description:
      "Coordinating every critical subsystem from structural racks to compute clusters and telemetry.",
    items: [
      {
        code: "DC 01",
        layer: "Physical Enclosure",
        name: "Server Racks, Cabinets & Containment",
        description:
          "Perforated enterprise cabinets with vertical/horizontal cable management, blanking plates, lockable doors, and aisle airflow alignment.",
        specs: [
          "Standardized 42U / space-matched rack elevations",
          "Clean separation of power & data cable pathways",
          "Physical key or electronic cabinet access options",
        ],
      },
      {
        code: "DC 02",
        layer: "Compute Core",
        name: "Server & Virtualization Infrastructure",
        description:
          "Rack-mount compute nodes configured for virtualization, containerized Linux services, core databases, and high-availability failover clusters.",
        specs: [
          "Dual power supply & redundant NIC bonding",
          "Out-of-band management isolated on admin VLAN",
          "Sized for CPU, RAM & IOPS growth headroom",
        ],
      },
      {
        code: "DC 03",
        layer: "Data Layer",
        name: "Storage Infrastructure & Backup Vaults",
        description:
          "Dedicated SAN/NAS storage arrays and isolated backup appliances engineered for throughput, redundancy, and rapid disaster recovery.",
        specs: [
          "Redundant controllers & RAID data protection",
          "Dedicated high-speed storage switching fabric",
          "Immutable or segmented backup target patterns",
        ],
      },
      {
        code: "DC 04",
        layer: "Facility Support",
        name: "Power & Cooling Coordination",
        description:
          "Coordinated electrical load planning, online UPS distribution, dual-feed rack PDUs, generator transfer readiness, and precision HVAC sizing.",
        specs: [
          "kW heat-load & UPS runtime calculation",
          "A/B power distribution to dual-PSU rack gear",
          "Coordinated installation with MEP & HVAC specialists",
        ],
      },
      {
        code: "DC 05",
        layer: "Interconnects",
        name: "Top-of-Rack & Structured Fiber Cabling",
        description:
          "High-density fiber trunks and Cat6A patch links dressed cleanly across overhead trays or raised-floor pathways with full port labeling.",
        specs: [
          "Zero airflow obstruction behind server exhausts",
          "Redundant core-to-rack fiber uplinks",
          "Tested and labeled end-to-end terminations",
        ],
      },
      {
        code: "DC 06",
        layer: "Monitoring & Security",
        name: "DCIM Telemetry & Physical Security",
        description:
          "Rack thermal/humidity sensors, UPS status polling, water-leak detection, biometric door access, and interior IP CCTV monitoring.",
        specs: [
          "Real-time threshold alerting on thermal or power events",
          "Biometric/RFID entry audit logs for server room doors",
          "Unified server + environmental monitoring dashboard",
        ],
      },
    ],
  },
  capabilities: {
    eyebrow: "Technical Capabilities",
    title: "Seven Core Data Center Engineering Capabilities",
    description:
      "Covering every stage from initial room planning to compute deployment, environmental telemetry, and operational handover.",
    items: [
      {
        code: "CAP 01",
        title: "Data Center Planning",
        description:
          "Architectural floor-plan evaluation, rack density calculation, power/thermal budgeting, and phased capacity design tailored to your facility.",
        deliverables: [
          "Room layout & rack elevation drawings",
          "Heat load, power & cabling capacity estimates",
          "Phased expansion & risk mitigation plan",
        ],
      },
      {
        code: "CAP 02",
        title: "Server Infrastructure",
        description:
          "Architecture, deployment, and configuration of enterprise rack servers, virtualization hosts, and containerized compute environments.",
        deliverables: [
          "Compute cluster sizing & virtualization setup",
          "Redundant network bonding & out-of-band isolation",
          "OS hardening & baseline verification",
        ],
      },
      {
        code: "CAP 03",
        title: "Storage Infrastructure",
        description:
          "High-reliability SAN/NAS storage pools, tiered flash/disk layouts, snapshot schedules, and disaster-recovery storage planning.",
        deliverables: [
          "Storage throughput & capacity provisioning",
          "Dedicated storage fabric & multipathing setup",
          "Backup & recovery validation workflows",
        ],
      },
      {
        code: "CAP 04",
        title: "Rack & Cabinet Solutions",
        description:
          "Supply coordination, structured assembly, PDU mounting, blanking panel airflow sealing, and precision dressing of enterprise cabinets.",
        deliverables: [
          "Balanced weight & thermal rack placement",
          "Color-coded power & network patch dressing",
          "Complete rack-unit (U) mapping documentation",
        ],
      },
      {
        code: "CAP 05",
        title: "Power & Cooling Coordination",
        description:
          "Technical load specification and multidisciplinary coordination with electrical, UPS, generator, and precision cooling contractors.",
        deliverables: [
          "Rack kW load & UPS autonomy specification",
          "A/B PDU power distribution design",
          "Airflow containment & cooling sensor placement",
        ],
      },
      {
        code: "CAP 06",
        title: "Monitoring & Management",
        description:
          "Unified visibility across server health, storage pools, UPS status, rack temperature/humidity, and physical server room access.",
        deliverables: [
          "Environmental & hardware telemetry dashboards",
          "Multi-channel critical threshold alerting",
          "Integrated server-room access & surveillance views",
        ],
      },
      {
        code: "CAP 07",
        title: "Data Center Implementation",
        description:
          "Coordinated site execution, equipment installation, structured cabling, commissioning tests, and operational documentation handover.",
        deliverables: [
          "End-to-end site build supervision & installation",
          "Power-failover, thermal & network commissioning checks",
          "Complete as-built schematics & operations handbook",
        ],
      },
    ],
  },
  topologyDiagram: {
    eyebrow: "Data Center Architecture Illustration",
    title: "Reference Layered Server Room & Data Center Architecture",
    description:
      "How physical power/cooling, racks, compute/storage clusters, and telemetry layers work together cleanly.",
    nodes: [
      {
        tier: "LAYER 01",
        title: "Power & Thermal Foundation",
        elements: "Dual Utility/Gen Feed • Online UPS • Precision Cooling",
        role: "Maintains clean, stable power and controlled rack intake temperatures.",
      },
      {
        tier: "LAYER 02",
        title: "Racks & Structured Interconnect",
        elements: "42U Cabinets • A/B PDUs • Fiber & Cat6A Trays",
        role: "Organizes physical hardware with unobstructed airflow and labeled cabling.",
      },
      {
        tier: "LAYER 03",
        title: "Compute, Virtualization & Storage",
        elements: "Server Clusters • SAN/NAS Arrays • Core Switches",
        role: "Hosts enterprise applications, databases, AI workloads, and backup pools.",
      },
      {
        tier: "LAYER 04",
        title: "Telemetry & Facility Control",
        elements: "Environmental Sensors • SNMP/NOC • Biometric Access",
        role: "Monitors thermal, power, hardware health, and physical entry in real time.",
      },
    ],
    securityRail:
      "Physical biometric/RFID door control, interior IP CCTV, out-of-band management VLAN isolation, and encrypted backup policies protect both physical cabinets and hosted data.",
    footnote:
      "Reference architectural model. Specific redundancy levels and MEP scopes are engineered per site requirements and budget.",
  },
  methodology: {
    eyebrow: "Implementation Methodology",
    title: "Six Disciplined Phases for Clean Data Center Delivery",
    description:
      "Coordinating civil/MEP readiness, hardware staging, cabling craftsmanship, and thorough commissioning.",
    steps: [
      {
        step: "01",
        title: "Site Feasibility & Load Assessment",
        detail:
          "Inspect floor loading, ceiling clearance, electrical feeds, HVAC paths, physical security perimeter, and workload requirements.",
      },
      {
        step: "02",
        title: "Detailed Room & Rack Design",
        detail:
          "Finalize rack layouts, elevation diagrams, A/B PDU mapping, fiber tray routes, and environmental sensor placement.",
      },
      {
        step: "03",
        title: "MEP & Facility Coordination",
        detail:
          "Align raised flooring or overhead trays, electrical circuits, UPS units, cooling units, and physical door access readiness.",
      },
      {
        step: "04",
        title: "Rack Installation & Structured Cabling",
        detail:
          "Position cabinets, dress power and fiber/copper runs cleanly, label every termination, and install server/storage gear.",
      },
      {
        step: "05",
        title: "Compute Setup & Commissioning Tests",
        detail:
          "Configure virtualization, storage fabrics, monitoring dashboards, UPS failover behavior, and thermal checks.",
      },
      {
        step: "06",
        title: "Documentation & Handover",
        detail:
          "Deliver as-built drawings, rack U-maps, and maintenance checklists — with ongoing support available where scoped.",
      },
    ],
  },
  businessApplications: {
    eyebrow: "Business Applications",
    title: "Built for Organizations Requiring Dedicated On-Premise Infrastructure",
    description:
      "Environments where local compute, data sovereignty, or facility control make a structured server room essential.",
    items: [
      {
        sector: "Banking & Financial Institutions",
        title: "High-Governance Core Server Rooms",
        description:
          "Physically secured, environmentally monitored facilities hosting core transactional systems, backups, and security consoles.",
        focus: "Physical control & structured resilience",
      },
      {
        sector: "Corporate Groups & Headquarters",
        title: "Centralized Enterprise Server Core",
        description:
          "Consolidating scattered departmental servers into one cooled, neat, virtualized corporate server room.",
        focus: "Simplified management & lower hardware sprawl",
      },
      {
        sector: "Manufacturing & Industrial Parks",
        title: "On-Site Plant Compute & VMS Core",
        description:
          "Dedicated local servers powering ERP operations, industrial IoT telemetry, and high-retention IP CCTV/NVR arrays.",
        focus: "Low-latency local availability",
      },
      {
        sector: "Healthcare & Hospitals",
        title: "Clinical & Imaging Infrastructure Rooms",
        description:
          "Protected local compute and storage supporting hospital management software and medical imaging archives.",
        focus: "Continuous local data access",
      },
      {
        sector: "Universities & Research Campuses",
        title: "Campus Data & Compute Core",
        description:
          "Fiber-connected central cabinets housing academic portals, student directories, and research compute nodes.",
        focus: "Expandable multi-building capacity",
      },
      {
        sector: "Government & Public Sector",
        title: "Sovereign Local Data Facilities",
        description:
          "Structured on-premise facilities keeping sensitive public records and surveillance management inside controlled premises.",
        focus: "Local data residency & audit control",
      },
    ],
  },
  securityAndReliability: {
    eyebrow: "Security & Reliability Considerations",
    title: "Engineering Resilience Without Unsupported Tier or SLA Claims",
    description:
      "Designing proportionate physical security, redundancy, and thermal safeguards aligned to actual site budgets.",
    disclaimer:
      "GENZ DIGITAL designs facilities according to sound engineering practices and your target redundancy scope. We do not claim third-party data center certifications (such as Uptime Institute Tier certification), unauthorized hardware vendor partnerships, or absolute uptime guarantees unless explicitly defined in a separate formal agreement.",
    items: [
      {
        category: "Security",
        title: "Layered Physical Access Control",
        detail:
          "Protect server room doors with biometric/RFID access control, logged entry records, interior IP surveillance, and lockable rack enclosures.",
      },
      {
        category: "Security",
        title: "Isolated Out-of-Band Management",
        detail:
          "Separate server IPMI/BMC, switch management, and PDU interfaces onto hardened administrative VLANs inaccessible from general office networks.",
      },
      {
        category: "Reliability",
        title: "Proportionate Power & Cooling Redundancy",
        detail:
          "Engineer dual-PSU rack feeds, properly sized UPS runtimes, and cooling headroom matched to actual rack kW density.",
      },
      {
        category: "Reliability",
        title: "Clean Cabling & Thermal Discipline",
        detail:
          "Eliminate tangled cable nests that block exhaust fans, trap heat, and cause accidental disconnects during routine servicing.",
      },
      {
        category: "Governance",
        title: "24/7 Environmental Sensor Alerting",
        detail:
          "Continuous monitoring of intake temperature, humidity, power load, and leak detection alerts operations staff early.",
      },
      {
        category: "Governance",
        title: "Disaster Recovery & Off-Site Backup Readiness",
        detail:
          "Pair on-premise compute with structured off-site or hybrid cloud backup synchronization for true site-level resilience.",
      },
    ],
  },
  faqs: {
    eyebrow: "Data Center FAQ",
    title: "Practical Questions on Server Room & Data Center Builds",
    description:
      "Clear answers on space sizing, existing room cleanups, cooling coordination, and scalability.",
    items: [
      {
        question:
          "Do you work on small-to-medium corporate server rooms as well as larger data centers?",
        answer:
          "Yes. Whether you need a clean 2-rack corporate server room with proper UPS, cooling, and access control or a multi-rack enterprise data center implementation, we apply the same structured engineering discipline.",
      },
      {
        question:
          "Can GENZ DIGITAL rehabilitate and reorganize an existing messy server room?",
        answer:
          "Yes. We perform structured server room cleanups — auditing circuits, re-terminating and labeling cabling, optimizing rack placement and airflow, and introducing environmental monitoring during planned maintenance windows.",
      },
      {
        question:
          "How do you handle electrical, UPS, generator, and precision cooling work?",
        answer:
          "We calculate IT power and thermal loads, design the A/B rack distribution and sensor architecture, and coordinate closely with qualified MEP, electrical, and HVAC specialists so IT and facility specs match cleanly.",
      },
      {
        question:
          "Can you integrate biometric access control and CCTV inside the server room?",
        answer:
          "Yes. Our Physical Security & Intelligent Surveillance division integrates biometric door control, rack security, and interior IP cameras alongside our IoT environmental monitoring sensors.",
      },
      {
        question: "Do you supply specific branded servers or remain vendor-neutral?",
        answer:
          "We remain vendor-neutral and specify enterprise-grade server, storage, and rack configurations suited to your workload, local warranty/serviceability in Bangladesh, and budget without implying unauthorized brand partnerships.",
      },
    ],
  },
  related: {
    eyebrow: "Related Infrastructure & Security Services",
    title: "Strengthen Your Data Center Ecosystem",
    description:
      "Pair data center implementation with structured networking, hybrid cloud, IoT monitoring, and physical security.",
    refs: [
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "it-infrastructure-solutions",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "network-infrastructure",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "cloud-infrastructure",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "server-storage-solutions",
      },
      {
        divisionSlug: "iot-smart-automation",
        serviceSlug: "smart-monitoring-systems",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "biometric-access-control",
      },
    ],
  },
  cta: {
    eyebrow: "Data Center Site Consultation",
    title: "Planning a New Server Room or Upgrading a Data Center Facility?",
    description:
      "Share your space constraints, compute density, and reliability targets with GENZ DIGITAL for a grounded engineering review.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore IT Infrastructure",
    secondaryHref: "/services/it-infrastructure",
  },
};
