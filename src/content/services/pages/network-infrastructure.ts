import type { InfrastructurePageContent } from "@/components/services/infrastructure";

export const networkInfrastructureContent: InfrastructurePageContent = {
  slug: "network-infrastructure",
  canonicalPath: "/services/network-infrastructure",
  divisionSlug: "it-infrastructure-data-center",
  divisionTitle: "IT Infrastructure & Data Center",
  breadcrumbLabel: "Network Infrastructure",
  seo: {
    title: "Enterprise Network Infrastructure, Structured Cabling & Wi-Fi in Bangladesh",
    description:
      "GENZ DIGITAL designs and implements enterprise networking, structured Cat6A and fiber cabling, LAN and WAN infrastructure, network equipment integration, wireless networks, and network monitoring.",
    keywords: [
      "enterprise network infrastructure Bangladesh",
      "structured cabling Cat6A fiber Bangladesh",
      "LAN and WAN infrastructure",
      "enterprise wireless Wi-Fi deployment",
      "network monitoring and integration",
    ],
  },
  hero: {
    eyebrow: "IT Infrastructure & Data Center • Enterprise Connectivity",
    h1: "Structured Cabling, Resilient LAN/WAN & Enterprise Wireless Networks Built to Scale.",
    subtitle:
      "We engineer high-throughput, segmented corporate and campus networks — from tidy Cat6A and optical fiber cabling to managed switching, WAN resilience, high-density wireless coverage, and continuous network telemetry.",
    highlights: [
      "Structured Cat6A & Optical Fiber Cabling",
      "Segmented Enterprise LAN & Multi-Site WAN",
      "High-Density Enterprise Wireless Coverage",
      "SNMP Network Monitoring & Equipment Integration",
    ],
    visual: {
      src: "/images/services/infra-network.jpg",
      alt: "Immaculate structured Cat6A and optical fiber patch panels inside an enterprise network rack",
      captionTitle: "Clean Physical Craftsmanship & Logical Segmentation",
      captionSubtitle: "Fiber Backbones • L2/L3 Switching • VLAN Isolation • Enterprise Wi-Fi",
    },
  },
  introduction: {
    eyebrow: "Network Engineering Precision",
    title:
      "Every cloud app, video call, IP camera, and server depends on the quality of the underlying network.",
    paragraphs: [
      "Dropped wireless connections, congested uplinks, flat unsegmented LANs, and unlabeled patch racks turn everyday work into constant IT firefighting — and leave networks vulnerable when a single compromised device can see every server on the floor.",
      "GENZ DIGITAL engineers networks from the physical copper and fiber layer all the way up to routing, VLAN/DMZ segmentation, wireless RF planning, and SNMP telemetry — creating clean, predictable connectivity for offices, multi-floor commercial towers, factories, and distributed campuses.",
    ],
    principles: [
      {
        title: "Clean Physical Layer Discipline",
        description:
          "Proper bend radii, neatly dressed patch bundles, tested terminations, and durable port labels make troubleshooting fast years after installation.",
      },
      {
        title: "Segmented by Security & Workload",
        description:
          "Corporate workstations, servers, VoIP, IP surveillance cameras, IoT sensors, and guest Wi-Fi run on cleanly isolated VLANs with controlled inter-VLAN routing.",
      },
      {
        title: "Engineered Wireless Coverage",
        description:
          "Access point placement, channel planning, and PoE switching budgets are calculated for real wall attenuation and concurrent user density — not guesswork.",
      },
    ],
  },
  components: {
    eyebrow: "Network Infrastructure Components",
    title: "Physical & Logical Layers of a Modern Enterprise Network",
    description:
      "Structured components engineered to work cleanly across single floors or sprawling industrial campuses.",
    items: [
      {
        code: "NET 01",
        layer: "Physical Media",
        name: "Structured Cat6A & Optical Fiber Cabling",
        description:
          "Horizontal copper runs to desks/devices and multi-mode or single-mode fiber backbones linking floor MDF/IDF distribution racks.",
        specs: [
          "Dedicated cable trays, conduits & fire-safe routing",
          "Tested patch panels & wall-jack terminations",
          "Consistent rack-to-outlet labeling scheme",
        ],
      },
      {
        code: "NET 02",
        layer: "Switching Fabric",
        name: "Core, Distribution & PoE Access Switches",
        description:
          "Managed L2/L3 switches providing high-throughput uplinks, link aggregation, spanning-tree stability, and PoE power for APs and IP cameras.",
        specs: [
          "10G / fiber uplink aggregation between racks",
          "Calculated PoE power budgets with headroom",
          "VLAN tagging & port-level access controls",
        ],
      },
      {
        code: "NET 03",
        layer: "WAN & Perimeter",
        name: "Routers, Multi-ISP Failover & Site-to-Site VPN",
        description:
          "Perimeter routers and firewalls balancing dual internet circuits and maintaining encrypted tunnels between headquarters, branches, and cloud VPCs.",
        specs: [
          "Automatic primary/secondary ISP failover routing",
          "Encrypted IPSec / WireGuard-class branch VPNs",
          "Traffic shaping & QoS for voice and critical apps",
        ],
      },
      {
        code: "NET 04",
        layer: "Wireless Access",
        name: "Enterprise Wireless Infrastructure",
        description:
          "Centrally managed multi-AP wireless networks providing seamless roaming across offices, conference halls, warehouses, and campus zones.",
        specs: [
          "RF coverage planning & channel interference tuning",
          "Separate encrypted corporate & captive guest SSIDs",
          "High-density capacity sizing for meeting spaces",
        ],
      },
      {
        code: "NET 05",
        layer: "Edge Distribution",
        name: "Floor IDF Cabinets & Patch Enclosures",
        description:
          "Compact, lockable wall-mount or floor cabinets per wing or building housing access switches, fiber patch boxes, and local UPS backup.",
        specs: [
          "Tidy patch cord dressing & ventilation",
          "Local UPS protecting PoE phones, APs & cameras",
          "Physical access control for floor closets",
        ],
      },
      {
        code: "NET 06",
        layer: "Observability",
        name: "Network Monitoring & Traffic Telemetry",
        description:
          "Continuous visibility into link status, interface errors, bandwidth utilization, wireless client health, and WAN latency.",
        specs: [
          "SNMP polling & syslog centralization",
          "Proactive alert rules on uplink drops or packet loss",
          "Historical bandwidth utilization reporting",
        ],
      },
    ],
  },
  capabilities: {
    eyebrow: "Technical Capabilities",
    title: "Six Core Enterprise Networking Services",
    description:
      "Covering physical cabling craftsmanship, switching and routing architecture, wireless coverage, and ongoing visibility.",
    items: [
      {
        code: "NET 01",
        title: "Enterprise Networking",
        description:
          "Designing clean hierarchical L2/L3 network topologies engineered for predictable throughput, security segmentation, and easy expansion.",
        deliverables: [
          "Logical IP addressing & VLAN architecture",
          "Redundant core-to-distribution topology design",
          "QoS prioritization for real-time workloads",
        ],
      },
      {
        code: "NET 02",
        title: "Structured Cabling",
        description:
          "Clean installation, termination, dressing, testing, and labeling of Cat6A copper and optical fiber infrastructure across offices and plants.",
        deliverables: [
          "MDF-to-IDF fiber backbone & floor cabling",
          "Patch panel termination & cable tray routing",
          "Continuity testing & complete port documentation",
        ],
      },
      {
        code: "NET 03",
        title: "LAN & WAN Infrastructure",
        description:
          "Connecting multi-floor LAN environments and distributed branch sites through resilient routing, dual-ISP failover, and encrypted VPNs.",
        deliverables: [
          "Multi-ISP failover & load-balancing configuration",
          "Site-to-site encrypted branch connectivity",
          "Clean routing policies & DMZ boundary design",
        ],
      },
      {
        code: "NET 04",
        title: "Network Equipment Integration",
        description:
          "Staging, configuring, and integrating managed switches, firewalls, routers, wireless controllers, and fiber transceivers cleanly into live networks.",
        deliverables: [
          "Pre-deployment staging & configuration hardening",
          "Compatibility integration with existing switching",
          "Documented configuration backups & diagrams",
        ],
      },
      {
        code: "NET 05",
        title: "Network Monitoring",
        description:
          "Deploying SNMP monitoring, link alerting, and traffic visibility so IT teams spot failing ports, ISP jitter, or rogue congestion immediately.",
        deliverables: [
          "Real-time switch, router & AP health dashboards",
          "WAN latency & uptime alerting workflows",
          "Port utilization & capacity planning reports",
        ],
      },
      {
        code: "NET 06",
        title: "Wireless Infrastructure",
        description:
          "Site-surveyed enterprise Wi-Fi deployment ensuring seamless roaming, strong security, and dependable capacity across workspaces and campuses.",
        deliverables: [
          "Coverage planning & AP placement blueprints",
          "Segmented corporate & guest Wi-Fi authentication",
          "Post-installation signal & roaming verification",
        ],
      },
    ],
  },
  topologyDiagram: {
    eyebrow: "Network Architecture Illustration",
    title: "Reference Hierarchical Enterprise Network Diagram",
    description:
      "Three-tier structured connectivity isolating traffic classes cleanly from WAN edge down to endpoints and edge devices.",
    nodes: [
      {
        tier: "WAN EDGE",
        title: "Perimeter Firewall & Multi-ISP",
        elements: "Primary/Backup ISP • Firewall • Site-to-Site VPN",
        role: "Enforces perimeter security, handles ISP failover, and links branch sites.",
      },
      {
        tier: "CORE / DIST",
        title: "Fiber Core & L3 Switching",
        elements: "Redundant Fiber Uplinks • L3 Core • Inter-VLAN Policy",
        role: "Aggregates floor IDFs and server racks at high throughput with clean routing.",
      },
      {
        tier: "ACCESS LAYER",
        title: "Floor PoE Switches & Enterprise Wi-Fi",
        elements: "Cat6A Outlets • PoE Access Switches • Managed APs",
        role: "Connects user workstations, wireless devices, IP cameras, and edge sensors.",
      },
      {
        tier: "TELEMETRY",
        title: "Centralized Network Monitoring",
        elements: "SNMP Telemetry • Syslog • Config Backups",
        role: "Tracks link status, bandwidth trends, and alerts IT on anomalies immediately.",
      },
    ],
    securityRail:
      "Dedicated VLAN isolation across Corporate Users, Servers, Management, IP Surveillance/CCTV, IoT/BMS, and Guest Wi-Fi prevents lateral movement across devices.",
    footnote:
      "Reference network topology. Specific switch counts, fiber distances, and redundancy paths are engineered from physical site surveys.",
  },
  methodology: {
    eyebrow: "Implementation Methodology",
    title: "Six Steps From RF & Cable Survey to Verified Handover",
    description:
      "Precision physical execution paired with disciplined logical configuration.",
    steps: [
      {
        step: "01",
        title: "Physical Site & RF Survey",
        detail:
          "Measure cable runs, inspect risers/trays, identify interference sources, and map user, server, AP, and camera drop counts.",
      },
      {
        step: "02",
        title: "Logical & Physical Network Design",
        detail:
          "Define IP subnets, VLAN boundaries, firewall zones, PoE budgets, fiber trunks, and AP placement drawings.",
      },
      {
        step: "03",
        title: "Structured Cabling & Cabinet Fit-Out",
        detail:
          "Install pathways, pull and terminate Cat6A/fiber cabling cleanly, dress patch panels, and test every cable link.",
      },
      {
        step: "04",
        title: "Equipment Staging & Hardening",
        detail:
          "Pre-configure switches, routers, firewalls, and wireless controllers with baseline security and VLAN policies.",
      },
      {
        step: "05",
        title: "Cutover, Roaming & Failover Testing",
        detail:
          "Verify VLAN isolation, Wi-Fi coverage and handoff, dual-ISP failover, and SNMP monitoring alerts.",
      },
      {
        step: "06",
        title: "Port Map & Network Documentation",
        detail:
          "Deliver labeled port spreadsheets, topology diagrams, and configuration backups — with ongoing support available where scoped.",
      },
    ],
  },
  businessApplications: {
    eyebrow: "Business Applications",
    title: "Dependable Connectivity Across Commercial & Industrial Environments",
    description:
      "Representative environments where structured networking eliminates operational friction.",
    items: [
      {
        sector: "Multi-Floor Corporate Offices",
        title: "High-Density Office LAN & Wi-Fi",
        description:
          "Seamless roaming across desks and boardrooms with clean Cat6A drops, guest Wi-Fi isolation, and dual-ISP resilience.",
        focus: "Uninterrupted collaboration & clean cabling",
      },
      {
        sector: "Factories & Warehouses",
        title: "Campus Fiber & Ruggedized Wi-Fi",
        description:
          "Single-mode fiber rings linking production sheds, offices, and gatehouses alongside segmented CCTV and scanner wireless networks.",
        focus: "Long-distance reliability across buildings",
      },
      {
        sector: "Universities & Schools",
        title: "Campus-Wide Wired & Wireless Backbone",
        description:
          "High-concurrency wireless zones across lecture halls and libraries paired with segmented staff and student VLANs.",
        focus: "High-density concurrent user handling",
      },
      {
        sector: "Hospitals & Clinics",
        title: "Segmented Clinical & Administrative Networks",
        description:
          "Dedicated VLANs separating administrative workstations, clinical systems, medical devices, and visitor Wi-Fi.",
        focus: "Security isolation & dependable roaming",
      },
      {
        sector: "Retail Malls & Showrooms",
        title: "Resilient POS & Surveillance Networking",
        description:
          "Isolated point-of-sale payment subnets, reliable WAN failover, and dedicated PoE networks for IP cameras and counters.",
        focus: "Protected transactions & smooth store operations",
      },
      {
        sector: "Multi-Branch Organizations",
        title: "Encrypted Inter-Branch WAN",
        description:
          "Standardized branch firewalls and site-to-site VPNs giving remote teams reliable access to central HQ applications.",
        focus: "Consistent multi-office connectivity",
      },
    ],
  },
  securityAndReliability: {
    eyebrow: "Security & Reliability Considerations",
    title: "Network Resilience & Defense-in-Depth",
    description:
      "Practical engineering controls that protect availability and reduce attack surface across wired and wireless layers.",
    disclaimer:
      "Network throughput and resilience depend on physical cable quality, ISP service levels, chosen redundancy hardware, and ongoing administration. GENZ DIGITAL does not make unsupported vendor-partnership claims, cabling certifications, or absolute uptime guarantees.",
    items: [
      {
        category: "Security",
        title: "Strict VLAN & Firewall Segmentation",
        detail:
          "Keep guest wireless, IoT sensors, IP surveillance cameras, corporate laptops, and servers strictly isolated with least-privilege inter-VLAN rules.",
      },
      {
        category: "Security",
        title: "Encrypted Wireless & Unused Port Control",
        detail:
          "Enforce strong wireless encryption standards, isolate guest clients from each other, and disable or restrict unused physical switch ports.",
      },
      {
        category: "Reliability",
        title: "Multi-ISP Failover & Redundant Uplinks",
        detail:
          "Eliminate single-carrier dependency with dual-WAN failover routing and redundant fiber links between core and distribution closets where scoped.",
      },
      {
        category: "Reliability",
        title: "Calculated PoE & UPS Power Budgets",
        detail:
          "Prevent brownouts on access points, IP phones, and security cameras by sizing PoE switch capacity and closet UPS runtime accurately.",
      },
      {
        category: "Governance",
        title: "Configuration Backups & Change Hygiene",
        detail:
          "Maintain versioned switch and firewall configuration backups so failed hardware can be swapped and restored swiftly.",
      },
      {
        category: "Governance",
        title: "Continuous SNMP & Link Monitoring",
        detail:
          "Detect flapping fiber ports, high CPU utilization, or ISP packet loss early via centralized telemetry dashboards.",
      },
    ],
  },
  faqs: {
    eyebrow: "Network Infrastructure FAQ",
    title: "Answers on Structured Cabling, Wi-Fi & Segmentation",
    description:
      "Key technical considerations when upgrading or building an enterprise network.",
    items: [
      {
        question:
          "Should we use fiber optics or Cat6A copper between floors and buildings?",
        answer:
          "Cat6A copper is ideal for horizontal workstation, access point, and camera runs within 90–100 meters, while optical fiber is preferred for floor-to-floor risers, inter-building links, high-bandwidth server uplinks, and electrically noisy industrial environments.",
      },
      {
        question:
          "Can we run IP CCTV cameras and corporate computers on the same physical switches?",
        answer:
          "Yes, when properly engineered with managed switches, sufficient PoE/uplink bandwidth, and dedicated VLAN segmentation so surveillance traffic stays isolated from corporate workstation and server subnets — or on separate physical switches where policies require full physical separation.",
      },
      {
        question:
          "Why does our office Wi-Fi drop even when we have a fast internet plan?",
        answer:
          "Slow or dropping Wi-Fi is usually caused by consumer-grade routers, poor access point placement, overlapping RF channels, or unsegmented congestion rather than ISP speed. Proper enterprise AP placement and channel tuning typically resolve these issues.",
      },
      {
        question:
          "Can you clean up and document an existing unlabeled network rack?",
        answer:
          "Yes. We trace and test active links, re-dress patch cables neatly, label panels and endpoints systematically, and deliver an accurate port-mapping and VLAN diagram.",
      },
      {
        question: "Do you integrate firewalls and network security alongside cabling?",
        answer:
          "Yes. Our Network Infrastructure and Cybersecurity divisions work jointly to ensure perimeter firewalls, VPNs, VLAN ACLs, and monitoring are configured cohesively.",
      },
    ],
  },
  related: {
    eyebrow: "Related Infrastructure & Security Services",
    title: "Build End-to-End Connectivity & Protection",
    description:
      "Pair enterprise networking with network security, data centers, cloud interconnects, or IP surveillance.",
    refs: [
      {
        divisionSlug: "cybersecurity-it-consultancy",
        serviceSlug: "network-security",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "data-center-design-implementation",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "it-infrastructure-solutions",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "cloud-infrastructure",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "ip-camera-nvr-systems",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "infrastructure-monitoring",
      },
    ],
  },
  cta: {
    eyebrow: "Network Survey & Architecture Review",
    title: "Need Clean Structured Cabling, Enterprise Wi-Fi, or Resilient LAN/WAN?",
    description:
      "Schedule a technical discussion or site assessment with GENZ DIGITAL's network engineering team.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore Network Security",
    secondaryHref: "/services/cybersecurity-it-consultancy/network-security",
  },
};
