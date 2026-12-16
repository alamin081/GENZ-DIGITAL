import type { FaqItem } from "@/content/homepage";

export const servicesPageContent = {
  hero: {
    eyebrow: "GENZ DIGITAL — Complete Service Catalog",
    title: "Six Technology Engineering Divisions. Specialized Enterprise Capabilities.",
    description:
      "From custom software and applied AI to IT infrastructure and networking, data centers, physical security and intelligent CCTV, biometric access control, and IoT smart systems — explore every engineering service delivered by GENZ DIGITAL for organizations in Bangladesh and worldwide.",
    primaryCta: {
      label: "Get a Free Consultation",
      href: "/contact",
    },
    secondaryCta: {
      label: "Browse All Divisions",
      href: "#software-engineering",
    },
  },

  introduction: {
    eyebrow: "How We Deliver Services",
    title: "Flexible Single-Division Delivery or Unified End-to-End Integration",
    paragraphs: [
      "Every organization enters technology modernization at a different point. You may need a dedicated software team to launch a core business platform, specialized engineers to design a resilient server room, or physical security integrators to deploy customized IP CCTV and biometric access control.",
      "GENZ DIGITAL organizes its capabilities into six focused business divisions so you work directly with domain specialists — while retaining the ability to connect software, AI, networking, data centers, physical security, and IoT smart systems under one coordinated architecture whenever your operations require it.",
    ],
    models: [
      {
        code: "MODEL 01",
        title: "Focused Division Engagement",
        description:
          "Engage any single division or individual service — from Web Development or Data Center Design to Customized CCTV Solutions.",
      },
      {
        code: "MODEL 02",
        title: "Cross-Division Systems Integration",
        description:
          "Combine multiple divisions under one architecture, such as pairing AI Video Analytics with IP CCTV, Access Control, and custom operations software.",
      },
      {
        code: "MODEL 03",
        title: "Phased Infrastructure & Systems Modernization",
        description:
          "Begin with a structured site survey or architecture assessment before committing to phased multi-division implementation.",
      },
    ],
  },

  faqs: [
    {
      question:
        "Can we hire GENZ DIGITAL for a single specific service, such as Web Development or Biometric Access Control?",
      answer:
        "Yes. Every service listed on this page can be engaged independently with a dedicated technical scope, clear deliverables, and defined timelines — without any requirement to bundle unrelated divisions.",
    },
    {
      question:
        "How do you handle site surveys for Data Center, CCTV, Access Control, or IoT deployments?",
      answer:
        "For physical infrastructure, surveillance, access control, and IoT automation projects in Bangladesh, our engineers conduct structured site assessments during Discovery to review floor plans, power continuity, cabling paths, lighting, and security zones before finalizing hardware and architecture specifications.",
    },
    {
      question:
        "Can GENZ DIGITAL integrate new AI Video Analytics or Access Control with our existing CCTV or HR software?",
      answer:
        "In many environments, yes. We audit existing ONVIF-compliant IP cameras, NVR/VMS storage capacity, network bandwidth, and ERP/HR APIs during planning to reuse viable infrastructure wherever technically sound.",
    },
    {
      question:
        "How do international clients engage GENZ DIGITAL for Software, AI, or Cloud Infrastructure services?",
      answer:
        "International businesses engage our Software Engineering, AI & Intelligent Automation, and Cloud Infrastructure practices through structured remote engineering sprints, milestone reviews, documented architectures, and direct engineering communication.",
    },
    {
      question:
        "Are hardware procurement and installation separated from software engineering?",
      answer:
        "We maintain transparent scopes distinguishing architecture design, software development, hardware specification, site installation, integration, and testing — so enterprise procurement and technical stakeholders always have complete clarity.",
    },
    {
      question:
        "Is ongoing maintenance or technical support included after deployment?",
      answer:
        "Ongoing technical support, monitoring, and preventive maintenance are provided where defined in an agreed post-deployment support scope tailored to your software, infrastructure, or security system.",
    },
  ] satisfies readonly FaqItem[],

  finalCta: {
    eyebrow: "Scope Your Technology Initiative",
    title: "Not Sure Which Combination of Services Fits Your Requirements?",
    description:
      "Walk through your operational goals, facility layout, or software roadmap with our engineering leads for an objective technical consultation.",
    primaryCta: {
      label: "Get a Free Consultation",
      href: "/contact",
    },
    secondaryCta: {
      label: "Explore Engineering Portfolio",
      href: "/portfolio",
    },
  },
} as const;
