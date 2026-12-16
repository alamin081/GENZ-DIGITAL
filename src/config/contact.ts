import { siteConfig } from "./site";

export const contactServiceOptions = [
  "Software Engineering",
  "AI & Automation",
  "IT Infrastructure & Networking",
  "Data Center Solutions",
  "Physical Security & CCTV",
  "IoT & Smart Systems",
  "Other",
] as const;

export type ContactServiceOption = (typeof contactServiceOptions)[number];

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
    title: "Contact Us — Get in Touch with GENZ DIGITAL",
    description:
      "Contact GENZ DIGITAL in Bangladesh via email, phone, or WhatsApp for software engineering, AI automation, IT infrastructure and networking, data centers, CCTV, access control, or IoT smart systems.",
    keywords: [
      "Contact GENZ DIGITAL",
      "free technology consultation Bangladesh",
      "software and infrastructure inquiry Bangladesh",
      "data center and CCTV consultation",
      "AI and IoT engineering inquiry",
    ],
  },
  hero: {
    eyebrow: "Contact Us",
    h1Line1: "You Have Questions,",
    h1Line2: "We Have Answers",
    description:
      "Share your software, AI, infrastructure, or security goals — our engineering team is ready to help you plan and build reliable systems.",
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
      id: "phone",
      label: "Phone",
      value: siteConfig.contact.phoneDisplay,
      sublabel: "Call during business hours",
      href: siteConfig.contact.phoneHref,
      external: false,
    },
    {
      id: "email",
      label: "Email",
      value: siteConfig.contact.email,
      sublabel: "Send us an email anytime",
      href: siteConfig.contact.emailHref,
      external: false,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: siteConfig.contact.whatsappDisplay,
      sublabel: "Chat directly on WhatsApp",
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
} as const;
