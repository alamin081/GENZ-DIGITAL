import type { InfrastructurePageContent } from "@/components/services/infrastructure";

export const itInfrastructureContent: InfrastructurePageContent = {
  slug: "it-infrastructure",
  canonicalPath: "/services/it-infrastructure",
  divisionSlug: "it-infrastructure-networking",
  divisionTitle: "IT Infrastructure & Data Center",
  breadcrumbLabel: "IT Infrastructure",
  seo: {
    title: "Enterprise IT Infrastructure Planning, Integration & Upgrades in Bangladesh",
    description:
      "GENZ DIGITAL helps businesses plan, deploy, integrate, monitor, and upgrade enterprise IT infrastructure — aligning servers, networks, software systems, and operational continuity across Bangladesh.",
    keywords: [
      "enterprise IT infrastructure Bangladesh",
      "IT infrastructure planning",
      "hardware and software integration",
      "IT infrastructure monitoring",
      "enterprise IT infrastructure upgrades",
    ],
  },
  hero: {
    eyebrow: "IT Infrastructure & Data Center • Core Enterprise IT",
    h1: "Enterprise IT Infrastructure Planned, Integrated & Engineered for Daily Continuity.",
    subtitle:
      "We help growing organizations and multi-site enterprises design, modernize, integrate, and monitor their core IT environments — aligning compute, networking, endpoints, and business software into a manageable whole.",
    highlights: [
      "Vendor-Neutral IT Infrastructure Planning",
      "Hardware, Network & Software Integration",
      "Centralized Telemetry & Infrastructure Monitoring",
      "Low-Disruption Infrastructure Upgrades",
    ],
    visual: {
      src: "/images/solutions/solution-it-networking.webp",
      alt: "Modern enterprise IT equipment room with structured server cabinets and patch panels",
      captionTitle: "Standardized Enterprise IT Foundations",
      captionSubtitle: "Planning • Hardware-Software Integration • Monitoring • Upgrades",
    },
  },
  introduction: {
    eyebrow: "Enterprise IT Architecture",
    title:
      "Fragmented hardware purchases create fragile operations. Cohesive IT infrastructure keeps teams productive as you grow.",
    paragraphs: [
      "Many organizations accumulate servers, switches, storage units, and business applications piecemeal over years of growth. The result is undocumented cabling, single points of failure, inconsistent backups, and slow troubleshooting whenever a critical service degrades.",
      "GENZ DIGITAL approaches enterprise IT infrastructure systematically. Whether establishing IT systems for a new corporate headquarters, unifying branch offices, or modernizing aging equipment, we align physical hardware, network topology, Linux and enterprise software stacks, and monitoring practices around your real operational requirements.",
    ],
    principles: [
      {
        title: "Requirements-Led, Vendor-Neutral Sizing",
        description:
          "We size compute, storage, switching, and backup capacity strictly around current workloads and planned growth — without pushing unnecessary hardware.",
      },
      {
        title: "Hardware & Software Planned Together",
        description:
          "Because our Software Engineering and Infrastructure divisions collaborate directly, server and network layouts are tuned for the applications running on them.",
      },
      {
        title: "Clean Documentation & Handover",
        description:
          "Every deployment includes asset inventories, logical/physical diagrams, IP/VLAN maps, and operational runbooks so internal IT teams retain full visibility.",
      },
    ],
  },
  components: {
    eyebrow: "Infrastructure Components",
    title: "Core Building Blocks of an Enterprise IT Environment",
    description:
      "The physical, logical, and operational layers we design and integrate across corporate and industrial sites.",
    items: [
      {
        code: "COMP 01",
        layer: "Compute Layer",
        name: "Application & Directory Servers",
        description:
          "On-premise or virtualized Linux and enterprise server hosts running internal portals, databases, file shares, and authentication directories.",
        specs: [
          "Workload-matched CPU, memory & redundant disk layouts",
          "Container & virtualization readiness",
          "Structured OS baseline & patch hygiene",
        ],
      },
      {
        code: "COMP 02",
        layer: "Storage & Backup",
        name: "Centralized Storage & Backup Targets",
        description:
          "Shared network storage arrays paired with scheduled local and off-site backup workflows designed for verifiable data recovery.",
        specs: [
          "RAID-protected enterprise storage volumes",
          "Automated snapshot & retention schedules",
          "Documented restore verification drills",
        ],
      },
      {
        code: "COMP 03",
        layer: "Connectivity",
        name: "Core Switching, Routing & Firewalling",
        description:
          "Managed enterprise switches, perimeter firewalls, and segmented VLANs separating user traffic, servers, voice, CCTV, and guest access.",
        specs: [
          "Dual-uplink readiness where required",
          "Departmental & device VLAN isolation",
          "Encrypted branch-to-HQ VPN connectivity",
        ],
      },
      {
        code: "COMP 04",
        layer: "Power Continuity",
        name: "UPS & Clean Equipment Racks",
        description:
          "Organized wall-mount or floor-standing IT cabinets paired with uninterruptible power protection and clean airflow for core hardware.",
        specs: [
          "Runtime sizing for safe shutdown or generator transfer",
          "Labeled patch panels & tidy cable management",
          "Thermal & humidity visibility inside IT closets",
        ],
      },
      {
        code: "COMP 05",
        layer: "Operations Plane",
        name: "Monitoring, Logging & Alerting",
        description:
          "Centralized telemetry tracking server health, disk utilization, switch links, ISP availability, and service responsiveness.",
        specs: [
          "SNMP & agent-based metric collection",
          "Threshold alerting for proactive maintenance",
          "Capacity trend tracking for future upgrades",
        ],
      },
      {
        code: "COMP 06",
        layer: "Software Bridge",
        name: "Application & Device Integration Layer",
        description:
          "Structured integration linking core IT servers with ERP systems, web portals, biometric attendance, and facility hardware.",
        specs: [
          "Consistent identity & role-based access governance",
          "Clean API and database connectivity",
          "Isolated OT/security device subnets",
        ],
      },
    ],
  },
  capabilities: {
    eyebrow: "Technical Capabilities",
    title: "Five Core Enterprise IT Infrastructure Services",
    description:
      "Delivered according to your technical requirements, facility conditions, and agreed operational scope.",
    items: [
      {
        code: "IT 01",
        title: "Enterprise IT Infrastructure",
        description:
          "End-to-end architecture and deployment of standardized corporate IT environments for offices, campuses, factories, and multi-branch organizations.",
        deliverables: [
          "Server, storage, network & cabinet deployment",
          "Segmented corporate, management & guest networks",
          "Complete as-built diagrams & configuration handover",
        ],
      },
      {
        code: "IT 02",
        title: "IT Infrastructure Planning",
        description:
          "Objective infrastructure audits, capacity modeling, bill-of-materials guidance, and phased modernization blueprints before procurement begins.",
        deliverables: [
          "Current-state bottleneck & single-point-of-failure review",
          "Vendor-neutral hardware & software sizing roadmap",
          "Phased migration & budget prioritization plan",
        ],
      },
      {
        code: "IT 03",
        title: "Hardware & Software Integration",
        description:
          "Unifying physical servers, networking equipment, Linux/container runtimes, business applications, and edge controllers into one dependable environment.",
        deliverables: [
          "Server-to-application staging & database tuning",
          "Cross-system authentication & secure API routing",
          "Integration with surveillance, access, or IoT networks",
        ],
      },
      {
        code: "IT 04",
        title: "Infrastructure Monitoring",
        description:
          "Deploying visibility dashboards and alerting pipelines so technical teams catch disk saturation, thermal spikes, or link drops early.",
        deliverables: [
          "Unified server, storage & network health telemetry",
          "Actionable alert thresholds & escalation routing",
          "Log retention & capacity forecasting views",
        ],
      },
      {
        code: "IT 05",
        title: "Infrastructure Upgrades",
        description:
          "Planned refresh of aging servers, legacy switches, congested cabling, and end-of-life operating systems with structured cutover and rollback plans.",
        deliverables: [
          "Pre-upgrade compatibility & backup verification",
          "Scheduled off-hours cutover execution",
          "Post-upgrade performance & failover validation",
        ],
      },
    ],
  },
  topologyDiagram: {
    eyebrow: "Infrastructure Architecture Illustration",
    title: "Reference Multi-Layer Enterprise IT Topology",
    description:
      "How perimeter routing, core compute/storage, segmented access switching, and centralized monitoring connect cleanly across an enterprise site.",
    nodes: [
      {
        tier: "TIER 01",
        title: "Perimeter & WAN Edge",
        elements: "Dual-ISP Routing • Enterprise Firewall • Branch VPN",
        role: "Filters external traffic, handles ISP failover, and connects branch offices securely.",
      },
      {
        tier: "TIER 02",
        title: "Core Switching & VLAN Fabric",
        elements: "L2/L3 Managed Switches • Fiber Uplinks • VLAN Policy",
        role: "Separates servers, user endpoints, VoIP, IP security, and guest networks cleanly.",
      },
      {
        tier: "TIER 03",
        title: "Compute, Storage & Apps",
        elements: "Linux / Virtualized Hosts • SAN/NAS • Backups",
        role: "Runs internal business portals, databases, directory services, and scheduled backups.",
      },
      {
        tier: "TIER 04",
        title: "Telemetry & Operations",
        elements: "SNMP Monitoring • Log Aggregation • UPS Alerts",
        role: "Tracks uptime, disk health, thermal readings, and bandwidth saturation proactively.",
      },
    ],
    securityRail:
      "Dedicated management VLANs, perimeter firewall rules, role-based administrative access, and verified off-site backups protect both physical servers and hosted business data.",
    footnote:
      "Reference enterprise IT architecture. Exact hardware counts, UPS runtime, and redundancy paths are sized during technical discovery.",
  },
  methodology: {
    eyebrow: "Implementation Methodology",
    title: "Disciplined Rollout With Minimal Operational Disruption",
    description:
      "Structured six-phase delivery built around clear planning, staging, and documented verification.",
    steps: [
      {
        step: "01",
        title: "Infrastructure Audit & Discovery",
        detail:
          "Inventory existing servers, switches, cabling, software workloads, power protection, and operational pain points.",
      },
      {
        step: "02",
        title: "Architecture & Capacity Planning",
        detail:
          "Produce logical network topologies, VLAN schemes, compute/storage sizing, and phased cutover milestones.",
      },
      {
        step: "03",
        title: "Staging & Pre-Configuration",
        detail:
          "Configure servers, firewalls, switches, and monitoring agents in a controlled staging setup prior to site cutover.",
      },
      {
        step: "04",
        title: "Site Installation & Integration",
        detail:
          "Rack equipment cleanly, dress and label cabling, integrate software workloads, and enforce security baselines.",
      },
      {
        step: "05",
        title: "Failover, Backup & Load Verification",
        detail:
          "Test network segmentation, backup restoration, UPS behavior, and monitoring alerts against acceptance criteria.",
      },
      {
        step: "06",
        title: "Documentation & Optional Support",
        detail:
          "Hand over as-built documentation and train internal IT staff, with ongoing technical support available where scoped.",
      },
    ],
  },
  businessApplications: {
    eyebrow: "Business Applications",
    title: "Where Structured IT Infrastructure Drives Daily Stability",
    description:
      "Practical enterprise environments across Bangladesh and regional operations.",
    items: [
      {
        sector: "Corporate Headquarters",
        title: "New Office IT Buildout",
        description:
          "Complete server cabinet, structured LAN/Wi-Fi, firewall segmentation, and local application hosting ready for move-in day.",
        focus: "Turnkey office IT readiness",
      },
      {
        sector: "Multi-Branch Enterprises",
        title: "Branch-to-HQ Standardization",
        description:
          "Consistent network security, encrypted VPN links, and centralized monitoring across regional offices and depots.",
        focus: "Unified multi-site visibility",
      },
      {
        sector: "Manufacturing & Plants",
        title: "IT / OT Infrastructure Separation",
        description:
          "Reliable office IT separated cleanly via firewalls and VLANs from factory automation, CCTV, and attendance networks.",
        focus: "Plant continuity & blast-radius control",
      },
      {
        sector: "Healthcare & Institutions",
        title: "Resilient Operational Systems",
        description:
          "Redundant local infrastructure supporting patient portals, administration databases, and continuous campus connectivity.",
        focus: "Predictable daily service availability",
      },
      {
        sector: "Growing SMEs",
        title: "Legacy IT Modernization",
        description:
          "Replacing ad-hoc unmanaged switches, aging file servers, and manual backups with clean virtualized and monitored systems.",
        focus: "Eliminating single points of failure",
      },
      {
        sector: "Commercial Properties",
        title: "Converged Building IT Core",
        description:
          "Shared architectural planning uniting tenant/office IT infrastructure with BMS, surveillance, and access networks.",
        focus: "Clean multi-system governance",
      },
    ],
  },
  securityAndReliability: {
    eyebrow: "Security & Reliability Considerations",
    title: "Built-In Resilience Without Unverified Promises",
    description:
      "Every infrastructure design incorporates practical defense-in-depth and continuity engineering calibrated to budget and risk.",
    disclaimer:
      "System availability depends on selected redundancy architecture, facility power/ISP conditions, and ongoing maintenance. GENZ DIGITAL does not make unsupported certification claims, vendor-partnership claims, or absolute uptime guarantees outside formally scoped engineering agreements.",
    items: [
      {
        category: "Security",
        title: "Network & Role Segmentation",
        detail:
          "Isolate administrative management interfaces, application servers, user endpoints, and physical security devices on separate VLANs with strict firewall rules.",
      },
      {
        category: "Security",
        title: "Baseline Hardening & Access Hygiene",
        detail:
          "Remove default credentials, enforce key-based or MFA-ready administrative access where supported, and maintain clean firmware and OS update practices.",
      },
      {
        category: "Reliability",
        title: "Single-Point-of-Failure Reduction",
        detail:
          "Identify critical components during planning and apply proportionate redundancy (dual power supplies, RAID storage, dual ISP uplinks) aligned with business risk.",
      },
      {
        category: "Reliability",
        title: "Verifiable Backup & Recovery Discipline",
        detail:
          "Implement structured local and off-site/isolated backup policies paired with periodic test restores rather than unverified backup jobs.",
      },
      {
        category: "Governance",
        title: "Proactive Telemetry & Alerting",
        detail:
          "Continuous monitoring surfaces disk wear, temperature anomalies, and bandwidth saturation early so maintenance stays planned rather than reactive.",
      },
      {
        category: "Governance",
        title: "Complete As-Built Documentation",
        detail:
          "Port mappings, rack elevations, IP allocations, and recovery procedures are documented thoroughly to prevent key-person dependency.",
      },
    ],
  },
  faqs: {
    eyebrow: "IT Infrastructure FAQ",
    title: "Common Questions From IT & Operations Leaders",
    description:
      "Practical clarity on planning, upgrades, vendor neutrality, and ongoing support.",
    items: [
      {
        question:
          "Can GENZ DIGITAL audit and upgrade our existing IT infrastructure without replacing everything?",
        answer:
          "Yes. We start by assessing existing servers, switches, cabling, and workloads to retain healthy equipment and prioritize upgrades where reliability, security, or performance bottlenecks actually exist.",
      },
      {
        question: "Are you tied to a single hardware brand?",
        answer:
          "No. We take a vendor-neutral engineering approach, recommending hardware specifications and architectures based on your workload requirements, local serviceability, and budget.",
      },
      {
        question:
          "Can you coordinate our IT infrastructure with our software applications and CCTV/access systems?",
        answer:
          "Yes. Because GENZ DIGITAL spans software engineering, IT infrastructure, physical security, and IoT automation, we ensure all systems share clean VLAN boundaries, adequate bandwidth, and compatible compute resources.",
      },
      {
        question:
          "How do you minimize downtime during an enterprise infrastructure upgrade?",
        answer:
          "We pre-stage and test replacement equipment beforehand, verify full backups, schedule cutovers during low-usage maintenance windows, and maintain a documented rollback plan.",
      },
      {
        question: "Do you provide ongoing infrastructure monitoring and support?",
        answer:
          "We deploy monitoring dashboards for your internal team and can provide structured ongoing technical support and maintenance where included in an agreed post-deployment service scope.",
      },
    ],
  },
  related: {
    eyebrow: "Related Infrastructure & Security Services",
    title: "Complete Your Enterprise Infrastructure Stack",
    description:
      "Explore specialized data center, networking, cloud, and monitoring capabilities.",
    refs: [
      {
        divisionSlug: "data-center-infrastructure",
        serviceSlug: "data-center-design-implementation",
      },
      {
        divisionSlug: "it-infrastructure-networking",
        serviceSlug: "network-infrastructure",
      },
      {
        divisionSlug: "data-center-infrastructure",
        serviceSlug: "cloud-infrastructure",
      },
      {
        divisionSlug: "data-center-infrastructure",
        serviceSlug: "server-storage-solutions",
      },
      {
        divisionSlug: "data-center-infrastructure",
        serviceSlug: "server-storage-solutions",
      },
      {
        divisionSlug: "it-infrastructure-networking",
        serviceSlug: "infrastructure-monitoring",
      },
    ],
  },
  cta: {
    eyebrow: "Infrastructure Planning & Audit",
    title: "Ready to Plan or Modernize Your Enterprise IT Infrastructure?",
    description:
      "Discuss your site layout, workload capacity, or upgrade roadmap with GENZ DIGITAL's infrastructure engineering team.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore IT Infrastructure & Data Center Division",
    secondaryHref: "/services/it-infrastructure-data-center",
  },
};
