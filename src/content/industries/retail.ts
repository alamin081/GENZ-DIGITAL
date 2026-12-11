import type { IndustryDetailContent } from "@/types";

export const retailIndustry: IndustryDetailContent = {
  slug: "retail",
  canonicalPath: "/industries/retail",
  name: "Retail & Shopping Centers",
  shortName: "Retail",
  icon: "shopping-bag",
  cardSummary:
    "Multi-branch retail software and e-commerce, privacy-conscious CCTV and queue analytics, anonymous people counting, cold/utility monitoring, and executive business intelligence.",
  solutionHighlights: [
    "Retail Management & E-Commerce Software",
    "Privacy-Conscious CCTV & Queue Analytics",
    "Anonymous Footfall & People Counting",
    "Smart Store & Cold-Display Monitoring",
    "Multi-Branch Business Intelligence",
  ],
  seo: {
    title: "Retail Technology, Footfall Analytics, CCTV & BI Solutions in Bangladesh",
    description:
      "GENZ DIGITAL delivers retail management software, privacy-conscious CCTV and queue analytics, anonymous people counting, smart store monitoring, and multi-branch business intelligence for retailers and shopping centers.",
    keywords: [
      "retail technology solutions Bangladesh",
      "retail footfall and people counting analytics",
      "shopping center CCTV and queue monitoring",
      "multi-branch retail management software",
      "retail business intelligence dashboards",
    ],
  },
  hero: {
    eyebrow: "Industries • Retail & Shopping Centers",
    h1: "Retail Operations Software, Anonymous Footfall Analytics & Connected Multi-Store Visibility.",
    subtitle:
      "Modern retail chains and shopping complexes compete on store responsiveness, checkout flow, stock accuracy, and loss deterrence. We unite retail software, privacy-first people counting, resilient branch IT, and executive BI dashboards.",
    visual: {
      src: "/images/industries/industry-retail.webp",
      alt: "Modern commercial retail corridor with architectural IP dome camera for store security and anonymous footfall analytics",
      captionTitle: "Connected Store Operations & Visitor Flow",
      captionSubtitle: "Retail Software • Anonymous Counting • Queue Insights • BI",
    },
  },
  overview: {
    eyebrow: "Retail Engineering Focus",
    title:
      "Retail leadership makes sharper staffing, merchandising, and expansion decisions when store traffic, inventory, and branch health sit in one view.",
    paragraphs: [
      "Across multi-outlet retail chains, superstores, and commercial shopping plazas, daily margins depend on smooth checkout lanes, reliable POS connectivity, accurate central inventory, cold-display stability, and consistent multi-store security oversight.",
      "GENZ DIGITAL helps retail operators connect custom storefront and branch management software with privacy-conscious video analytics (anonymous people counting and queue length), smart refrigeration and energy monitoring, and consolidated Business Intelligence dashboards.",
    ],
  },
  challenges: {
    eyebrow: "Retail & Shopping Center Challenges",
    title: "Operational Blind Spots Across Multi-Branch Retail & Plazas",
    description:
      "Key commercial and technical bottlenecks affecting retail chains and mall management.",
    items: [
      {
        number: "01",
        title: "No Objective Visibility Into Peak Footfall & Checkout Queues",
        detail:
          "Store managers schedule counter staff by intuition rather than measured entrance traffic and peak checkout wait trends.",
      },
      {
        number: "02",
        title: "Inventory & Sales Silos Between Physical Outlets & Online Channels",
        detail:
          "Disconnected branch POS exports and e-commerce catalogs cause stock discrepancies, overselling, and delayed replenishment.",
      },
      {
        number: "03",
        title: "Unmonitored Branch Recorders, POS Links & Chiller Equipment",
        detail:
          "Head office only learns that a branch NVR stopped recording, a backup internet link failed, or a freezer drifted out of range after losses occur.",
      },
      {
        number: "04",
        title: "Slow Multi-Store Reporting & Margin Visibility",
        detail:
          "Consolidating daily sales, footfall conversion ratios, and utility costs across 10+ outlets manually in spreadsheets delays management action.",
      },
    ],
  },
  solutions: {
    eyebrow: "Retail Solution Mapping",
    title: "Five Technology Pillars for Retail Chains & Shopping Centers",
    description:
      "Combining commercial software, privacy-first store analytics, and branch monitoring.",
    items: [
      {
        code: "RET 01",
        title: "Retail Management Software",
        summary:
          "Custom multi-branch inventory, dealer/wholesale portals, e-commerce platforms, and centralized catalog software synchronized cleanly across outlets.",
        capabilities: [
          "Unified online & branch inventory synchronization",
          "Multi-outlet stock transfer & replenishment workflows",
          "Fast mobile-first e-commerce & loyalty portals",
        ],
      },
      {
        code: "RET 02",
        title: "CCTV Analytics",
        summary:
          "Federated multi-store IP CCTV paired with local queue monitoring, loading-bay alerts, and after-hours back-office intrusion rules.",
        capabilities: [
          "Real-time checkout queue-congestion alerts",
          "Branch-local recording + HQ health monitoring",
          "Role-governed playback & loss-prevention audit trails",
        ],
      },
      {
        code: "RET 03",
        title: "People Counting",
        summary:
          "Anonymous directional entrance counting and mall-floor occupancy monitoring using non-identifying video analytics — zero biometric tracking.",
        capabilities: [
          "Hourly & daily visitor flow across entrances",
          "Peak-hour staffing & zone occupancy visibility",
          "Strict non-identifying bounding-box detection",
        ],
      },
      {
        code: "RET 04",
        title: "Smart Monitoring",
        summary:
          "Continuous IoT monitoring for supermarket chillers, cold-display units, electrical energy consumption, and branch WAN/UPS health.",
        capabilities: [
          "Chiller & freezer temperature excursion alerts",
          "Store-by-store energy & HVAC load tracking",
          "Dual-ISP POS network failover & SNMP visibility",
        ],
      },
      {
        code: "RET 05",
        title: "Business Intelligence",
        summary:
          "Executive dashboards merging branch sales feeds, anonymous visitor traffic, inventory velocity, and energy costs into clear daily KPIs.",
        capabilities: [
          "Automated ETL pipelines into clean analytical schemas",
          "Branch-vs-branch footfall & conversion comparisons",
          "Scheduled executive summary exports",
        ],
      },
    ],
  },
  serviceConnections: {
    eyebrow: "Connected GENZ DIGITAL Services",
    title: "Engineering Services Built for Retail & Commercial Plazas",
    description:
      "Explore the specialized GENZ DIGITAL capabilities powering modern retail.",
    refs: [
      { divisionSlug: "software-engineering", serviceSlug: "web-development" },
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "intelligent-video-analytics",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "customized-cctv-solutions",
      },
      { divisionSlug: "iot-smart-automation", serviceSlug: "iot-solutions" },
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "business-intelligence",
      },
      {
        divisionSlug: "it-infrastructure-networking",
        serviceSlug: "network-infrastructure",
      },
    ],
  },
  scenarios: {
    eyebrow: "Application Scenarios",
    title: "Connected Retail & Shopping Plaza Scenarios",
    description:
      "How retail groups combine store telemetry, software, and analytics practically.",
    items: [
      {
        tag: "Mall & Flagship Flow",
        title: "Anonymous Entrance Footfall & Checkout Queue Optimization",
        context:
          "A shopping center or flagship retailer deploys overhead entrance and checkout cameras feeding a local analytics node that reports anonymous hourly footfall and alerts floor supervisors when queues build.",
        integratedStack:
          "IP CCTV + Local Video Analytics + Business Intelligence Dashboard",
        operationalValue:
          "Data-backed counter staffing without collecting personal shopper data",
      },
      {
        tag: "Superstore Reliability",
        title: "Chiller Cold-Chain & Branch Energy Telemetry",
        context:
          "A multi-branch grocery chain monitors chilled display cabinets, backup power, and store electrical panels continuously via local gateways alerting operations before spoilage occurs.",
        integratedStack:
          "IoT Sensors + Modbus Energy Meters + Centralized Monitoring Portal",
        operationalValue:
          "Reduced perishable losses and clear store-by-store utility control",
      },
      {
        tag: "Omnichannel Operations",
        title: "Unified E-Commerce Storefront & Central Warehouse Sync",
        context:
          "A retail brand connects its fast Next.js e-commerce platform with central warehouse inventory and branch replenishment portals through clean REST APIs.",
        integratedStack:
          "Next.js Web Development + Custom Inventory API + PostgreSQL",
        operationalValue:
          "Consistent stock visibility across physical branches and online orders",
      },
    ],
  },
  process: {
    eyebrow: "Retail Implementation Process",
    title: "Five Pilot-First Stages Built for Multi-Store Rollout",
    description:
      "Validate cleanly in one flagship store before replicating smoothly across branches.",
    steps: [
      {
        step: "01",
        title: "Store & Systems Audit",
        detail:
          "Review branch layouts, POS/network links, camera angles, cold units, and reporting requirements.",
      },
      {
        step: "02",
        title: "Standardized Branch Blueprint",
        detail:
          "Design a repeatable branch kit for networking, CCTV/counting, IoT sensors, and API sync.",
      },
      {
        step: "03",
        title: "Flagship Store Pilot",
        detail:
          "Calibrate people-counting accuracy, queue thresholds, and dashboard feeds in one live outlet.",
      },
      {
        step: "04",
        title: "Off-Hours Branch Rollout",
        detail:
          "Deploy smoothly across additional outlets outside trading hours with central onboarding.",
      },
      {
        step: "05",
        title: "HQ BI Handover & Support",
        detail:
          "Train store and HQ teams on dashboards and alerts, with optional agreed ongoing support.",
      },
    ],
    sectorNote:
      "GENZ DIGITAL's retail people-counting and queue analytics operate strictly on anonymous detection without facial recognition or personal shopper tracking.",
  },
  faqs: {
    eyebrow: "Retail Solutions FAQ",
    title: "Questions From Retail & Shopping Center Operators",
    description:
      "Clear answers on shopper privacy, pilot validation, POS network separation, and multi-branch scaling.",
    items: [
      {
        question: "Does retail people counting track or identify individual shoppers?",
        answer:
          "No. Our people counting and queue monitoring modules use anonymous bounding detection strictly to output numeric counts, occupancy levels, and queue dwell trends without biometric identification.",
      },
      {
        question: "Can we pilot analytics and monitoring in one outlet before rolling out to all branches?",
        answer:
          "Yes. We strongly recommend validating camera geometry, counting calibration, and dashboard workflows in one flagship branch before scaling across additional stores.",
      },
      {
        question: "How do you keep store guest Wi-Fi or CCTV from slowing down POS billing?",
        answer:
          "We separate POS terminals, surveillance cameras, IoT sensors, and customer Wi-Fi onto distinct VLANs with QoS prioritization and dual-ISP failover.",
      },
      {
        question: "Can you integrate store traffic data with our existing sales reporting?",
        answer:
          "Where your POS or ERP provides structured exports or APIs, our BI pipelines combine anonymous footfall counts with sales totals to calculate store-level conversion insights.",
      },
    ],
  },
  cta: {
    eyebrow: "Retail Technology Consultation",
    title: "Bringing Sharper Visibility to Your Retail Outlets or Shopping Center?",
    description:
      "Discuss multi-branch software, privacy-first footfall analytics, or store monitoring with GENZ DIGITAL.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore Video Analytics",
    secondaryHref: "/services/video-analytics",
  },
};
