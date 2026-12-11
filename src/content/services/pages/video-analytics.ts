import { approvedCompanyCapabilities } from "@/config/capabilities";
import type { ServiceLandingPageContent } from "@/components/services/landing";

export const videoAnalyticsContent: ServiceLandingPageContent = {
  slug: "video-analytics",
  canonicalPath: "/services/video-analytics",
  divisionSlug: "ai-intelligent-automation",
  divisionTitle: "AI & Intelligent Automation",
  breadcrumbLabel: "Video Analytics",
  seo: {
    title: "Intelligent Video Analytics — People Counting, Intrusion & Traffic Analytics",
    description:
      "GENZ DIGITAL builds privacy-conscious video analytics systems for people counting, occupancy monitoring, restricted-area intrusion detection, object detection, queue monitoring, vehicle and traffic analytics, and configurable event detection.",
    keywords: [
      "video analytics Bangladesh",
      "people counting and occupancy monitoring",
      "restricted-area intrusion detection CCTV",
      "queue monitoring analytics",
      "vehicle and traffic video analytics",
    ],
  },
  hero: {
    eyebrow: "AI & Intelligent Automation • Live Camera Intelligence",
    h1: "Privacy-Conscious Video Analytics Turning Camera Streams Into Actionable Operational Signals.",
    subtitle:
      "Extract structured operational visibility from ONVIF and RTSP camera networks — spanning anonymous people counting, occupancy monitoring, restricted-area intrusion alerts, queue insights, vehicle analytics, and configurable event rules.",
    highlights: [
      "Anonymous People Counting & Occupancy Metrics",
      "Restricted-Area Intrusion & Configurable Events",
      "Queue Monitoring & Vehicle / Traffic Analytics",
      "Privacy-First, Lawful-Use Local Deployment Design",
    ],
    visual: {
      src: "/images/solutions/solution-physical-security.webp",
      alt: "GENZ DIGITAL intelligent video analytics and enterprise surveillance environment",
      captionTitle: "Real-Time Stream Intelligence & Privacy Controls",
      captionSubtitle: "ONVIF / RTSP • Edge & Server Inference • Role-Governed Alerts",
    },
  },
  introduction: {
    eyebrow: "Operational Video Intelligence",
    title:
      "Security operators cannot watch dozens of live feeds simultaneously — structured event alerts let teams respond to what matters.",
    paragraphs: [
      "Conventional CCTV systems act mainly as passive recorders reviewed only after an incident occurs. Meanwhile, commercial centers, factories, campuses, and smart buildings also need live operational visibility into footfall, zone occupancy, queue congestion, and vehicle flow.",
      "GENZ DIGITAL designs video analytics pipelines that sit cleanly over compliant ONVIF/RTSP camera networks — generating structured counts, occupancy trends, and rule-based alerts for authorized operators while applying privacy-first engineering such as non-identifying analytics, zone masking, and local on-premise execution.",
    ],
    pillars: [
      {
        title: "Non-Identifying Analytics by Default",
        description:
          "People counting, occupancy, queue monitoring, and traffic analytics operate on anonymous bounding detections — without requiring facial recognition or personal biometric tracking.",
      },
      {
        title: "Unified Camera, Network & AI Engineering",
        description:
          "Our AI, Physical Security, and Networking divisions coordinate camera placement, PoE bandwidth, VLAN isolation, and inference server sizing together.",
      },
      {
        title: "Operator-Ready Alerting & Dashboards",
        description:
          "Structured event timelines, configurable quiet hours, and dashboard summaries prevent alert fatigue while preserving human judgment on every incident.",
      },
    ],
  },
  problems: {
    eyebrow: "Facility & Operational Challenges Addressed",
    title: "Moving Beyond Passive Recording Without Creating Surveillance Overreach",
    description:
      "Practical challenges solved when video analytics are properly calibrated and governed.",
    items: [
      {
        number: "01",
        problem: "Operator Fatigue Across Multi-Camera Control Rooms",
        resolution:
          "Surface configurable line-crossing, loitering, or restricted-zone alerts directly to operators so attention focuses on active exceptions rather than blank monitors.",
      },
      {
        number: "02",
        problem: "Lack of Accurate Footfall, Occupancy & Queue Visibility",
        resolution:
          "Generate anonymous directional entry/exit counts, live zone occupancy estimates, and queue-length trends to guide staffing and facility capacity planning.",
      },
      {
        number: "03",
        problem: "Gate Congestion & Untracked Vehicle Movement Across Campuses",
        resolution:
          "Deploy vehicle counting, lane flow monitoring, and gate-event analytics tailored to logistics yards, commercial parking, and industrial entrances.",
      },
      {
        number: "04",
        problem: "Network Bottlenecks & Privacy Risks From Uncontrolled Video Streams",
        resolution:
          "Isolate camera traffic on dedicated VLANs, run inference on local on-premise nodes, mask excluded areas, and retain structured event metrics under strict access control.",
      },
    ],
  },
  capabilities: {
    eyebrow: "Video Analytics Capabilities",
    title: "Seven Specialized Video Analytics Modules",
    description:
      "Each module is calibrated to site geometry and lighting, with clear distinction between standard detection capabilities and site-scoped configurations.",
    items: [
      {
        code: "VA 01",
        maturityLabel: "Available Capability",
        title: "People Counting",
        description:
          "Anonymous directional entry and exit counting across entrances, lobbies, corridors, and retail floors without personal identification.",
        highlights: [
          "Virtual tripwire & directional flow counting",
          "Hourly, daily & multi-entrance aggregated summaries",
          "Calibrated to overhead or angled doorway cameras",
        ],
      },
      {
        code: "VA 02",
        maturityLabel: "Available Capability",
        title: "Occupancy Monitoring",
        description:
          "Estimating live zone occupancy across halls, workspaces, waiting areas, and commercial venues to support comfort, safety, and smart BMS control.",
        highlights: [
          "Threshold alerts when zones approach capacity targets",
          "Privacy-preserving numeric count outputs",
          "Optional integration with Smart Building HVAC/lighting schedules",
        ],
      },
      {
        code: "VA 03",
        maturityLabel: "Available Capability",
        title: "Restricted-Area Intrusion Detection",
        description:
          "Automated alerting when unauthorized movement enters defined server rooms, perimeter zones, roofs, or after-hours operational areas.",
        highlights: [
          "Polygon zone rules & schedule-based arming windows",
          "Instant alert snapshot & timestamped event log for operators",
          "Human operator verification before any security escalation",
        ],
      },
      {
        code: "VA 04",
        maturityLabel: "Available Capability",
        title: "Object Detection",
        description:
          "Detecting specified object classes — such as forklifts, packages, parked equipment, or blocked emergency exits — inside monitored operational zones.",
        highlights: [
          "Zone-specific presence & dwell-duration rules",
          "Configurable sensitivity to reduce wind/shadow noise",
          "Structured event API for facility or security portals",
        ],
      },
      {
        code: "VA 05",
        maturityLabel: "Available Capability",
        title: "Queue Monitoring",
        description:
          "Tracking waiting-line length and dwell-time estimates at service counters, reception desks, hospital intake zones, and retail checkouts.",
        highlights: [
          "Real-time congestion alerts for counter supervisors",
          "Peak-hour trend reporting to optimize staffing shifts",
          "Operates purely on anonymous headcount & zone density",
        ],
      },
      {
        code: "VA 06",
        maturityLabel: "Pilot / Custom Scope",
        title: "Vehicle & Traffic Analytics",
        description:
          "Vehicle classification, directional lane counting, parking bay occupancy, and stopped-vehicle alerting for commercial yards, campuses, and access roads.",
        highlights: [
          "Car, truck, bus & two-wheeler count segmentation",
          "Loading-bay dwell time & gate queue visibility",
          "Outdoor night/weather calibration verified during site pilot",
        ],
      },
      {
        code: "VA 07",
        maturityLabel: "Pilot / Custom Scope",
        title: "Configurable Event Detection",
        description:
          "Custom multi-condition rule combinations (zone + object class + duration + time schedule) engineered around unique facility safety or workflow policies.",
        highlights: [
          "Tailored rules combining camera events with access or IoT signals",
          "Webhook & dashboard integration into authorized consoles",
          "Validated via on-site calibration before operational reliance",
        ],
      },
    ],
  },
  techStack: {
    eyebrow: "Approved Video Analytics Stack",
    title: "Standards-Based Video Ingestion & Local Inference Stack",
    description:
      "Built strictly from GENZ DIGITAL's approved AI, surveillance, and network infrastructure capabilities.",
    groups: [
      {
        category: "Video Stream & Analytics Core",
        role: "Standards-compliant stream ingestion and optimized real-time inference",
        technologies: [
          ...approvedCompanyCapabilities.aiAndVision.computerVisionAndAnalytics,
        ],
      },
      {
        category: "Dashboards, Rules & Event Storage",
        role: "Operator consoles, historical occupancy trends, and alert routing",
        technologies: [
          "Python",
          "TypeScript",
          "Next.js",
          "PostgreSQL",
          "Redis",
          "REST & GraphQL APIs",
        ],
      },
      {
        category: "On-Premise Hosting & Network Isolation",
        role: "Local server execution on dedicated security VLANs with strict access control",
        technologies: [
          ...approvedCompanyCapabilities.aiAndVision.runtimeAndGovernance,
        ],
      },
      {
        category: "Cross-Division Facility Integration",
        role: "Coordinated engineering with surveillance hardware, networking, and smart BMS",
        technologies: [
          "Enterprise IT Infrastructure & Data Centers",
          "Biometric, RFID & Smart Attendance Systems",
          "IoT, MQTT & Hardware Middleware",
          "Enterprise IT Infrastructure & Data Centers",
        ],
      },
    ],
  },
  architectureIllustration: {
    eyebrow: "Technology Architecture Illustration",
    title: "Reference On-Premise Video Analytics Pipeline",
    description:
      "How live IP camera streams are masked, analyzed locally, and converted into governed operational alerts and metrics.",
    stages: [
      {
        step: "STAGE 01",
        title: "Segmented Camera Ingestion",
        component: "ONVIF / RTSP • Dedicated Security VLAN",
        description:
          "Existing or newly installed IP cameras stream over isolated corporate/security network segments.",
      },
      {
        step: "STAGE 02",
        title: "Privacy Masking & Decoding",
        component: "OpenCV • ROI & Exclusion Zones",
        description:
          "Excluded areas are masked immediately in memory; only authorized active zones are analyzed.",
      },
      {
        step: "STAGE 03",
        title: "Local Analytics & Rule Engine",
        component: "ONNX Runtime • Zone & Schedule Rules",
        description:
          "People count, occupancy, queue, intrusion, or vehicle rules evaluate events locally without external cloud upload.",
      },
      {
        step: "STAGE 04",
        title: "Governed Operator Console",
        component: "VMS / Web Dashboard • Retention Controls",
        description:
          "Authorized teams view live metrics and verified alerts under RBAC with configured retention limits.",
      },
    ],
    footnote:
      "Reference architecture illustration. Camera compatibility, lighting, and per-server channel capacity are validated during site discovery.",
  },
  governance: {
    eyebrow: "Capability Clarity, Accuracy & Lawful-Use Governance",
    title: "Privacy-Conscious Design & Realistic Surveillance Analytics",
    description:
      "Responsible video analytics balance operational utility with honest accuracy expectations, data minimization, and lawful deployment.",
    capabilityClarity: {
      heading: "Available vs. Site-Validated Capabilities",
      availablePoints: [
        "Anonymous people counting, zone occupancy monitoring, restricted-area intrusion rules, queue monitoring, and standard object detection over compliant ONVIF/RTSP streams.",
        "Local on-premise Linux deployment with VLAN isolation, RBAC operator dashboards, and structured metric reporting.",
      ],
      scopedOrDemoPoints: [
        "Complex outdoor traffic analytics (heavy rain, low-light glare) and bespoke multi-condition event rules require an on-site camera and pilot validation phase.",
        "Direct integration into third-party proprietary VMS consoles depends on documented vendor APIs or webhook support verified during discovery.",
      ],
    },
    accuracyAndLimits: {
      heading: "Analytics Assist Operators — They Do Not Replace Human Judgment",
      body: "Video analytics accuracy is directly affected by camera mounting height, crowd occlusion, harsh backlighting, weather, and frame rate. GENZ DIGITAL does not claim zero false alarms or 100% detection accuracy. We calibrate zones on site, report expected operating tolerances candidly, and position analytics as a decision-support layer verified by trained human operators.",
    },
    privacyAndLawfulUse: {
      heading: "Privacy-Conscious Implementation & Lawful-Use Considerations",
      intro:
        "GENZ DIGITAL designs surveillance and video analytics systems to support responsible, lawful, and proportionate operational use.",
      principles: [
        "Default to non-identifying analytics (aggregate counts, occupancy figures, queue lengths, and zone alerts) without biometric or facial identification unless separately and lawfully authorized.",
        "Apply permanent privacy masks over neighboring properties, public streets, or non-monitored personal spaces at ingestion.",
        "Prefer on-premise processing and store structured event metadata with strictly configured retention schedules rather than indefinite raw video retention.",
        "Secure camera networks with VLAN segmentation, hardened device credentials, encrypted transport where supported, and Role-Based Access Control (RBAC) with access audit logs.",
        "Clients must ensure transparent site signage/notices, internal data-governance policies, and strict compliance with applicable Bangladesh laws and sector regulations governing monitoring.",
      ],
    },
  },
  process: {
    eyebrow: "Video Analytics Deployment Methodology",
    title: "Site-Calibrated Rollout From Camera Audit to Verified Operation",
    description:
      "Careful engineering across cameras, network bandwidth, compute sizing, and privacy governance.",
    steps: [
      {
        step: "01",
        title: "Site, Camera & Privacy Scope Audit",
        detail:
          "Inspect floor plans, camera angles, lighting cycles, ONVIF/RTSP compatibility, and legal/privacy boundaries.",
      },
      {
        step: "02",
        title: "Network & Compute Sizing",
        detail:
          "Calculate stream bitrates, security VLAN isolation, local inference server specs, and retention storage requirements.",
      },
      {
        step: "03",
        title: "Zone Rules & Privacy Masking Setup",
        detail:
          "Configure counting lines, occupancy polygons, restricted-area schedules, and non-monitored exclusion masks.",
      },
      {
        step: "04",
        title: "On-Site Pilot & Threshold Calibration",
        detail:
          "Test across peak/off-peak traffic and day/night lighting to calibrate detection thresholds and reduce nuisance alerts.",
      },
      {
        step: "05",
        title: "Dashboard & Security Integration",
        detail:
          "Connect analytics outputs to operator dashboards, VMS notifications, or facility reporting portals under RBAC.",
      },
      {
        step: "06",
        title: "Operator Training & Handover",
        detail:
          "Train staff on alert triage, privacy governance, and camera maintenance — with ongoing support available where scoped.",
      },
    ],
  },
  industries: {
    eyebrow: "Business Use Cases",
    title: "Where Privacy-Conscious Video Analytics Add Daily Value",
    description:
      "Practical commercial, industrial, and institutional applications.",
    useCases: [
      {
        industry: "Retail & Shopping Centers",
        scenario:
          "Anonymous entrance footfall counting, floor occupancy trends, and checkout queue-length alerts during peak hours.",
        outcomeFocus: "Data-backed staffing & visitor flow insights",
      },
      {
        industry: "Manufacturing & Warehouses",
        scenario:
          "After-hours restricted-zone intrusion alerts, loading-dock vehicle dwell tracking, and blocked-aisle object detection.",
        outcomeFocus: "Proactive perimeter & yard operational control",
      },
      {
        industry: "Corporate Campuses & Smart Buildings",
        scenario:
          "Lobby occupancy monitoring, server-room perimeter alerts, and anonymized space-utilization metrics feeding BMS.",
        outcomeFocus: "Smarter space & energy management",
      },
      {
        industry: "Healthcare & Public Service Centers",
        scenario:
          "Waiting-room occupancy visibility and reception queue monitoring to reduce patient and visitor wait bottlenecks.",
        outcomeFocus: "Improved visitor flow & counter allocation",
      },
      {
        industry: "Banking & Secure Facilities",
        scenario:
          "Scheduled restricted-area intrusion detection and perimeter event triage integrated with hardened security consoles.",
        outcomeFocus: "Faster verified operator response",
      },
      {
        industry: "Commercial Parking & Logistics Yards",
        scenario:
          "Directional vehicle counting, gate-lane queue visibility, and bay occupancy monitoring.",
        outcomeFocus: "Smoother entry/exit traffic management",
      },
    ],
  },
  showcase: {
    eyebrow: "Reference Demonstrations",
    title: "Sample Video Analytics Architectures",
    description:
      "Clearly labeled demonstration deployments showing how GENZ DIGITAL engineers governed video analytics.",
    notice:
      "These cards represent sample architectural demonstrations illustrating our video analytics capabilities and privacy safeguards. Authorized client projects will be published only with formal consent.",
    items: [
      {
        title: "Commercial Center Footfall, Occupancy & Queue Dashboard",
        domain: "Retail & Commercial",
        summary:
          "A demonstration local analytics suite processing overhead entrance and counter streams to deliver anonymous live occupancy counts and queue-congestion alerts to floor managers.",
        keyComponents: [
          "Non-identifying bounding-box tripwire counting (zero biometric storage)",
          "Hourly footfall & queue-length analytics stored in PostgreSQL",
          "On-premise Linux inference server on isolated VLAN",
        ],
        tags: ["People Counting", "Queue Monitoring", "Privacy-First"],
      },
      {
        title: "Industrial Perimeter & After-Hours Intrusion Alert Console",
        domain: "Facility Security",
        summary:
          "A reference perimeter analytics pipeline applying scheduled zone rules across warehouse gates and sensitive rooms, routing verified alert snapshots directly to control-room operators.",
        keyComponents: [
          "Exclusion masks protecting neighboring external roads",
          "Time-scheduled intrusion polygons & cooldown filtering",
          "Role-governed audit log tracking every operator review",
        ],
        tags: ["ONVIF / RTSP", "Intrusion Detection", "RBAC"],
      },
      {
        title: "Logistics Gate Vehicle Flow & Loading-Bay Monitor",
        domain: "Traffic Analytics",
        summary:
          "A demonstration yard analytics system counting inbound and outbound commercial vehicles by class and tracking bay occupancy durations for dispatch supervisors.",
        keyComponents: [
          "Directional vehicle classification & lane count aggregation",
          "Dwell-time threshold notifications for congested bays",
          "REST API feed into central logistics reporting dashboard",
        ],
        tags: ["Vehicle Analytics", "OpenCV", "ONNX Runtime"],
      },
    ],
  },
  faqs: {
    eyebrow: "Video Analytics FAQ",
    title: "Questions on Cameras, Accuracy & Privacy Compliance",
    description:
      "Clear, transparent answers before deploying video analytics on your facility.",
    items: [
      {
        question:
          "Do people counting and occupancy monitoring use facial recognition?",
        answer:
          "No. Our people counting, occupancy, and queue monitoring modules operate on anonymous object/person detection without extracting facial biometrics or identifying individuals.",
      },
      {
        question:
          "Can video analytics work with our existing IP CCTV cameras?",
        answer:
          "In many cases, yes — provided the cameras support standard ONVIF/RTSP streams and are mounted at suitable angles and resolutions. We test sample streams from your existing cameras during discovery before confirming compatibility.",
      },
      {
        question:
          "How accurate are people counting and intrusion detection in real environments?",
        answer:
          "Accuracy depends heavily on camera height, lighting consistency, crowd density, and obstructions. We never guarantee 100% accuracy; instead, we calibrate each camera view on site and validate realistic tolerances during pilot testing.",
      },
      {
        question:
          "Does video footage need to be uploaded to external cloud servers?",
        answer:
          "No. We typically architect video analytics to run locally on dedicated on-premise Linux servers inside your segmented security VLAN so video streams stay within your facility.",
      },
      {
        question:
          "Can GENZ DIGITAL also design and install the underlying CCTV cameras and network?",
        answer:
          "Yes. Our Physical Security & Intelligent Surveillance and IT Infrastructure divisions handle site-engineered IP CCTV, PoE switching, VLAN segmentation, and NVR/VMS storage alongside the analytics layer.",
      },
    ],
  },
  related: {
    eyebrow: "Related Engineering Services",
    title: "Complete Your Surveillance & Intelligence Architecture",
    description:
      "Connect video analytics with customized IP CCTV, integrated security management, or network segmentation.",
    refs: [
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "computer-vision",
      },
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "ai-solutions",
      },
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "ai-automation",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "customized-cctv-solutions",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "integrated-security-management",
      },
      {
        divisionSlug: "it-infrastructure-networking",
        serviceSlug: "network-infrastructure",
      },
    ],
  },
  cta: {
    eyebrow: "Video Analytics Site & Feasibility Review",
    title: "Explore Privacy-Conscious Video Analytics for Your Facility.",
    description:
      "Discuss your camera layout, operational metrics, and governance goals with GENZ DIGITAL's AI and security engineers.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore Physical Security & Surveillance",
    secondaryHref: "/services/physical-security-surveillance",
  },
};
