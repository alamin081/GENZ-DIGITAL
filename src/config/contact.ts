import { siteConfig } from "./site";

export const contactServiceOptions = [
  "Software Engineering",
  "AI & Automation",
  "IT Infrastructure",
  "Data Center Solutions",
  "CCTV & Surveillance",
  "Access Control",
  "Video Analytics",
  "IoT Solutions",
  "Cybersecurity",
  "IT Consultancy",
  "Other",
] as const;

export type ContactServiceOption = (typeof contactServiceOptions)[number];

export const preferredContactMethods = [
  {
    id: "email",
    label: "Business Email",
    description: "Receive a structured written technical response.",
  },
  {
    id: "phone",
    label: "Phone Call",
    description: "Speak directly with an engineering coordinator (requires phone number).",
  },
  {
    id: "video-call",
    label: "Online / Video Consultation",
    description: "Schedule a discovery screen-share for architecture walkthroughs.",
  },
] as const;

export type PreferredContactMethod =
  (typeof preferredContactMethods)[number]["id"];

export type ContactDeliveryMode = "external-endpoint" | "mailto" | "draft-only";

export interface ContactDeliveryConfig {
  readonly mode: ContactDeliveryMode;
  readonly externalEndpoint: string | null;
  readonly mailtoAddress: string | null;
}

/**
 * Resolves the active zero-backend delivery mechanism strictly from explicit
 * public environment configuration. Never invents an email address or endpoint.
 *
 * Supported env vars:
 * - NEXT_PUBLIC_CONTACT_FORM_ENDPOINT: HTTPS endpoint of an external form provider
 * - NEXT_PUBLIC_CONTACT_EMAIL: Verified corporate email address for mailto handoff
 */
export function getContactDeliveryConfig(): ContactDeliveryConfig {
  const endpointRaw = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT?.trim();
  const emailRaw = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();

  const externalEndpoint =
    endpointRaw && /^https:\/\/.+/i.test(endpointRaw) ? endpointRaw : null;
  const mailtoAddress =
    emailRaw && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw) ? emailRaw : null;

  if (externalEndpoint) {
    return {
      mode: "external-endpoint",
      externalEndpoint,
      mailtoAddress,
    };
  }

  if (mailtoAddress) {
    return {
      mode: "mailto",
      externalEndpoint: null,
      mailtoAddress,
    };
  }

  return {
    mode: "draft-only",
    externalEndpoint: null,
    mailtoAddress: null,
  };
}

export const contactPageContent = {
  seo: {
    title: "Contact Us — Request a Free Technical Consultation",
    description:
      "Start a technical conversation with GENZ DIGITAL for software engineering, AI automation, IT infrastructure, data centers, CCTV, access control, IoT, or cybersecurity.",
    keywords: [
      "Contact GENZ DIGITAL",
      "free IT consultation Bangladesh",
      "software and infrastructure inquiry Bangladesh",
      "data center and CCTV consultation",
      "cybersecurity and AI engineering inquiry",
    ],
  },
  hero: {
    eyebrow: "Contact • Technical Consultation & Project Inquiry",
    h1: "Start a Practical Technical Conversation with GENZ DIGITAL.",
    description:
      "Share your software roadmap, AI workflow goals, infrastructure requirements, or physical security scope. Our multidisciplinary engineers help you evaluate realistic architectures before committing budget.",
  },
  companyIntro: {
    eyebrow: "Who You Are Speaking With",
    title: "Bangladesh-Based Engineering Across Six Integrated Divisions",
    description:
      "GENZ DIGITAL works with startups, SMEs, enterprises, industrial facilities, institutions, and international organizations across custom software engineering, applied AI and video analytics, IT infrastructure and data centers, intelligent physical security, IoT automation, and cybersecurity consultancy.",
    highlights: [
      "Single-service engagements or unified multi-division architecture roadmaps",
      "On-site physical infrastructure, security, and IoT engineering across Bangladesh",
      "Remote software, AI automation, and technical advisory for global teams",
    ],
  },
  contactPlaceholders: [
    {
      id: "office",
      label: "Office Location",
      value: siteConfig.contactPlaceholders.officePlaceholder,
      note: "Update in src/config/site.ts once verified office address is finalized.",
    },
    {
      id: "email",
      label: "Business Email",
      value: siteConfig.contactPlaceholders.emailPlaceholder,
      note: "Configure NEXT_PUBLIC_CONTACT_EMAIL or update siteConfig once active.",
    },
    {
      id: "phone",
      label: "Telephone",
      value: siteConfig.contactPlaceholders.phonePlaceholder,
      note: "Update in src/config/site.ts once verified business line is active.",
    },
    {
      id: "hours",
      label: "Consultation Hours",
      value: "Business Hours — To Be Updated (Bangladesh Standard Time, UTC+6)",
      note: "Update with official operating days and hours.",
    },
  ] as const,
  faqs: [
    {
      question:
        "What information helps make our initial consultation most productive?",
      answer:
        "A brief summary of your operational goals, approximate number of users or sites, any existing software or hardware you want to retain, and your target timeline is plenty to start. You do not need a finalized technical specification before reaching out.",
    },
    {
      question:
        "Can we engage GENZ DIGITAL for a single service instead of a full multi-division project?",
      answer:
        "Yes. Many organizations contact us for a focused initiative — such as a corporate web platform, a server room upgrade, an access control deployment, or an independent cybersecurity assessment — while others combine multiple divisions under one architecture.",
    },
    {
      question:
        "How does GENZ DIGITAL work with clients inside Bangladesh versus international teams?",
      answer:
        "For physical infrastructure, data centers, structured cabling, CCTV surveillance, biometric access control, and IoT hardware deployments, we conduct site surveys and on-site engineering across Bangladesh. For software engineering, AI workflows, cloud architecture, and IT consultancy, we collaborate seamlessly both locally and remotely worldwide.",
    },
    {
      question:
        "Is an NDA available before sharing confidential operational or architecture details?",
      answer:
        "Yes. Mutual confidentiality agreements can be executed prior to detailed codebase reviews, network diagrams, facility floorplans, or commercial scoping discussions.",
    },
    {
      question:
        "How is my inquiry submitted from this static website?",
      answer:
        "This website operates without a backend database. When an official external form provider (NEXT_PUBLIC_CONTACT_FORM_ENDPOINT) or corporate email (NEXT_PUBLIC_CONTACT_EMAIL) is configured, the form transmits directly to that configured destination. Until configured, the form validates your inquiry locally and formats a ready-to-copy project brief without claiming delivery.",
    },
  ] as const,
} as const;
