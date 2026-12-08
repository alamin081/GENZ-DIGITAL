import type { CaseStudyDetail } from "@/types";

export const securityAnalyticsIotCaseStudies: readonly CaseStudyDetail[] = [
  {
    slug: "customized-multi-shed-cctv-and-dispatch-integration",
    canonicalPath:
      "/case-studies/customized-multi-shed-cctv-and-dispatch-integration",
    publicationStatus: "hypothetical-demonstration",
    statusBadgeLabel: "Hypothetical Demonstration",
    projectType: "customized-cctv-integration",
    projectTypeLabel: "Customized CCTV Integration",
    title:
      "Customized Multi-Shed IP CCTV, Control Room & Warehouse Dispatch Integration",
    industry: "Manufacturing & Industrial Operations",
    industrySlug: "manufacturing",
    scenarioContext:
      "Hypothetical Demonstration — Multi-Shed Industrial Factory & Logistics Compound",
    relatedPortfolioSlug:
      "centralized-industrial-perimeter-cctv-and-command-room",
    summary:
      "Reference technical case study showing how ONVIF IP cameras, optical fiber security links, RAID NVR/VMS storage, and webhook dispatch bookmarking unify physical surveillance with warehouse accountability.",
    publishedAt: "2026-12-01",
    services: [
      "physical-security-surveillance",
      "software-engineering",
      "it-infrastructure-data-center",
    ],
    seo: {
      title:
        "Customized Industrial CCTV & Dispatch Integration (Demo Case Study)",
      description:
        "Hypothetical demonstration case study covering customized ONVIF IP CCTV design, fiber security rings, RAID storage math, control rooms, and warehouse dispatch video bookmarking.",
      keywords: [
        "customized CCTV integration case study Bangladesh",
        "industrial multi-shed IP surveillance architecture",
        "VMS dispatch software bookmarking",
        "GENZ DIGITAL physical security demonstration",
      ],
    },
    heroImage: {
      src: "/images/services/security-cctv.jpg",
      alt: "Enterprise IP CCTV camera installation covering industrial loading bays and compound perimeter",
      caption:
        "Reference visual illustrating zone-engineered ONVIF IP surveillance.",
    },
    overview: {
      paragraphs: [
        "This hypothetical demonstration case study outlines a customized IP surveillance deployment for a multi-shed manufacturing and warehouse compound where standard standalone NVRs failed to provide reliable perimeter visibility or shipment verification.",
        "Beyond camera coverage and EMI-immune fiber networking, the solution integrates overhead loading-bay camera timestamps directly with warehouse dispatch records so operations supervisors locate loading clips by challan number in seconds.",
      ],
      scopeSummary: [
        "Coverage-mapped ONVIF IP cameras tailored for bright/dark loading bays and perimeters",
        "Dedicated optical fiber + weatherproof PoE industrial switching on an isolated security VLAN",
        "Engineered RAID-backed VMS/NVR storage sized to explicit retention policies",
        "Custom API/webhook bridge linking dispatch records to VMS event bookmarks",
      ],
    },
    industryContext: {
      headline: "Manufacturing Compounds & Multi-Bay Warehousing",
      summary:
        "Industrial campuses combine long inter-building distances, heavy electrical noise, round-the-clock truck traffic, and high-value finished-goods dispatches.",
      operationalDrivers: [
        "Verifying carton counts and loading integrity rapidly when shipment claims arise",
        "Maintaining clear night visibility at vehicle gates and perimeter walls",
        "Controlling who can view live feeds, scrub history, or export recorded clips",
      ],
    },
    businessChallenge: {
      headline: "Isolated NVRs, Blind Loading Bays & Hours of Manual Footage Scrubbing",
      paragraphs: [
        "Many factories accumulate separate small NVRs in each shed with mismatched timestamps, failing consumer hard drives, and unshielded copper runs that drop cameras whenever heavy machinery starts.",
        "When a buyer disputes a shipment quantity, security staff must scrub through hours of unmarked recordings manually across multiple screens to find the exact loading window.",
      ],
      painPoints: [
        "Glare at open warehouse shutters rendering truck beds dark and unreadable",
        "No centralized disk-health alerting — failed drives discovered only after an incident",
        "Disjointed clocks between warehouse dispatch logs and standalone NVR recorders",
        "Unsecured default camera passwords exposed on shared factory networks",
      ],
    },
    projectRequirements: {
      functional: [
        "Provide unified multi-shed monitoring inside a central ergonomic security control room",
        "Synchronize all cameras and VMS servers via local NTP time servers for exact audit alignment",
        "Link loading-bay dispatch IDs automatically to searchable VMS event bookmarks",
        "Support role-gated authorized remote inspection over encrypted VPN where approved",
      ],
      nonFunctionalAndSecurity: [
        "Dedicated surveillance VLAN firewalled completely from office PCs and public internet",
        "RAID-protected enterprise surveillance drives with automated SMART health alerts",
        "Configurable privacy-zone masking over external neighboring properties",
        "Role-based operator audit trails recording every playback and clip export action",
      ],
    },
    proposedArchitecture: {
      headline: "Isolated Fiber Surveillance Fabric with Operational API Bridge",
      summary:
        "Separating video transport, redundant recording storage, and software integration ensures smooth playback even under peak multi-camera bitrate loads.",
      layers: [
        {
          tier: "Tier 01",
          name: "Zone-Calibrated Field Cameras",
          role: "Wide-dynamic-range loading-bay cameras, perimeter housings, and gatehouse optics.",
          components: [
            "ONVIF-Compliant IP CCTV Architecture",
            "Weatherproof PoE Field Enclosures",
          ],
        },
        {
          tier: "Tier 02",
          name: "Dedicated Fiber & PoE Security Network",
          role: "EMI-immune single-mode fiber rings linking shed switches to the central security rack.",
          components: [
            "Dedicated PoE & Fiber Surveillance Networks",
            "Surveillance VLAN & Firewall Isolation",
          ],
        },
        {
          tier: "Tier 03",
          name: "Centralized VMS & RAID Storage Core",
          role: "Redundant enterprise recording servers with NTP sync and automated retention schedules.",
          components: [
            "Network Video Recorders (NVR) & RAID Storage",
            "Enterprise Video Management Systems (VMS)",
          ],
        },
        {
          tier: "Tier 04",
          name: "Control Room & Dispatch Software Bridge",
          role: "Multi-display operator wallboard and custom web/API middleware bookmarking dispatch events.",
          components: [
            "Custom Web Security Dashboards & API Bridges",
            "Role-Based Viewing & Access Audit Trails",
          ],
        },
      ],
    },
    solutionDesign: {
      headline: "Bitrate Math, Optical Clarity & Searchable Operational Context",
      summary:
        "Good surveillance engineering happens on paper before a single camera bracket is drilled.",
      decisions: [
        {
          title: "WDR Calibration for Loading-Dock Thresholds",
          detail:
            "Camera angles and wide-dynamic-range profiles are tested against daytime exterior glare and interior bay lighting.",
        },
        {
          title: "NTP Time Alignment + Dispatch Webhooks",
          detail:
            "When warehouse software logs a loading start/finish event, middleware calls the VMS API to tag the exact dock camera with the dispatch challan ID.",
        },
        {
          title: "Hardened Device Baseline",
          detail:
            "Every camera receives unique managed credentials, disabled UPnP/cloud P2P tunnels, and locked switch-port assignments.",
        },
      ],
    },
    implementationApproach: {
      summary:
        "Staged by zone so active production and truck loading schedules continue uninterrupted.",
      phases: [
        {
          phase: "Phase 01",
          title: "Site Coverage & Lighting Survey",
          activities:
            "Map camera angles, night illumination, fiber pathways, and retention storage math.",
          gateDeliverable: "Coverage Map & Bitrate/Storage Workbook",
        },
        {
          phase: "Phase 02",
          title: "Security Fiber & Control Room Build",
          activities:
            "Deploy dedicated security fiber links, UPS-backed field cabinets, and central VMS/RAID rack.",
          gateDeliverable: "Network & Storage Health Sign-Off",
        },
        {
          phase: "Phase 03",
          title: "Camera Mounting & Dispatch Bridge QA",
          activities:
            "Aim, focus, mask privacy zones, verify night clarity, and test dispatch-to-VMS bookmarking.",
          gateDeliverable: "Day/Night Image & API Integration Checklist",
        },
        {
          phase: "Phase 04",
          title: "Operator Training & Governance Handover",
          activities:
            "Train security supervisors on role permissions, incident export logs, and health alerts.",
          gateDeliverable: "As-Built Camera Registry & SOP Guide",
        },
      ],
    },
    technologiesAndComponents: [
      {
        group: "Surveillance & Recording",
        items: [
          "ONVIF-Compliant IP CCTV Architecture",
          "Network Video Recorders (NVR) & RAID Storage",
          "Enterprise Video Management Systems (VMS)",
        ],
      },
      {
        group: "Network & Security Governance",
        items: [
          "Dedicated PoE & Fiber Surveillance Networks",
          "Surveillance VLAN & Firewall Isolation",
          "Role-Based Viewing & Access Audit Trails",
          "Configurable Retention & Privacy Zone Masking",
        ],
      },
      {
        group: "Custom Integration",
        items: [
          "Custom Web Security Dashboards & API Bridges",
          "Node.js",
          "PostgreSQL",
        ],
      },
    ],
    integrationDetails: {
      summary:
        "Connects surveillance cleanly to warehouse operations without weakening security network isolation.",
      touchpoints: [
        {
          source: "Warehouse Dispatch System",
          target: "Security API Middleware",
          protocol: "Authenticated REST Webhook (Firewalled Port)",
          purpose:
            "Transmit dispatch challan ID, bay number, and start/end timestamps to tag VMS video.",
        },
        {
          source: "VMS Storage Nodes",
          target: "IT Monitoring Console",
          protocol: "SNMPv3 / Health Alerts",
          purpose:
            "Notify admins immediately upon drive degradation, camera offline status, or PoE faults.",
        },
        {
          source: "Local NTP Server",
          target: "Cameras, VMS & Dispatch Server",
          protocol: "Internal NTP",
          purpose:
            "Keep video timestamps synchronized cleanly with operational software logs.",
        },
      ],
    },
    resultsAndOutcomes: {
      verificationNotice:
        "Hypothetical Demonstration Notice: Retrieval speed and retention compliance are validated during commissioning tests rather than claimed from unverified scenarios.",
      expectedOperationalOutcomes: [
        "Replaces manual multi-hour video scrubbing with direct challan-ID bookmark lookup.",
        "Eliminates silent recording failures through RAID redundancy and automated drive/camera alerts.",
        "Removes default-password and shared-network camera exposure through strict VLAN isolation.",
      ],
      measurableKpiFramework: [
        {
          metric: "Dispatch Clip Retrieval Time",
          measurementMethod:
            "Timed test locating a specific loading event by challan ID during UAT acceptance.",
          statusValue: "Pending Verified Site Commissioning",
        },
        {
          metric: "Continuous Retention Compliance",
          measurementMethod:
            "Automated VMS verification confirming full target retention days remain available across all channels.",
          statusValue: "Pending Verified Deployment",
        },
        {
          metric: "Day & Night Field-of-View Clarity",
          measurementMethod:
            "Signed visual inspection sheet verifying readability across every gate and loading dock.",
          statusValue: "Pending Verified Site Commissioning",
        },
      ],
    },
    gallery: [
      {
        src: "/images/services/security-cctv.jpg",
        alt: "Zone-engineered ONVIF IP surveillance camera protecting industrial compound",
        title: "Perimeter & Loading-Bay Optics",
        caption:
          "Reference visual illustrating weatherproof ONVIF camera deployment.",
      },
      {
        src: "/images/services/security-control-room.jpg",
        alt: "Multi-display enterprise security control room console",
        title: "Centralized VMS Control Room",
        caption:
          "Reference visual illustrating unified multi-shed operator monitoring.",
      },
      {
        src: "/images/homepage/division-security.jpg",
        alt: "Integrated physical security surveillance and network architecture visual",
        title: "Hardened Security Network Layer",
        caption:
          "Reference visual illustrating isolated security VLAN and storage architecture.",
      },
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
    ],
  },
  {
    slug: "privacy-conscious-retail-video-analytics-deployment",
    canonicalPath:
      "/case-studies/privacy-conscious-retail-video-analytics-deployment",
    publicationStatus: "hypothetical-demonstration",
    statusBadgeLabel: "Hypothetical Demonstration",
    projectType: "intelligent-video-analytics",
    projectTypeLabel: "Intelligent Video Analytics",
    title:
      "Privacy-Conscious Multi-Branch Retail Footfall & Queue Video Analytics",
    industry: "Retail & Commercial Showrooms",
    industrySlug: "retail",
    scenarioContext:
      "Hypothetical Demonstration — Multi-Outlet Retail & Showroom Chain",
    relatedPortfolioSlug: "multi-branch-retail-footfall-and-queue-analytics",
    summary:
      "Reference technical case study detailing local ONNX Runtime edge inference over overhead ONVIF cameras to produce anonymous footfall, occupancy, and checkout queue metrics across retail outlets.",
    publishedAt: "2026-12-01",
    services: [
      "ai-intelligent-automation",
      "physical-security-surveillance",
    ],
    seo: {
      title:
        "Privacy-Conscious Retail Video Analytics Architecture (Demo Case Study)",
      description:
        "Hypothetical demonstration case study detailing edge-based ONVIF people counting, occupancy monitoring, and checkout queue analytics built with OpenCV, ONNX Runtime, and Next.js.",
      keywords: [
        "retail video analytics case study Bangladesh",
        "people counting and queue monitoring architecture",
        "ONNX Runtime edge video analytics",
        "privacy conscious occupancy analytics",
      ],
    },
    heroImage: {
      src: "/images/services/security-control-room.jpg",
      alt: "Centralized analytics and operations monitoring interface displaying multi-branch metrics",
      caption:
        "Reference visual illustrating centralized multi-branch operational analytics.",
    },
    overview: {
      paragraphs: [
        "This hypothetical demonstration case study explains how a multi-outlet retail chain extracts anonymous operational intelligence — entrance footfall, live zone occupancy, and checkout queue pressure — from overhead IP cameras without streaming raw customer video to external clouds or capturing biometric identities.",
        "Every branch processes RTSP streams locally on a compact Linux edge node and transmits only lightweight aggregate counts to a central retail operations dashboard.",
      ],
      scopeSummary: [
        "Top-down overhead ONVIF camera geometry calibrated for entrance and checkout zones",
        "Local per-branch Linux edge inference using OpenCV and ONNX Runtime",
        "Strictly anonymous counting with privacy-zone masking and zero facial profiling",
        "Centralized PostgreSQL + Next.js BI dashboard comparing hourly store performance",
      ],
    },
    industryContext: {
      headline: "Multi-Branch Retail & High-Footfall Commercial Spaces",
      summary:
        "Retail operations leaders need to align floor staffing, checkout counter openings, and promotional schedules with real hourly store traffic rather than relying purely on end-of-day POS receipts.",
      operationalDrivers: [
        "Distinguishing low store traffic from low checkout conversion across outlets",
        "Preventing checkout queue abandonment during weekend and festive rush hours",
        "Respecting shopper privacy by avoiding invasive biometric tracking",
      ],
    },
    businessChallenge: {
      headline: "POS Blind Spots, Unmanaged Checkout Queues & WAN Bandwidth Limits",
      paragraphs: [
        "POS systems record completed purchases but reveal nothing about visitors who walk out because fitting rooms or checkout queues moved too slowly. Meanwhile, uploading continuous HD video from multiple branches to cloud analytics servers saturates branch internet links and raises serious privacy concerns.",
        "Generic off-the-shelf camera analytics mounted at poor oblique angles also suffer severe double-counting when groups enter side by side.",
      ],
      painPoints: [
        "No reliable hourly footfall baseline to measure true branch conversion rate",
        "Delayed managerial response when checkout lines build up during peak hours",
        "High recurring cloud bandwidth costs if raw camera streams leave the branch",
        "Inaccurate counts caused by shadows, reflective floors, or shallow camera angles",
      ],
    },
    projectRequirements: {
      functional: [
        "Track bidirectional entrance/exit footfall and estimated real-time store occupancy",
        "Trigger floor-manager alerts when checkout queue length exceeds configurable thresholds",
        "Consolidate hourly and daily branch summaries into a central web BI dashboard",
        "Export structured traffic summaries via CSV/REST API for POS conversion comparison",
      ],
      nonFunctionalAndSecurity: [
        "Process all video frames locally on-premise; transmit only anonymized JSON telemetry",
        "Zero facial recognition or persistent individual re-identification across visits",
        "Store-and-forward edge buffering so branch internet drops never lose hourly counts",
        "Run on isolated surveillance VLAN with encrypted TLS outbound telemetry",
      ],
    },
    proposedArchitecture: {
      headline: "Branch Edge Inference -> Encrypted Aggregate Telemetry -> Central BI",
      summary:
        "Keeping heavy video decoding at the branch edge cuts WAN usage to kilobytes per hour while upholding privacy by architecture.",
      layers: [
        {
          tier: "Tier 01",
          name: "Overhead ONVIF Capture Layer",
          role: "Top-down entrance and checkout camera placement minimizing occlusion.",
          components: [
            "ONVIF / RTSP Video Streams",
            "Surveillance VLAN & Firewall Isolation",
          ],
        },
        {
          tier: "Tier 02",
          name: "Local Branch Edge Inference Node",
          role: "Real-time object detection, directional line crossing, and queue region counting.",
          components: ["Linux Servers", "OpenCV", "ONNX Runtime", "Docker"],
        },
        {
          tier: "Tier 03",
          name: "Encrypted Aggregate Sync Layer",
          role: "Store-and-forward JSON count delivery over TLS with zero raw frame egress.",
          components: ["Python Telemetry Agent", "REST & Webhook APIs"],
        },
        {
          tier: "Tier 04",
          name: "Central Retail BI & Alerting Portal",
          role: "Multi-branch hourly traffic graphs, queue alerts, and POS comparison exports.",
          components: ["PostgreSQL", "Next.js", "TypeScript"],
        },
      ],
    },
    solutionDesign: {
      headline: "Calibrated Geometry, Privacy Masks & Resilient Buffering",
      summary:
        "Reliable retail analytics depends equally on mounting geometry and clean software calibration.",
      decisions: [
        {
          title: "Top-Down Entrance Geometry",
          detail:
            "Mounting entrance cameras nearly overhead separates shoulder profiles cleanly, drastically reducing occlusion errors during group entry.",
        },
        {
          title: "Static Privacy Masks Over Adjacent Areas",
          detail:
            "Cashier screens, PIN pads, and external walkways are masked at ingestion so analytics only inspect approved counting zones.",
        },
        {
          title: "Manual Baseline Calibration Protocol",
          detail:
            "Every branch undergoes timed manual clicker comparisons during commissioning to verify directional counting accuracy under real lighting.",
        },
      ],
    },
    implementationApproach: {
      summary:
        "Single-store pilot validates accuracy and lighting edge cases before chain-wide rollout.",
      phases: [
        {
          phase: "Phase 01",
          title: "Store Entrance & Lighting Audit",
          activities:
            "Inspect ceiling height, doorway glare, checkout geometry, and existing ONVIF streams.",
          gateDeliverable: "Camera Geometry & Zone Definition Plan",
        },
        {
          phase: "Phase 02",
          title: "Single-Branch Edge Pilot",
          activities:
            "Deploy one Linux edge node and benchmark automated counts against manual audit windows.",
          gateDeliverable: "Measured Pilot Calibration Report",
        },
        {
          phase: "Phase 03",
          title: "Central BI Portal & Alerting",
          activities:
            "Launch multi-branch dashboard, queue-threshold alerts, and POS export endpoints.",
          gateDeliverable: "UAT-Approved Retail Analytics Portal",
        },
        {
          phase: "Phase 04",
          title: "Phased Multi-Branch Rollout",
          activities:
            "Deploy pre-imaged Docker edge appliances across remaining outlets with per-store calibration.",
          gateDeliverable: "Chain-Wide Handover & Support Guide",
        },
      ],
    },
    technologiesAndComponents: [
      {
        group: "Computer Vision & Edge",
        items: [
          "Python",
          "OpenCV",
          "ONNX Runtime",
          "Edge Video Inference",
          "ONVIF / RTSP Video Streams",
        ],
      },
      {
        group: "Central Analytics & UI",
        items: ["PostgreSQL", "Next.js", "TypeScript", "REST & GraphQL APIs"],
      },
      {
        group: "Infrastructure & Privacy",
        items: [
          "Docker",
          "Linux Servers",
          "Surveillance VLAN & Firewall Isolation",
          "Configurable Retention & Privacy Zone Masking",
        ],
      },
    ],
    integrationDetails: {
      summary:
        "Bridges existing store surveillance infrastructure with retail management reporting.",
      touchpoints: [
        {
          source: "Branch ONVIF Cameras",
          target: "Local Edge Inference Node",
          protocol: "Local RTSP Sub-Stream (Isolated VLAN)",
          purpose:
            "Consume low-latency frames locally without disturbing main NVR recording streams.",
        },
        {
          source: "Branch Edge Node",
          target: "Central Analytics API",
          protocol: "HTTPS TLS + Token Auth",
          purpose:
            "Upload 1-minute/5-minute anonymized count intervals and queue alerts with local retry buffer.",
        },
        {
          source: "Central Analytics DB",
          target: "Retail BI / POS Reporting",
          protocol: "Read-Only REST API / CSV Export",
          purpose:
            "Correlate hourly visitor footfall alongside branch transaction volumes.",
        },
      ],
    },
    resultsAndOutcomes: {
      verificationNotice:
        "Hypothetical Demonstration Notice: Counting precision and operational conversion lift are site-dependent and only reported from verified pilot calibrations and live deployments.",
      expectedOperationalOutcomes: [
        "Gives operations teams continuous hourly footfall and queue visibility across all outlets.",
        "Preserves customer privacy and branch internet bandwidth by keeping raw video strictly on-premise.",
        "Enables evidence-based shift scheduling around verified peak store traffic hours.",
      ],
      measurableKpiFramework: [
        {
          metric: "Entrance Counting Calibration Variance",
          measurementMethod:
            "Automated count compared against timed manual verification across peak and off-peak windows.",
          statusValue: "Pending Verified Pilot Calibration",
        },
        {
          metric: "Queue Alert Trigger Responsiveness",
          measurementMethod:
            "Measured elapsed seconds from checkout threshold breach to floor-supervisor alert delivery.",
          statusValue: "Pending Verified Pilot Calibration",
        },
        {
          metric: "Edge WAN Bandwidth Footprint",
          measurementMethod:
            "Measured daily outbound megabytes per branch confirming zero raw video egress.",
          statusValue: "Pending Verified Deployment",
        },
      ],
    },
    gallery: [
      {
        src: "/images/services/security-control-room.jpg",
        alt: "Multi-branch retail video analytics and operations monitoring dashboard",
        title: "Multi-Branch Analytics Console",
        caption:
          "Reference visual illustrating centralized footfall and occupancy reporting.",
      },
      {
        src: "/images/homepage/division-ai.jpg",
        alt: "ONNX Runtime edge video inference and object detection model pipeline",
        title: "Local Edge Inference Pipeline",
        caption:
          "Reference visual illustrating local frame processing and zone logic.",
      },
      {
        src: "/images/services/security-cctv.jpg",
        alt: "Overhead ONVIF IP camera installation for calibrated retail entrance counting",
        title: "Calibrated Overhead Camera Layer",
        caption:
          "Reference visual representing top-down entrance capture geometry.",
      },
    ],
    relatedServices: [
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "intelligent-video-analytics",
      },
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "business-intelligence",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "customized-cctv-solutions",
      },
    ],
  },
  {
    slug: "zoned-hospital-biometric-and-rfid-access-control",
    canonicalPath:
      "/case-studies/zoned-hospital-biometric-and-rfid-access-control",
    publicationStatus: "hypothetical-demonstration",
    statusBadgeLabel: "Hypothetical Demonstration",
    projectType: "access-control-implementation",
    projectTypeLabel: "Access Control Implementation",
    title:
      "Zoned Hospital Biometric, Encrypted RFID & Fail-Safe Access Control Implementation",
    industry: "Healthcare & Clinical Facilities",
    industrySlug: "healthcare",
    scenarioContext:
      "Hypothetical Demonstration — Multi-Floor Hospital & Diagnostic Center",
    relatedPortfolioSlug: "hospital-zoned-biometric-and-rfid-access-control",
    summary:
      "Reference technical case study detailing multi-zone hospital door security with encrypted RFID smart cards, optional biometric verification, hardwired fire-alarm fail-safe releases, and HR shift-attendance API integration.",
    publishedAt: "2026-12-01",
    services: ["physical-security-surveillance", "software-engineering"],
    seo: {
      title:
        "Zoned Hospital Access Control Implementation (Demo Case Study)",
      description:
        "Hypothetical demonstration case study detailing hospital zoned access control with encrypted RFID, biometric terminals, fire-panel fail-safe interlocks, and HR attendance integration.",
      keywords: [
        "hospital access control case study Bangladesh",
        "biometric and RFID zoned door security",
        "fire alarm fail safe electronic lock integration",
        "GENZ DIGITAL access control demonstration",
      ],
    },
    heroImage: {
      src: "/images/services/security-biometric.jpg",
      alt: "Modern biometric and encrypted RFID smart-card access terminal at a controlled clinical entry",
      caption:
        "Reference visual illustrating zoned clinical access control terminal deployment.",
    },
    overview: {
      paragraphs: [
        "This hypothetical demonstration case study documents a life-safety-first physical access control implementation for a multi-floor hospital and diagnostic facility balancing open public patient areas with strictly controlled clinical zones.",
        "It demonstrates how GENZ DIGITAL separates public lobbies from pharmacies, diagnostic labs, ICUs, medical record rooms, and IT server enclosures while honoring emergency egress rules and staff credential privacy.",
      ],
      scopeSummary: [
        "Tiered zone policies across Public, Clinical Staff, Pharmacy/Lab, and Restricted IT rooms",
        "Encrypted smart-card RFID baseline with optional touchless/biometric verification where consented",
        "Mandatory hardwired fire-alarm release relays and manual break-glass overrides",
        "Automated shift-attendance synchronization to hospital HR/roster software",
      ],
    },
    industryContext: {
      headline: "Hospitals, Clinics & Diagnostic Laboratories",
      summary:
        "Healthcare facilities operate 24/7 with rotating doctor, nursing, lab, and vendor shifts — requiring effortless emergency movement alongside strict protection of controlled medications, patient records, and diagnostic equipment.",
      operationalDrivers: [
        "Preventing unauthorized visitor entry into pharmacies, ICUs, neonatal wards, and IT closets",
        "Guaranteeing immediate door release during fire alarms or power emergencies",
        "Supporting gloved clinical staff cleanly via touchless smart cards alongside biometric options",
      ],
    },
    businessChallenge: {
      headline: "Physical Keys, Standalone Punch Clocks & Life-Safety Gaps",
      paragraphs: [
        "Relying on mechanical keys or standalone un-networked door locks leaves hospitals unable to revoke access promptly when temporary contractors finish or staff change departments. Meanwhile, poorly wired magnetic locks without fire-panel integration pose serious life-safety hazards.",
        "Clinical staff wearing medical gloves also struggle with fingerprint-only readers, leading teams to prop doors open and defeat security entirely.",
      ],
      painPoints: [
        "No central log showing who entered controlled pharmacy or medical-records rooms",
        "Clonable legacy proximity cards offering weak credential security",
        "Fingerprint-only readers causing hygiene and glove-wear friction in clinical wards",
        "Disconnected shift-attendance registers creating payroll reconciliation delays",
      ],
    },
    projectRequirements: {
      functional: [
        "Enforce role- and time-schedule-based access across four distinct hospital security tiers",
        "Issue encrypted RFID smart cards for all staff, with optional biometric verification on high-security rooms",
        "Cache valid credentials locally inside door controllers so entries continue working during network drops",
        "Sync shift entry/exit events cleanly into hospital HR/attendance software via documented APIs",
      ],
      nonFunctionalAndSecurity: [
        "Hardwire fail-safe locks to the building fire-alarm panel plus local manual break-glass releases",
        "Mount access controllers inside locked technical closets away from exterior doorways",
        "Minimize biometric template storage and support full non-biometric smart-card alternatives",
        "Isolate all controllers and management servers on a dedicated physical-security VLAN",
      ],
    },
    proposedArchitecture: {
      headline: "Life-Safety-First Zoned Access Control & Centralized Governance",
      summary:
        "Separating doorway readers, locked controller panels, emergency relays, and central policy software protects both physical safety and audit integrity.",
      layers: [
        {
          tier: "Tier 01",
          name: "Doorway Hardware & Life-Safety Layer",
          role: "Encrypted readers, frame-matched locks, request-to-exit sensors, break-glass & fire relays.",
          components: [
            "Electronic Door Lock & Fail-Safe Controller Integration",
            "Encrypted RFID & Smart-Card Access",
            "Fingerprint & Facial Recognition Terminal Integration",
          ],
        },
        {
          tier: "Tier 02",
          name: "Offline-Resilient Controller Layer",
          role: "Locked-closet access panels caching authorized badges and battery-backed door power.",
          components: [
            "Dedicated Security VLAN",
            "Battery-Backed Door Power Supplies",
          ],
        },
        {
          tier: "Tier 03",
          name: "Central Policy & Audit Server",
          role: "Role templates, instant badge revocation, visitor pass logs, and door-forced/held alarms.",
          components: [
            "Centralized Access & Role Policy Management",
            "Biometric Data Minimization & Alternative Credentials",
          ],
        },
        {
          tier: "Tier 04",
          name: "HR & VMS Integration Layer",
          role: "Structured shift-attendance synchronization and optional CCTV event bookmarking.",
          components: [
            "Workforce Attendance & HR Software API Sync",
            "REST & Webhook Bridges",
          ],
        },
      ],
    },
    solutionDesign: {
      headline: "Tamper Resistance, Clinical Ergonomics & Privacy Governance",
      summary:
        "Every door specification matches real hospital door traffic and emergency egress codes.",
      decisions: [
        {
          title: "Encrypted Smart Cards as Universal Clinical Baseline",
          detail:
            "Encrypted RFID cards work seamlessly through surgical gloves and avoid hygiene friction, while optional biometric readers add step-up verification for vaults or server rooms.",
        },
        {
          title: "Locked-Closet Controller Placement",
          detail:
            "Relays and lock power reside inside secure ceiling/closet enclosures so tampering with an exterior wall reader cannot trigger door release.",
        },
        {
          title: "Door-Held-Open Local Buzzer & Security Alert",
          detail:
            "Door position switches notify security consoles if restricted pharmacy or ICU doors are propped open beyond configured grace periods.",
        },
      ],
    },
    implementationApproach: {
      summary:
        "Installed floor by floor outside peak clinical hours with mandatory life-safety verification on every door.",
      phases: [
        {
          phase: "Phase 01",
          title: "Door Schedule & Zone Policy Audit",
          activities:
            "Inspect every door frame type, fire-panel tie-in point, and clinical department access rules.",
          gateDeliverable: "Complete Door Schedule & Zone Matrix",
        },
        {
          phase: "Phase 02",
          title: "Controller Network & Fire-Relay Staging",
          activities:
            "Deploy dedicated security VLAN ports, locked power/controller boxes, and fire-alarm interlock wiring.",
          gateDeliverable: "Wiring & Fire-Release Verification Sheet",
        },
        {
          phase: "Phase 03",
          title: "Door Commissioning & Offline Failover Tests",
          activities:
            "Test badge recognition, offline controller caching, break-glass release, and fire-panel drop.",
          gateDeliverable: "Per-Door Life-Safety Acceptance Sign-Off",
        },
        {
          phase: "Phase 04",
          title: "HR Sync, Enrollment & Admin Handover",
          activities:
            "Validate HR attendance sync, onboard security admins, and hand over complete wiring schematics.",
          gateDeliverable: "As-Built Schematics & Governance Manual",
        },
      ],
    },
    technologiesAndComponents: [
      {
        group: "Access Control & Credentials",
        items: [
          "Electronic Door Lock & Fail-Safe Controller Integration",
          "Encrypted RFID & Smart-Card Access",
          "Fingerprint & Facial Recognition Terminal Integration",
        ],
      },
      {
        group: "Governance & Privacy",
        items: [
          "Centralized Access & Role Policy Management",
          "Biometric Data Minimization & Alternative Credentials",
          "Surveillance VLAN & Firewall Isolation",
        ],
      },
      {
        group: "Software Integration",
        items: [
          "Workforce Attendance & HR Software API Sync",
          "REST & GraphQL APIs",
          "PostgreSQL",
        ],
      },
    ],
    integrationDetails: {
      summary:
        "Coordinates life-safety systems, hospital HR rosters, and security monitoring cleanly.",
      touchpoints: [
        {
          source: "Building Fire-Alarm Control Panel",
          target: "Access Power Supply Relays",
          protocol: "Hardwired Dry-Contact Fail-Safe Circuit",
          purpose:
            "Cut lock power immediately on fire alarm activation for unobstructed emergency egress.",
        },
        {
          source: "Access Management Server",
          target: "Hospital HR / Payroll System",
          protocol: "Authenticated REST API / Scheduled Sync",
          purpose:
            "Deliver verified shift punch records and disable access automatically upon staff offboarding.",
        },
        {
          source: "Door Forced / Held Alarms",
          target: "Central Security VMS",
          protocol: "Local Event Webhook",
          purpose:
            "Pop nearby corridor camera view automatically when a restricted door is forced or propped open.",
        },
      ],
    },
    resultsAndOutcomes: {
      verificationNotice:
        "Hypothetical Demonstration Notice: Operational security and attendance reconciliation metrics are recorded only after live deployment and hospital acceptance testing.",
      expectedOperationalOutcomes: [
        "Enforces auditable, instant-revocation access across pharmacies, labs, and server rooms.",
        "Guarantees verified fire-alarm and manual break-glass emergency egress on every controlled door.",
        "Eliminates manual attendance log exports through automated HR synchronization.",
      ],
      measurableKpiFramework: [
        {
          metric: "Fire-Panel & Break-Glass Fail-Safe Pass Rate",
          measurementMethod:
            "100% per-door physical release test logged and signed during commissioning.",
          statusValue: "Pending Verified Commissioning Test",
        },
        {
          metric: "Access Revocation Propagation Time",
          measurementMethod:
            "Measured seconds from admin badge deactivation to denial across all zone controllers.",
          statusValue: "Pending Verified Commissioning Test",
        },
        {
          metric: "Offline Controller Continuity Verification",
          measurementMethod:
            "Simulated server-disconnect test confirming authorized badges still operate locally.",
          statusValue: "Pending Verified Commissioning Test",
        },
      ],
    },
    gallery: [
      {
        src: "/images/services/security-biometric.jpg",
        alt: "Encrypted RFID and optional biometric access control terminal at controlled facility doorway",
        title: "Clinical Zone Access Terminal",
        caption:
          "Reference visual illustrating touchless smart-card and optional biometric entry.",
      },
      {
        src: "/images/services/security-control-room.jpg",
        alt: "Centralized security management and door-alarm monitoring console",
        title: "Central Policy & Alarm Console",
        caption:
          "Reference visual illustrating real-time door-event visibility and audit trails.",
      },
      {
        src: "/images/homepage/division-security.jpg",
        alt: "Integrated physical access control and surveillance security architecture visual",
        title: "Unified Physical Security Layer",
        caption:
          "Reference visual illustrating access-to-VMS event coordination.",
      },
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
    slug: "industrial-utility-and-smart-building-iot-monitoring",
    canonicalPath:
      "/case-studies/industrial-utility-and-smart-building-iot-monitoring",
    publicationStatus: "hypothetical-demonstration",
    statusBadgeLabel: "Hypothetical Demonstration",
    projectType: "iot-monitoring-systems",
    projectTypeLabel: "IoT Monitoring Systems",
    title:
      "Open-Protocol IoT Utility Sub-Metering & Smart Facility Monitoring System",
    industry: "Smart Buildings & Commercial Real Estate",
    industrySlug: "smart-buildings",
    scenarioContext:
      "Hypothetical Demonstration — Multi-Story Commercial Tower & Utility Plant",
    relatedPortfolioSlug:
      "smart-commercial-building-energy-and-bms-telemetry",
    summary:
      "Reference technical case study detailing non-invasive Modbus energy sub-metering, environmental/utility sensors, Linux MQTT edge gateways, OT/IT segmentation, and real-time facility operations dashboards.",
    publishedAt: "2026-12-01",
    services: ["iot-smart-automation", "software-engineering"],
    seo: {
      title:
        "IoT Energy & Smart Facility Monitoring Architecture (Demo Case Study)",
      description:
        "Hypothetical demonstration case study covering Modbus energy sub-metering, BACnet/MQTT edge gateways, OT/IT segmentation, and unified PostgreSQL/Next.js facility dashboards.",
      keywords: [
        "IoT monitoring case study Bangladesh",
        "smart building Modbus energy sub-metering",
        "Linux MQTT edge gateway architecture",
        "GENZ DIGITAL IoT automation demonstration",
      ],
    },
    heroImage: {
      src: "/images/homepage/division-iot.jpg",
      alt: "Industrial IoT edge gateway, environmental sensors, and connected smart facility telemetry hardware",
      caption:
        "Reference visual illustrating open-protocol edge gateways and connected building telemetry.",
    },
    overview: {
      paragraphs: [
        "This hypothetical demonstration case study describes an open-standards IoT monitoring architecture engineered for a multi-story commercial building seeking granular electricity sub-metering, generator/chiller visibility, water-tank/pump monitoring, and indoor air-quality telemetry.",
        "By standardizing on Modbus, BACnet, and TLS-secured MQTT through Linux edge gateways, the building achieves real-time operational awareness without locking into proprietary BMS software licensing.",
      ],
      scopeSummary: [
        "Non-invasive panel-level Modbus power meters & split-core CTs across floors and plant rooms",
        "Temperature, humidity, CO2, water-level, and pump-status telemetry across critical utilities",
        "Store-and-forward Linux edge gateways on a firewalled building OT VLAN",
        "Real-time Next.js facility wallboard, threshold alerting, and exportable monthly utility logs",
      ],
    },
    industryContext: {
      headline: "Smart Commercial Buildings & Multi-Utility Facilities",
      summary:
        "Commercial tower operators manage substantial electricity, generator fuel, chiller, and water-pumping expenses — often with little visibility beyond a single monthly main utility bill.",
      operationalDrivers: [
        "Pinpointing after-hours energy waste across HVAC plants, risers, and common areas",
        "Detecting abnormal pump dry-runs, chiller faults, or transformer panel overloads early",
        "Retaining full local manual override so building utilities never fail if a dashboard restarts",
      ],
    },
    businessChallenge: {
      headline: "Single Utility Bill Blindness & Fragmented Mechanical Silos",
      paragraphs: [
        "Facility technicians traditionally walk plant rooms with clipboards once per shift to log generator hours, main panel amperage, and tank levels. Transient overnight spikes, poor power factor, or cooling-tower drift go undetected for weeks.",
        "Meanwhile, proprietary legacy BMS suites often demand expensive annual seat licenses just to export basic energy logs or add new sub-meters.",
      ],
      painPoints: [
        "No floor-by-floor or plant-by-plant breakdown of real-time kW demand and power factor",
        "Manual clipboard meter rounds prone to missed anomalies between shifts",
        "Closed proprietary BMS protocols making third-party dashboard integration costly",
        "Concerns about connecting building utility hardware safely onto corporate networks",
      ],
    },
    projectRequirements: {
      functional: [
        "Poll electrical sub-meters, generator panels, and environmental probes at configurable intervals",
        "Buffer telemetry locally on edge gateways during network interruptions with zero gap loss",
        "Provide live facility dashboards, anomaly threshold alerts, and downloadable energy reports",
        "Support scheduled common-area lighting/HVAC rules while preserving local manual switches",
      ],
      nonFunctionalAndSecurity: [
        "Isolate all meters, controllers, and edge gateways on a strict OT VLAN with zero inbound internet access",
        "Authenticate every gateway with TLS client certificates over encrypted MQTT",
        "Maintain read-only extraction on critical mechanical controllers wherever safety interlocks apply",
        "Package the telemetry backend cleanly in Docker for on-premise building server hosting",
      ],
    },
    proposedArchitecture: {
      headline: "Four-Layer Open-Protocol Edge-to-Dashboard Telemetry Stack",
      summary:
        "Clean separation between electrical/mechanical sensing, Linux edge buffering, time-series persistence, and operator dashboards keeps the platform durable and expandable.",
      layers: [
        {
          tier: "Tier 01",
          name: "Field Meters & Environmental Sensors",
          role: "Panel power meters, split-core CTs, air-quality/thermal probes, and pump dry contacts.",
          components: [
            "Electrical Energy Meters & Current Transformers (CT)",
            "Environmental Sensors (Temperature, Humidity, Air Quality, Water Leak)",
            "Industrial Status, Counter & Relay I/O Modules",
          ],
        },
        {
          tier: "Tier 02",
          name: "Linux Edge Gateways & Protocol Bridge",
          role: "Poll RS-485 Modbus/BACnet buses locally, buffer data on flash, and publish TLS MQTT.",
          components: [
            "Linux-Based Industrial Edge Gateways",
            "Modbus RTU / Modbus TCP",
            "BACnet / BMS Gateway Interfaces",
          ],
        },
        {
          tier: "Tier 03",
          name: "Broker, Ingestion & Time-Series Store",
          role: "Authenticated MQTT broker, anomaly rule evaluator, and indexed PostgreSQL telemetry store.",
          components: [
            "MQTT (TLS-Secured Telemetry)",
            "Python / Go Ingestion Services",
            "PostgreSQL",
            "Redis",
          ],
        },
        {
          tier: "Tier 04",
          name: "Facility Operations Dashboard & Alerts",
          role: "Live floor/utility wallboards, alert acknowledgments, and tenant/plant energy exports.",
          components: [
            "Next.js",
            "TypeScript",
            "Role-Based Operator Dashboards & Audit Logs",
          ],
        },
      ],
    },
    solutionDesign: {
      headline: "Hardware Fail-Safe Preservation & Store-and-Forward Reliability",
      summary:
        "Building automation must enhance resilience — never introduce digital single points of failure into essential utilities.",
      decisions: [
        {
          title: "Manual Override & Hardware Interlocks Preserved",
          detail:
            "Every automated lighting or HVAC zone retains physical local override switches and original mechanical safety cutoffs.",
        },
        {
          title: "Store-and-Forward Edge Buffering",
          detail:
            "If the central dashboard server reboots for maintenance, Linux gateways queue timestamped readings locally and backfill automatically upon reconnect.",
        },
        {
          title: "Non-Invasive Split-Core Current Transformers",
          detail:
            "Where live electrical feeders cannot be disconnected easily, split-core CTs enable safe installation during short scheduled electrical windows.",
        },
      ],
    },
    implementationApproach: {
      summary:
        "Scoped from electrical/mechanical panel survey through a single-riser pilot before full building expansion.",
      phases: [
        {
          phase: "Phase 01",
          title: "Panel, Sensor & Point-List Audit",
          activities:
            "Inspect main distribution boards, generator/chiller panels, RS-485 runs, and OT network closets.",
          gateDeliverable: "Telemetry Point List & Wiring Blueprint",
        },
        {
          phase: "Phase 02",
          title: "Single-Riser / Plant-Room Pilot",
          activities:
            "Coordinate licensed electricians to install pilot meters and validate Modbus/MQTT readings.",
          gateDeliverable: "Meter Calibration & Edge Buffer Test Log",
        },
        {
          phase: "Phase 03",
          title: "Full Building Sensor Rollout & Dashboard",
          activities:
            "Expand across remaining risers, pump rooms, and environmental zones; launch live facility UI.",
          gateDeliverable: "Commissioned Facility Operations Portal",
        },
        {
          phase: "Phase 04",
          title: "Fail-Safe Checks & Facility Team Handover",
          activities:
            "Verify manual overrides, alert routing, and train facility engineers on day-to-day monitoring.",
          gateDeliverable: "As-Built Point Registry & Ops Manual",
        },
      ],
    },
    technologiesAndComponents: [
      {
        group: "Protocols & Edge Hardware",
        items: [
          "MQTT (TLS-Secured Telemetry)",
          "Modbus RTU / Modbus TCP",
          "BACnet / BMS Gateway Interfaces",
          "Linux-Based Industrial Edge Gateways",
        ],
      },
      {
        group: "Sensing & Metering Categories",
        items: [
          "Electrical Energy Meters & Current Transformers (CT)",
          "Environmental Sensors (Temperature, Humidity, Air Quality, Water Leak)",
          "BMS Zone & Lighting / HVAC Interface Controllers",
        ],
      },
      {
        group: "Platform & Safety",
        items: [
          "Python",
          "Go",
          "PostgreSQL",
          "Next.js",
          "OT / IT VLAN & Firewall Segmentation",
          "Manual Override & Hardware Fail-Safe Preservation",
        ],
      },
    ],
    integrationDetails: {
      summary:
        "Unifies mechanical, electrical, and facility management data over open documented standards.",
      touchpoints: [
        {
          source: "Panel Energy Meters & BMS",
          target: "Linux Edge Gateway",
          protocol: "RS-485 Modbus RTU / BACnet IP",
          purpose:
            "Read electrical load, power factor, temperature, and status registers safely.",
        },
        {
          source: "Linux Edge Gateways",
          target: "Central Telemetry Broker",
          protocol: "MQTT over TLS 1.3 (OT VLAN)",
          purpose:
            "Stream authenticated, buffered readings into PostgreSQL storage.",
        },
        {
          source: "Threshold Rule Engine",
          target: "Facility Maintenance Team",
          protocol: "Webhook / Email / Dashboard Alert",
          purpose:
            "Escalate abnormal pump runs, phase imbalance, or server-room overheating rapidly.",
        },
      ],
    },
    resultsAndOutcomes: {
      verificationNotice:
        "Hypothetical Demonstration Notice: Utility savings depend on baseline building schedules and operator action; verified metrics are reported only after baseline-to-post-deployment metering.",
      expectedOperationalOutcomes: [
        "Replaces manual shift clipboard rounds with continuous, timestamped energy and utility visibility.",
        "Enables facility managers to identify after-hours load waste and power-factor issues quickly.",
        "Eliminates proprietary BMS vendor lock-in through open Modbus, BACnet, and MQTT standards.",
      ],
      measurableKpiFramework: [
        {
          metric: "Telemetry Continuity & Backfill Integrity",
          measurementMethod:
            "Simulated network-drop test confirming 100% buffered interval recovery on reconnect.",
          statusValue: "Pending Verified Commissioning Test",
        },
        {
          metric: "Meter Reading Calibration Variance",
          measurementMethod:
            "Cross-check sub-meter kW/amperage readings against calibrated handheld clamp meter during handover.",
          statusValue: "Pending Verified Commissioning Test",
        },
        {
          metric: "After-Hours Base Load Visibility",
          measurementMethod:
            "Baseline 30-day sub-metered overnight kW profile compared after schedule tuning.",
          statusValue: "Pending Verified Deployment",
        },
      ],
    },
    gallery: [
      {
        src: "/images/homepage/division-iot.jpg",
        alt: "Industrial IoT edge gateway and smart building telemetry hardware",
        title: "Open-Protocol Edge Gateways",
        caption:
          "Reference visual illustrating Linux edge gateways bridging Modbus/BACnet to MQTT.",
      },
      {
        src: "/images/services/infra-enterprise.jpg",
        alt: "On-premise facility monitoring server and segmented OT network enclosure",
        title: "Segmented OT Telemetry Core",
        caption:
          "Reference visual representing on-premise data ingestion and OT/IT isolation.",
      },
      {
        src: "/images/homepage/hero-systems.jpg",
        alt: "Unified real-time facility operations and energy monitoring platform visualization",
        title: "Central Facility Dashboard",
        caption:
          "Reference visual representing live energy, climate, and utility visibility.",
      },
    ],
    relatedServices: [
      {
        divisionSlug: "iot-smart-automation",
        serviceSlug: "iot-solutions",
      },
      {
        divisionSlug: "iot-smart-automation",
        serviceSlug: "smart-building-automation",
      },
      {
        divisionSlug: "iot-smart-automation",
        serviceSlug: "smart-monitoring-systems",
      },
    ],
  },
];
