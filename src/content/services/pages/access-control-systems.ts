import type { PhysicalSecurityPageContent } from "@/components/services/security";

export const accessControlSystemsContent: PhysicalSecurityPageContent = {
  slug: "access-control-systems",
  canonicalPath: "/services/access-control-systems",
  divisionSlug: "physical-security-surveillance",
  divisionTitle: "Physical Security & Intelligent Surveillance",
  breadcrumbLabel: "Access Control Systems",
  seo: {
    title: "Enterprise Electronic Access Control, RFID & Smart Entry Systems",
    description:
      "GENZ DIGITAL designs and integrates electronic door access, encrypted RFID access, smart entry turnstiles and barriers, centralized access management, attendance integration, and real-time access event monitoring.",
    keywords: [
      "access control systems Bangladesh",
      "electronic door access control",
      "RFID access control systems",
      "centralized access management",
      "attendance and access control integration",
    ],
  },
  hero: {
    eyebrow: "Physical Security & Surveillance • Access Management",
    h1: "Centralized Electronic Access Control, RFID Credentials & Smart Entry Integration.",
    subtitle:
      "Replace physical keys and manual sign-in logs with structured zone-based access policies — integrating electronic door locks, encrypted RFID credentials, turnstiles, centralized management, attendance sync, and live event monitoring.",
    highlights: [
      "Electronic Door, Turnstile & Gate Access Control",
      "Encrypted Smart-Card & UHF RFID Credentials",
      "Centralized Multi-Zone Policy Management",
      "Workforce Attendance & Live Event Monitoring",
    ],
    visual: {
      src: "/images/homepage/division-security.jpg",
      alt: "Modern corporate lobby with glass-and-steel smart entry turnstiles, emerald access indicator light, and overhead dome camera",
      captionTitle: "Governed Physical Entry & Life-Safety Alignment",
      captionSubtitle: "Zone Policies • Encrypted RFID • Fail-Safe Integration • Audit Trails",
    },
  },
  introduction: {
    eyebrow: "Structured Physical Access Governance",
    title:
      "Physical keys can be copied and lost silently. Engineered electronic access control gives your facility instant, auditable control.",
    paragraphs: [
      "As offices, factories, server rooms, and commercial campuses grow, managing who can enter which door — and during which hours — becomes impossible with mechanical keys and paper registers. Revoking access when a badge is lost or an employee changes departments must take seconds, not lock replacements.",
      "GENZ DIGITAL engineers and integrates complete electronic access control architectures: coordinating fail-safe/fail-secure door hardware, encrypted RFID readers, glass speed-gates, centralized controller management, attendance software synchronization, and real-time access event monitoring.",
    ],
    roleClarityHeading:
      "Independent Access Control Integrator — Clear Responsibilities",
    roleClarityNote:
      "GENZ DIGITAL does not manufacture door controllers, locks, or RFID readers. We design the access architecture, supply/integrate standards-based hardware, and develop custom software links.",
    roleClarity: [
      {
        scope: "Hardware Supply",
        title: "Controller & Lock Specification",
        detail:
          "Specifying third-party access controllers, encrypted RFID readers, magnetic/strike locks, exit switches, and turnstile barriers suited to door types.",
      },
      {
        scope: "Systems Integration",
        title: "Door, Power & Fire-Safety Wiring",
        detail:
          "Integrating controllers onto isolated security VLANs with battery-backed power and mandatory fire-alarm fail-safe release coordination.",
      },
      {
        scope: "Customization",
        title: "Zones, Schedules & Visitor Rules",
        detail:
          "Configuring departmental access groups, shift-based entry windows, anti-passback rules, and temporary visitor badge workflows.",
      },
      {
        scope: "Software Development",
        title: "HR, Attendance & Portal Bridges",
        detail:
          "Engineering custom middleware and web consoles synchronizing door events with HR attendance, visitor management, or security dashboards.",
      },
    ],
  },
  components: {
    eyebrow: "System Components",
    title: "Hardware & Software Elements of Electronic Access Control",
    description:
      "Engineered from the physical door frame to centralized policy administration.",
    items: [
      {
        code: "ACC 01",
        layer: "Access Core",
        name: "IP Door Access Controllers",
        description:
          "Dedicated networked controllers installed on the secure side of doors, storing local credential databases so doors stay operational even if the network drops.",
        highlights: [
          "Local offline decision-making resilience",
          "Tamper-monitored steel enclosures with battery backup",
          "Fire-alarm relay input for emergency fail-safe release",
        ],
      },
      {
        code: "ACC 02",
        layer: "Credential Edge",
        name: "Encrypted RFID & Smart Entry Readers",
        description:
          "Proximity smart-card, keyfob, PIN-pad, and long-range UHF vehicle readers supporting encrypted credentials resistant to simple cloning.",
        highlights: [
          "Encrypted smart-card credential support",
          "Indoor glass-mount & weather-rated exterior readers",
          "Long-range UHF options for vehicle gate barriers",
        ],
      },
      {
        code: "ACC 03",
        layer: "Physical Hardware",
        name: "Electronic Locks, Turnstiles & Barriers",
        description:
          "Electromagnetic locks, electric strikes, drop bolts, glass flap barriers, tripod turnstiles, and boom barriers matched to door frames and traffic volume.",
        highlights: [
          "Matched to glass, aluminum, wood, or steel doors",
          "Emergency break-glass & push-to-exit life-safety hardware",
          "Door-position sensors detecting door-held-open events",
        ],
      },
      {
        code: "ACC 04",
        layer: "Management Plane",
        name: "Centralized Access Management Software",
        description:
          "Single-console administration for issuing credentials, assigning multi-door zone groups, configuring time schedules, and revoking lost badges instantly.",
        highlights: [
          "Instant single-click credential revocation across doors",
          "Time-zone & holiday schedule enforcement",
          "Role-governed admin privileges & change logs",
        ],
      },
      {
        code: "ACC 05",
        layer: "Workforce Sync",
        name: "Attendance & HR Integration Bridge",
        description:
          "Structured synchronization transforming validated entry/exit events into clean attendance logs for HR and payroll systems.",
        highlights: [
          "Multi-branch real-time or scheduled log sync",
          "Shift-rule & late/early exception readiness",
          "Clean REST API export to internal HR software",
        ],
      },
      {
        code: "ACC 06",
        layer: "Monitoring",
        name: "Real-Time Access Event Console",
        description:
          "Live event feed alerting security desks to denied attempts, door-forced-open conditions, door-held-open alarms, and controller faults.",
        highlights: [
          "Live entry/exit audit log with searchable filters",
          "Instant forced-door & propped-door alerting",
          "Emergency muster headcount reporting support",
        ],
      },
    ],
  },
  capabilities: {
    eyebrow: "Technical Capabilities",
    title: "Six Core Access Control Engineering Capabilities",
    description:
      "Built for physical security rigor, emergency life-safety compliance, and clean software integration.",
    items: [
      {
        code: "AC 01",
        title: "Electronic Door Access",
        description:
          "End-to-end engineering of single-door, multi-floor, and restricted-room electronic locking systems with proper fail-safe life-safety wiring.",
        deliverables: [
          "Door-by-door hardware & lock compatibility schedule",
          "Controller installation on secure side of doors",
          "Emergency egress & fire-panel release coordination",
        ],
      },
      {
        code: "AC 02",
        title: "RFID Access",
        description:
          "Deploying encrypted smart-card badges, keyfobs, and UHF vehicle tags with structured badge lifecycle governance.",
        deliverables: [
          "Encrypted card encoding & anti-cloning guidance",
          "Unified employee ID & door-access card workflows",
          "Instant lost-card deactivation procedures",
        ],
      },
      {
        code: "AC 03",
        title: "Smart Entry Systems",
        description:
          "Integrating architectural glass flap barriers, turnstiles, elevator floor-access relays, and automated parking boom gates.",
        deliverables: [
          "Lobby throughput sizing & barrier integration",
          "Visitor QR/temporary credential entry flows",
          "Vehicle UHF/gate controller coordination",
        ],
      },
      {
        code: "AC 04",
        title: "Centralized Access Management",
        description:
          "Governing dozens or hundreds of doors across floors or branch locations from one role-secured central management server.",
        deliverables: [
          "Multi-zone & multi-branch permission hierarchy",
          "Holiday, shift & contractor expiry schedules",
          "Delegated branch administration with audit logs",
        ],
      },
      {
        code: "AC 05",
        title: "Attendance System Integration",
        description:
          "Connecting designated entry/exit readers cleanly to workforce attendance tracking and HR software via documented APIs.",
        deliverables: [
          "Dedicated attendance-zone mapping vs. internal doors",
          "Automated sync middleware with offline buffering",
          "Audit-ready attendance export formats",
        ],
      },
      {
        code: "AC 06",
        title: "Access Event Monitoring",
        description:
          "Continuous monitoring of door status, denied entries, controller power health, and security alerts for facility operators.",
        deliverables: [
          "Real-time alarm console for forced/propped doors",
          "Optional CCTV camera bookmarking on door alerts",
          "Searchable historical access audit trails",
        ],
      },
    ],
  },
  customization: {
    eyebrow: "Customization Options",
    title: "Adapting Access Control to Your Security Policy",
    description:
      "Configure credentials, entry rules, and software automation around your organization's structure.",
    items: [
      {
        option: "Tiered Zone Security Policies",
        description:
          "Use fast RFID tap entry for general office floors while enforcing dual-factor credentials (RFID + PIN or Biometric) for server rooms, labs, and finance vaults.",
        suitableFor: "Corporate headquarters, banks & data centers",
      },
      {
        option: "Custom Visitor Pre-Registration Portal",
        description:
          "Add a bespoke Next.js visitor portal issuing time-limited lobby access passes linked to host approvals and automatic badge expiry.",
        suitableFor: "Commercial towers & enterprise campuses",
      },
      {
        option: "Anti-Passback & Shift-Window Enforcement",
        description:
          "Prevent credential sharing at turnstiles and restrict contractor or shift access strictly to authorized working hours.",
        suitableFor: "Manufacturing plants & secure facilities",
      },
      {
        option: "Custom HR & ERP Synchronization",
        description:
          "Automatically deactivate door credentials when an employee offboards in HR software, and sync attendance punches cleanly into payroll pipelines.",
        suitableFor: "Multi-branch enterprises & industrial groups",
      },
    ],
  },
  architectureDiagram: {
    eyebrow: "Security System Diagram",
    title: "Reference Centralized Electronic Access Control Architecture",
    description:
      "Secure separation of door-edge readers, resilient local controllers, centralized management, and business software hooks.",
    stages: [
      {
        layer: "DOOR EDGE",
        title: "Readers, Locks & Turnstiles",
        elements: "Encrypted RFID • Door Locks • Exit & Fire Release",
        role: "Authenticates credentials at doors and barriers while honoring emergency egress.",
      },
      {
        layer: "CONTROLLERS",
        title: "Networked Access Controllers",
        elements: "Secure-Side Panels • Battery Backup • Local Cache",
        role: "Makes millisecond entry decisions locally even if central server connectivity drops.",
      },
      {
        layer: "MANAGEMENT",
        title: "Central Access Server",
        elements: "Access VLAN • Zone Schedules • Event Database",
        role: "Distributes credential updates, enforces schedules, and logs every access event.",
      },
      {
        layer: "INTEGRATIONS",
        title: "Monitoring, CCTV & HR Sync",
        elements: "Security Console • Video Bookmarking • HR API",
        role: "Surfaces forced-door alerts with video links and syncs authorized attendance logs.",
      },
    ],
    governanceRail:
      "Controllers mounted strictly inside protected zones, encrypted reader-to-controller paths where supported, fire-alarm fail-safe overrides, and VLAN isolation.",
    footnote:
      "Reference architecture illustration. Life-safety egress hardware and fire-panel interfaces must comply with local building and fire-safety codes.",
  },
  integrations: {
    eyebrow: "Integration Possibilities",
    title: "Extending Access Control Across Security & Operations",
    description:
      "Connecting physical entry governance with surveillance, biometrics, HR, and smart building systems.",
    items: [
      {
        target: "Biometrics",
        title: "Multi-Factor Biometric Upgrades",
        description:
          "Layer fingerprint or facial verification onto high-security zones while keeping unified central policy management.",
      },
      {
        target: "IP Surveillance",
        title: "Door-Event CCTV Correlation",
        description:
          "Link access-denied or forced-door alerts directly to overhead doorway cameras for immediate visual verification.",
      },
      {
        target: "HR & Payroll",
        title: "Automated Workforce Attendance Sync",
        description:
          "Feed validated entry/exit records into HR platforms via structured middleware without manual USB exports.",
      },
      {
        target: "Smart Buildings",
        title: "Elevator & Zone Automation",
        description:
          "Restrict elevator floor buttons by credential role and trigger after-hours zone lighting or HVAC rules.",
      },
      {
        target: "Custom Software",
        title: "Visitor & Contractor Portals",
        description:
          "Build custom web workflows for host-approved visitor badges and contractor compliance expiry.",
      },
      {
        target: "Life Safety",
        title: "Fire Alarm Fail-Safe Integration",
        description:
          "Coordinate emergency unlock relays so magnetic locks and turnstiles release safely during fire alarms or power emergencies.",
      },
    ],
  },
  useCases: {
    eyebrow: "Business Use Cases",
    title: "Practical Access Control Across Commercial & Industrial Sites",
    description:
      "Where electronic access governance replaces manual security gaps.",
    items: [
      {
        sector: "Corporate Offices",
        title: "Lobby Turnstiles & Departmental Doors",
        description:
          "Smooth smart-card lobby entry paired with restricted access for finance, HR, executive, and IT rooms.",
        focus: "Modern entry experience & zone separation",
      },
      {
        sector: "Data Centers & Server Rooms",
        title: "Auditable Restricted-Room Entry",
        description:
          "Logged door access, door-held-open alarms, and dual-factor credential policies protecting core IT infrastructure.",
        focus: "Strict physical audit trail",
      },
      {
        sector: "Manufacturing & Warehouses",
        title: "Gatehouse, Plant & Stockroom Control",
        description:
          "Turnstile shift entry synced with attendance alongside restricted access to high-value raw-material stores.",
        focus: "Workforce flow & inventory protection",
      },
      {
        sector: "Commercial Buildings",
        title: "Multi-Tenant Lobby & Parking Access",
        description:
          "Unified building badges managing main turnstiles, UHF parking barriers, and tenant-specific elevator floors.",
        focus: "Tenant convenience & building governance",
      },
      {
        sector: "Healthcare Facilities",
        title: "Pharmacy, Lab & Restricted Ward Doors",
        description:
          "Controlling access to medication storage, diagnostic labs, and staff-only zones while preserving rapid emergency egress.",
        focus: "Controlled clinical zones",
      },
      {
        sector: "Educational Institutions",
        title: "Lab, Library & Administration Access",
        description:
          "Unified student/staff smart cards governing labs, server closets, and administrative offices.",
        focus: "Scalable campus credentialing",
      },
    ],
  },
  deployment: {
    eyebrow: "Deployment Methodology",
    title: "Structured Site Engineering & Life-Safety Commissioning",
    description:
      "Ensuring reliable door hardware, clean wiring, and verified emergency fail-safes.",
    steps: [
      {
        step: "01",
        title: "Door Schedule & Policy Audit",
        detail:
          "Inspect every door type (glass, steel, wood), frame clearances, traffic flow, fire-safety requirements, and access zones.",
      },
      {
        step: "02",
        title: "Controller, Network & Power Design",
        detail:
          "Map controller placements on secure sides, battery-backed PSU sizing, security VLAN drops, and fire-release relays.",
      },
      {
        step: "03",
        title: "Central Software & Policy Staging",
        detail:
          "Configure zone groups, time schedules, admin roles, and any HR or CCTV integration bridges prior to cutover.",
      },
      {
        step: "04",
        title: "Hardware & Barrier Installation",
        detail:
          "Mount locks, readers, exit switches, door sensors, and turnstiles with clean concealed wiring.",
      },
      {
        step: "05",
        title: "Fail-Safe, Offline & Event Testing",
        detail:
          "Verify emergency break-glass/fire release, offline controller operation during network disconnect, and audit logging.",
      },
      {
        step: "06",
        title: "Badge Enrollment & Admin Handover",
        detail:
          "Train security/HR admins on credential issuance and revocation, with ongoing technical support available where agreed.",
      },
    ],
  },
  privacyAndCompliance: {
    heading: "Privacy, Life Safety & Responsible Access Governance",
    intro:
      "Electronic access systems govern both physical safety and employee entry records and must be implemented responsibly.",
    principles: [
      "Always pair magnetic/electronic locks with compliant emergency egress devices (break-glass, push-to-exit, and fire-alarm release).",
      "Use encrypted RFID smart-card credentials where possible to reduce badge-cloning risk.",
      "Restrict access to historical employee entry/attendance logs strictly to authorized HR and security administrators under RBAC.",
      "Establish clear data-retention periods for access logs aligned with employment and audit requirements.",
      "Isolate access controllers on dedicated security VLANs to prevent unauthorized network manipulation.",
      "Deploying organizations remain responsible for building/fire-code compliance, workplace notice, and applicable data-protection laws.",
    ],
    boundaryNote:
      "GENZ DIGITAL acts as a systems architect and integration partner around standards-based third-party access hardware. We do not manufacture access hardware or claim unverified OEM partnerships.",
  },
  faqs: {
    eyebrow: "Access Control FAQ",
    title: "Common Questions on Electronic Access & RFID Systems",
    description:
      "Practical answers on power outages, fire safety, existing doors, and attendance integration.",
    items: [
      {
        question: "What happens to electronic doors during a power outage or fire alarm?",
        answer:
          "Controllers operate on dedicated battery-backed power supplies for short outages, while life-safety doors use fail-safe locks coordinated with emergency break-glass switches and fire-alarm release relays so people can always exit safely.",
      },
      {
        question:
          "Will doors stop working if the central server or office network goes down?",
        answer:
          "No. Properly engineered IP access controllers cache authorized credential rules locally and continue validating badges and buffering access events until server connectivity returns.",
      },
      {
        question: "Can one employee RFID card handle both door access and attendance?",
        answer:
          "Yes. We configure designated entry/exit readers to feed attendance logs cleanly into your HR system while internal zone readers govern departmental doors using the same encrypted card.",
      },
      {
        question: "Can you install access control on frameless glass office doors?",
        answer:
          "Yes. During the door schedule survey we specify appropriate drop-bolt or magnetic lock brackets designed specifically for frameless or aluminum-framed glass doors.",
      },
      {
        question: "Can we start with RFID access and add biometric readers to specific rooms later?",
        answer:
          "Yes. Because our access architectures use centralized controller management, you can deploy RFID across general zones and add biometric terminals to server rooms or restricted zones whenever needed.",
      },
    ],
  },
  related: {
    eyebrow: "Related Security & Software Services",
    title: "Unify Physical Access With Biometrics, CCTV & Software",
    description:
      "Explore biometric access control, customized CCTV, smart attendance, and custom software integration.",
    refs: [
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "biometric-access-control",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "cctv-camera-solutions",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "customized-cctv-solutions",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "smart-attendance-systems",
      },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "api-system-integration",
      },
      {
        divisionSlug: "it-infrastructure-networking",
        serviceSlug: "network-infrastructure",
      },
    ],
  },
  cta: {
    eyebrow: "Access Control Engineering Review",
    title: "Ready to Upgrade From Physical Keys to Centralized Access Control?",
    description:
      "Share your door count, zone security rules, and attendance integration needs with GENZ DIGITAL's security systems architects.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore Biometric Access Control",
    secondaryHref: "/services/biometric-access-control",
  },
};
