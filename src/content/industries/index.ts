import type { IndustryDetailContent, IndustrySlug } from "@/types";
import { bankingFinanceIndustry } from "./banking-finance";
import { corporateBusinessIndustry } from "./corporate-business";
import { educationIndustry } from "./education";
import { governmentIndustry } from "./government";
import { healthcareIndustry } from "./healthcare";
import { manufacturingIndustry } from "./manufacturing";
import { retailIndustry } from "./retail";
import { smartBuildingsIndustry } from "./smart-buildings";

export const industriesCatalog: readonly IndustryDetailContent[] = [
  corporateBusinessIndustry,
  manufacturingIndustry,
  healthcareIndustry,
  educationIndustry,
  retailIndustry,
  bankingFinanceIndustry,
  governmentIndustry,
  smartBuildingsIndustry,
];

export function getAllIndustries(): readonly IndustryDetailContent[] {
  return industriesCatalog;
}

export function getAllIndustrySlugs(): readonly IndustrySlug[] {
  return industriesCatalog.map((item) => item.slug);
}

export function getIndustryBySlug(
  slug: string,
): IndustryDetailContent | undefined {
  return industriesCatalog.find((item) => item.slug === slug);
}

export const industriesHubContent = {
  hero: {
    eyebrow: "Industries We Serve — Domain-Specific Engineering",
    title:
      "Technology Architecture Shaped Around How Your Industry Actually Operates.",
    description:
      "A hospital pharmacy, a multi-shed garment factory, a corporate headquarters, and a bank branch carry fundamentally different uptime, privacy, and integration demands. Explore how GENZ DIGITAL combines software, AI, infrastructure, security, and IoT across eight core sectors.",
  },
  overview: {
    eyebrow: "Cross-Sector Engineering Discipline",
    title: "Why Sector Context Matters Before Selecting Any Technology",
    paragraphs: [
      "Generic IT proposals fail when they ignore physical environments, shift schedules, regulatory governance, or user concurrency. High-density university lecture halls fail on office Wi-Fi designs; humid manufacturing sheds punish commercial copper runs; healthcare and banking facilities demand strict physical-logical isolation.",
      "Every industry page below maps real sector challenges directly to GENZ DIGITAL's approved software, AI, infrastructure, physical security, IoT, and cybersecurity capabilities — without fabricated claims or one-size-fits-all copy.",
    ],
  },
  cta: {
    eyebrow: "Sector-Specific Consultation",
    title: "Operating in a Specialized or Multi-Industry Environment?",
    description:
      "Discuss your facility constraints, software workflows, and integration goals with GENZ DIGITAL's multidisciplinary architects.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore All 38 Services",
    secondaryHref: "/services",
  },
} as const;
