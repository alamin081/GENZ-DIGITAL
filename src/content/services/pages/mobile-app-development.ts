import { approvedCompanyCapabilities } from "@/config/capabilities";
import type { ServiceLandingPageContent } from "@/components/services/landing";

export const mobileAppDevelopmentContent: ServiceLandingPageContent = {
  slug: "mobile-app-development",
  canonicalPath: "/services/mobile-app-development",
  divisionSlug: "software-engineering",
  divisionTitle: "Software Engineering",
  breadcrumbLabel: "Mobile App Development",
  seo: {
    title: "Android, iOS & Cross-Platform Mobile App Development in Bangladesh",
    description:
      "GENZ DIGITAL builds reliable Android, iOS, cross-platform mobile applications, and mobile business solutions engineered for field operations, customer engagement, and secure enterprise integration.",
    keywords: [
      "mobile app development Bangladesh",
      "Android app development",
      "iOS app development",
      "cross-platform mobile applications",
      "enterprise mobile business solutions",
    ],
  },
  hero: {
    eyebrow: "Software Engineering Division • Mobility",
    h1: "Reliable Android, iOS & Cross-Platform Mobile Applications for Real-World Operations.",
    subtitle:
      "We design and engineer customer-facing mobile apps and field-ready business mobility solutions with secure API synchronization, offline resilience, and intuitive mobile UX.",
    highlights: [
      "Android & iOS Production Applications",
      "Unified Cross-Platform Mobile Architecture",
      "Offline-Resilient Field & Workforce Sync",
      "Secure Enterprise Backend & API Integration",
    ],
    visual: {
      src: "/images/solutions/solution-software-engineering.webp",
      alt: "GENZ DIGITAL Android, iOS, and cross-platform mobile engineering visual",
      captionTitle: "Engineered for Everyday Reliability",
      captionSubtitle: "Android & iOS • Offline Sync • Secure API Authentication",
    },
  },
  introduction: {
    eyebrow: "Mobile Engineering Focus",
    title:
      "Mobile applications succeed when smooth user experience is backed by resilient synchronization and rock-solid APIs.",
    paragraphs: [
      "Whether your users are customers placing orders on smartphones or field engineers inspecting remote sites with intermittent mobile data, a business app cannot afford crashes, lost form entries, or sluggish screens.",
      "GENZ DIGITAL builds Android, iOS, and cross-platform applications as part of a complete system — pairing clean mobile interfaces with well-structured backend APIs, role-based authentication, offline queueing where needed, and smooth integration into your web portals or enterprise databases.",
    ],
    pillars: [
      {
        title: "Shared Engineering Efficiency",
        description:
          "Cross-platform TypeScript architecture lets organizations ship consistent Android and iOS experiences faster while retaining clean access to native device capabilities when required.",
      },
      {
        title: "Resilient Under Real Network Conditions",
        description:
          "Thoughtful local caching, lightweight API payloads, and queued retries keep field and customer workflows dependable even on fluctuating cellular networks.",
      },
      {
        title: "End-to-End Mobile + Backend Ownership",
        description:
          "One engineering team designs both the mobile client and the Node.js, Python, or Go APIs behind it — preventing contract mismatches and security gaps.",
      },
    ],
  },
  problems: {
    eyebrow: "Mobility Challenges Solved",
    title: "Bridging the Gap Between Headquarters Systems and Mobile Users",
    description:
      "We help businesses overcome field visibility gaps, inconsistent app quality, and disconnected mobile workflows.",
    items: [
      {
        number: "01",
        problem: "Field Teams Relying on Paper Forms or Messaging Chats",
        resolution:
          "Equip technicians, inspectors, and sales reps with structured mobile apps that capture validated entries, photos, and approvals directly into central systems.",
      },
      {
        number: "02",
        problem: "Maintaining Separate, Diverging Android and iOS Codebases",
        resolution:
          "Use a unified cross-platform TypeScript architecture where appropriate to keep feature parity, release speed, and maintenance budgets under control.",
      },
      {
        number: "03",
        problem: "Apps Failing in Warehouses, Factories, or Low-Signal Zones",
        resolution:
          "Engineer offline-resilient local state and automatic background synchronization so work continues uninterrupted until connectivity returns.",
      },
      {
        number: "04",
        problem: "Weak Mobile Security & Uncontrolled Device Access",
        resolution:
          "Enforce secure token authentication, encrypted transport, role-scoped API endpoints, and session revocation policies across every mobile client.",
      },
    ],
  },
  capabilities: {
    eyebrow: "Mobile App Capabilities",
    title: "Four Focused Pillars of Mobile Application Delivery",
    description:
      "Tailored to commercial customer products, internal enterprise mobility, and connected facility operations.",
    items: [
      {
        code: "MOB 01",
        title: "Android App Development",
        description:
          "Responsive, performance-tuned Android applications engineered across diverse screen sizes and enterprise or commercial device tiers.",
        highlights: [
          "Smooth navigation & battery-conscious networking",
          "Device camera, barcode, QR & location workflow integration",
          "Google Play release preparation & signing workflows",
        ],
      },
      {
        code: "MOB 02",
        title: "iOS App Development",
        description:
          "Polished iOS applications crafted around intuitive gesture patterns, clean visual hierarchy, and App Store review readiness.",
        highlights: [
          "Consistent iOS interaction & accessibility polish",
          "Secure token storage & biometric unlock readiness",
          "App Store Connect build & compliance preparation",
        ],
      },
      {
        code: "MOB 03",
        title: "Cross-Platform Applications",
        description:
          "Single-codebase Android and iOS applications engineered in TypeScript to accelerate delivery while maintaining responsive user experiences.",
        highlights: [
          "Shared UI components, validation logic & API clients",
          "Predictable multi-platform release cycles",
          "Clean bridge patterns when native device modules are needed",
        ],
      },
      {
        code: "MOB 04",
        title: "Mobile Business Solutions",
        description:
          "Workforce mobility apps connecting field service, delivery tracking, executive approvals, facility alerts, and smart attendance to back-office software.",
        highlights: [
          "Offline-resilient capture & sync for field personnel",
          "Real-time push alerts from workflow, IoT, or security events",
          "Direct integration with ERP, web portals & PostgreSQL backends",
        ],
      },
    ],
  },
  techStack: {
    eyebrow: "Approved Mobile & Backend Stack",
    title: "Consistent Architecture From Handheld Device to Server",
    description:
      "Every technology listed reflects GENZ DIGITAL's approved software and mobility capability set.",
    groups: [
      {
        category: "Mobile Target Platforms",
        role: "Production coverage across consumer and enterprise smartphones and tablets",
        technologies: [...approvedCompanyCapabilities.mobile.platforms],
      },
      {
        category: "Mobile & API Engineering Stack",
        role: "Shared TypeScript models paired with reliable backend APIs and data stores",
        technologies: [...approvedCompanyCapabilities.mobile.engineeringStack],
      },
      {
        category: "Operational Mobility Capabilities",
        role: "Reliability, security, and release hygiene for business-critical mobile apps",
        technologies: [
          ...approvedCompanyCapabilities.mobile.operationalCapabilities,
        ],
      },
      {
        category: "Deployment & Connected Integrations",
        role: "Containerized backend infrastructure and optional cross-division hardware sync",
        technologies: [
          "Docker",
          "Kubernetes",
          "Linux Servers",
          "Automated Testing & CI/CD Pipelines",
          "IoT, MQTT & Hardware Middleware",
        ],
      },
    ],
  },
  process: {
    eyebrow: "Mobile App Delivery Process",
    title: "Disciplined Execution From Prototype to Store Release",
    description:
      "Clear milestones designed to validate usability on real devices before investing in full rollout.",
    steps: [
      {
        step: "01",
        title: "Mobile User Journey & Scope Definition",
        detail:
          "Clarify target devices, Android/iOS priority, offline requirements, user roles, and backend API integrations.",
      },
      {
        step: "02",
        title: "Interactive Mobile UX & Design",
        detail:
          "Design thumb-friendly navigation, crisp typography, clear error states, and responsive tablet/phone layouts.",
      },
      {
        step: "03",
        title: "Mobile Client & API Engineering",
        detail:
          "Build modular screens, local caching, secure authentication, and cleanly versioned REST or GraphQL APIs.",
      },
      {
        step: "04",
        title: "Real-Device & Network Testing",
        detail:
          "Validate layout stability, offline sync recovery, permissions, and performance across multiple Android and iOS device profiles.",
      },
      {
        step: "05",
        title: "Store Submission & Enterprise Rollout",
        detail:
          "Prepare Play Store, App Store, or controlled internal distribution packages alongside clear release notes.",
      },
      {
        step: "06",
        title: "Monitoring & Agreed Ongoing Maintenance",
        detail:
          "Support OS updates, API evolution, and feature iterations where covered under an agreed post-launch support engagement.",
      },
    ],
  },
  industries: {
    eyebrow: "Mobile Solutions by Sector",
    title: "Putting Live Operational Control in the Hands of Users",
    description:
      "Representative ways organizations deploy Android, iOS, and cross-platform apps.",
    useCases: [
      {
        industry: "Field Services & Facility Management",
        scenario:
          "Technician dispatch apps with digital inspection checklists, photo evidence upload, and offline completion sync.",
        outcomeFocus: "Verified field reporting & faster job closure",
      },
      {
        industry: "Distribution, Sales & Retail",
        scenario:
          "Mobile order booking for field sales representatives and customer-facing shopping or loyalty applications.",
        outcomeFocus: "Accurate field order intake & direct customer reach",
      },
      {
        industry: "Manufacturing & Industrial Operations",
        scenario:
          "Supervisor tablets and mobile companions receiving real-time IoT telemetry alerts, shift summaries, and approval prompts.",
        outcomeFocus: "Immediate floor visibility for plant leads",
      },
      {
        industry: "Corporate & Multi-Branch Enterprises",
        scenario:
          "Executive approval apps and workforce self-service companions linked with attendance and internal portals.",
        outcomeFocus: "Faster managerial decisions on the move",
      },
      {
        industry: "Smart Buildings & Security Operations",
        scenario:
          "Authorized operator mobile views for visitor pre-registration, facility notifications, and access workflow approvals.",
        outcomeFocus: "Coordinated physical and digital facility workflows",
      },
      {
        industry: "Startups & Digital Products",
        scenario:
          "Cross-platform MVPs and scalable consumer apps backed by clean APIs built to evolve with user feedback.",
        outcomeFocus: "Predictable time to market across Android & iOS",
      },
    ],
  },
  showcase: {
    eyebrow: "Project Showcase — Mobile Architecture Demonstrations",
    title: "Reference Mobile Application Blueprints",
    description:
      "Sample architectural demonstrations illustrating how GENZ DIGITAL builds dependable mobile business solutions.",
    notice:
      "The examples below are sample demonstrations prepared to show our mobile engineering architecture. Real client mobile projects will be shared only upon authorization.",
    items: [
      {
        title: "Offline-Capable Field Service & Inspection Mobile App",
        domain: "Mobile Business Solution",
        summary:
          "A demonstration Android and iOS application enabling maintenance technicians to execute structured checklists, attach site photos, and sync completed work orders automatically once back online.",
        keyComponents: [
          "Local offline queue with conflict-safe sync to PostgreSQL",
          "Role-scoped job assignment & digital supervisor sign-off",
          "REST API integration with central operations web console",
        ],
        tags: ["Android", "iOS", "Offline Sync", "TypeScript"],
      },
      {
        title: "Executive Approval & Operations Companion App",
        domain: "Cross-Platform App",
        summary:
          "A unified mobile companion delivering push alerts for procurement sign-offs, daily operational summaries, and critical infrastructure notifications with secure role authentication.",
        keyComponents: [
          "Shared cross-platform TypeScript architecture",
          "Token-based authentication with instant session revocation",
          "Event-driven notifications connected to backend workflows",
        ],
        tags: ["Cross-Platform", "Node.js", "REST APIs", "RBAC"],
      },
      {
        title: "Dealer Order Intake & Delivery Tracking App",
        domain: "Commercial Mobility",
        summary:
          "A mobile commerce and field-sales blueprint allowing regional distributors and sales officers to check live product availability, submit orders, and track dispatch milestones.",
        keyComponents: [
          "Lightweight API payloads tuned for cellular networks",
          "Real-time inventory lookup backed by Redis caching",
          "Synchronized order history shared with web dealer portal",
        ],
        tags: ["Android", "iOS", "PostgreSQL", "Redis"],
      },
    ],
  },
  faqs: {
    eyebrow: "Mobile App Development FAQ",
    title: "Common Questions About Building Mobile Apps",
    description:
      "Straightforward guidance on platform choice, offline support, backend ownership, and app store publishing.",
    items: [
      {
        question:
          "Should we choose a cross-platform app or separate Android and iOS builds?",
        answer:
          "For most business applications, customer portals, and field mobility tools, a cross-platform TypeScript architecture delivers strong performance across both Android and iOS with faster iteration and lower maintenance overhead. Where specialized platform-specific capabilities are required, we design native integration boundaries accordingly.",
      },
      {
        question:
          "Do you also build the backend APIs and admin web panel needed for our mobile app?",
        answer:
          "Yes. Most mobile apps require secure backend APIs, a database, and an administrative web dashboard. Our Software Engineering division builds the mobile client, backend services, and web portal together as one cohesive system.",
      },
      {
        question:
          "Can the app continue functioning when field teams lose internet connectivity?",
        answer:
          "Yes. When offline operation is part of your use case, we architect local storage, queued writes, and automatic reconciliation so field teams can keep working without losing data.",
      },
      {
        question:
          "Do you assist with Google Play Store and Apple App Store release preparation?",
        answer:
          "Yes. We handle build packaging, store compliance checks, privacy declarations, and submission readiness under your organization's official developer accounts.",
      },
      {
        question:
          "Can a mobile app connect with our IoT sensors, smart attendance, or access systems?",
        answer:
          "Yes. Through secure backend APIs and hardware integration middleware built by our IoT and Physical Security divisions, authorized mobile users can receive alerts or manage approved workflows cleanly.",
      },
    ],
  },
  related: {
    eyebrow: "Related Engineering Services",
    title: "Complete Your Mobile Ecosystem",
    description:
      "Connect mobile apps with custom backend software, web portals, API integrations, or smart hardware systems.",
    refs: [
      {
        divisionSlug: "software-engineering",
        serviceSlug: "custom-software-development",
      },
      { divisionSlug: "software-engineering", serviceSlug: "web-development" },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "api-system-integration",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "smart-attendance-systems",
      },
      {
        divisionSlug: "iot-smart-automation",
        serviceSlug: "smart-monitoring-systems",
      },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "api-system-integration",
      },
    ],
  },
  cta: {
    eyebrow: "Mobile Engineering Consultation",
    title: "Ready to Scope Your Android, iOS, or Cross-Platform Mobile Application?",
    description:
      "Discuss your user workflows, offline needs, and backend integrations with GENZ DIGITAL's engineering team for a practical technical roadmap.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore Software Engineering Division",
    secondaryHref: "/services/software-engineering",
  },
};
