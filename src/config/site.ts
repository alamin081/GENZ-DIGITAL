import type { SiteConfig } from "@/types";

const DEFAULT_SITE_URL = "https://genzdigital.com.bd";

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) {
    return DEFAULT_SITE_URL;
  }

  return configured.replace(/\/+$/, "");
}

export const siteConfig: SiteConfig = {
  name: "GENZ DIGITAL",
  legalName: "GENZ DIGITAL",
  tagline: "Engineering Resilient Digital & Physical Systems",
  description:
    "GENZ DIGITAL is a Bangladesh-based technology engineering and solutions company delivering software engineering, AI and intelligent automation, IT infrastructure and data centers, physical security and surveillance, IoT, and cybersecurity consultancy.",
  url: resolveSiteUrl(),
  locale: "en_US",
  language: "en",
  keywords: [
    "GENZ DIGITAL",
    "technology engineering Bangladesh",
    "software engineering Bangladesh",
    "AI and intelligent automation Bangladesh",
    "IT infrastructure and data center solutions",
    "physical security and intelligent surveillance",
    "IoT and smart automation",
    "cybersecurity and IT consultancy Bangladesh",
  ],
  address: {
    placeholderLabel: "Office address placeholder — Bangladesh",
    countryCode: "BD",
    countryName: "Bangladesh",
  },
  contactPlaceholders: {
    officePlaceholder: "Office Address — To Be Updated (Bangladesh)",
    emailPlaceholder: "Corporate Email — To Be Updated",
    phonePlaceholder: "Telephone — To Be Updated",
  },
  socialPlaceholders: [
    { platform: "LinkedIn", label: "LinkedIn", statusLabel: "Placeholder" },
    { platform: "Facebook", label: "Facebook", statusLabel: "Placeholder" },
    { platform: "X", label: "X / Twitter", statusLabel: "Placeholder" },
    { platform: "GitHub", label: "GitHub", statusLabel: "Placeholder" },
    { platform: "YouTube", label: "YouTube", statusLabel: "Placeholder" },
  ],
  ogImage: {
    url: "/images/brand/genz-digital-og.png",
    width: 1200,
    height: 630,
    alt: "GENZ DIGITAL — Engineering Resilient Digital & Physical Systems",
  },
};
