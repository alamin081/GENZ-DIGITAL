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
 * Resolves the active zero-backend delivery mechanism for the static Contact form.
 * - If NEXT_PUBLIC_CONTACT_FORM_ENDPOINT is set to an HTTPS endpoint, uses direct JSON POST.
 * - Otherwise uses verified corporate email (`NEXT_PUBLIC_CONTACT_EMAIL` or `siteConfig.contact.email`)
 *   for honest `mailto:` client handoff without pretending a backend database stored the message.
 */
export function getContactDeliveryConfig(): ContactDeliveryConfig {
  const endpointRaw = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT?.trim();
  const emailRaw =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || siteConfig.contact.email;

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
      "Contact GENZ DIGITAL in Bangladesh via email, phone, or WhatsApp for software engineering, AI automation, IT infrastructure, data centers, CCTV, access control, IoT, or cybersecurity.",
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
      "Share your software roadmap, AI workflow goals, infrastructure requirements, or physical security scope. Our team helps you evaluate realistic architectures before committing budget.",
  },
  companyIntro: {
    eyebrow: "Who You Are Speaking With",
    title: "Digital Solutions & Multidisciplinary Engineering in Bangladesh",
    description:
      "GENZ DIGITAL is a digital-focused company established to help businesses build, improve, and grow their digital presence through modern technology and creative digital solutions — spanning custom software, AI automation, IT infrastructure, data centers, physical security, IoT, and cybersecurity.",
    highlights: [
      "Single-service engagements or unified multi-division architecture roadmaps",
      "On-site physical infrastructure, security, and IoT engineering across Bangladesh",
      "Remote software, AI automation, and technical advisory for global teams",
    ],
  },
  directChannels: [
    {
      id: "office",
      label: "Office Address",
      value: siteConfig.address.streetAddress,
      sublabel: siteConfig.address.countryName,
      href: null,
      external: false,
    },
    {
      id: "email",
      label: "Official Email",
      value: siteConfig.contact.email,
      sublabel: "Click to open email client",
      href: siteConfig.contact.emailHref,
      external: false,
    },
    {
      id: "phone",
      label: "Phone",
      value: siteConfig.contact.phoneDisplay,
      sublabel: "Click to call",
      href: siteConfig.contact.phoneHref,
      external: false,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: siteConfig.contact.whatsappDisplay,
      sublabel: "Start direct WhatsApp chat",
      href: siteConfig.contact.whatsappHref,
      external: true,
    },
    {
      id: "hours",
      label: "Business Hours",
      value: siteConfig.contact.businessHours,
      sublabel: siteConfig.contact.businessHoursTimezone,
      href: null,
      external: false,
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
        "This website operates without a backend database. By default, submitting the inquiry form validates your brief locally and prepares a pre-filled email handoff to GENZ DIGITAL's official inbox (agent48081@gmail.com) along with a one-click copy option — without storing your data on a server. If an external HTTPS form endpoint (NEXT_PUBLIC_CONTACT_FORM_ENDPOINT) is configured, inquiries submit directly to that service.",
    },
  ] as const,
} as const;
