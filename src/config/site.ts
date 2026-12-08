import type { SiteConfig } from "@/types";

const DEFAULT_SITE_URL = "https://genzdigital.me";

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
    "GENZ DIGITAL is a digital-focused technology engineering company in Bangladesh delivering custom software, AI automation, IT infrastructure, data centers, intelligent surveillance, IoT, and cybersecurity solutions.",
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
    streetAddress: "Kuril Moishan Bari Road, Home 01",
    countryCode: "BD",
    countryName: "Bangladesh",
    formatted: "Kuril Moishan Bari Road, Home 01, Bangladesh",
  },
  contact: {
    email: "agent48081@gmail.com",
    emailHref: "mailto:agent48081@gmail.com",
    phoneDisplay: "01755081727",
    phoneE164: "+8801755081727",
    phoneHref: "tel:+8801755081727",
    whatsappDisplay: "01755081727",
    whatsappHref: "https://wa.me/8801755081727",
    businessHours: "9:00 AM – 7:00 PM",
    businessHoursTimezone: "Bangladesh Standard Time (UTC+6)",
  },
  socialLinks: [
    {
      platform: "Facebook",
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=100063862760266",
    },
  ],
  companyProfile: {
    founderName: "MD AL AMIN",
    founderDesignation: "Founder & Chief Executive Officer (CEO)",
    teamSize: 5,
    foundingYearProvided: 2027,
    foundingYearStatus: "pending-verification",
    registrationStatus: "Pending Verification",
    background:
      "GENZ DIGITAL is a digital-focused company established to help businesses build, improve, and grow their digital presence through modern technology and creative digital solutions.",
    mission:
      "To empower businesses through innovative digital solutions, modern technology, and creative strategies that drive sustainable growth.",
    vision:
      "To become a trusted and recognized digital solutions company, delivering quality, innovation, and measurable value to businesses worldwide.",
    coreValues: [
      "Innovation",
      "Creativity",
      "Integrity",
      "Quality",
      "Transparency",
      "Customer Satisfaction",
      "Continuous Learning",
      "Professionalism",
    ],
  },
  ogImage: {
    url: "/images/brand/genz-digital-og.png",
    width: 1200,
    height: 630,
    alt: "GENZ DIGITAL — Engineering Resilient Digital & Physical Systems",
  },
};
