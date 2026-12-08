import type {
  CaseStudyDetail,
  CaseStudyProjectType,
  CaseStudyProjectTypeSlug,
} from "@/types";
import { caseStudyProjectTypes } from "./project-types";
import { securityAnalyticsIotCaseStudies } from "./security-analytics-iot-studies";
import { softwareAiInfraCaseStudies } from "./software-ai-infra-studies";

export { caseStudyProjectTypes };

/**
 * Reusable Case Studies catalog.
 * Currently populated with 8 clearly labeled hypothetical demonstration case studies
 * covering every core GENZ DIGITAL project type. Verified client case studies can be
 * added cleanly with publicationStatus: "verified-client" as authorized.
 */
export const caseStudiesCatalog: readonly CaseStudyDetail[] = [
  ...softwareAiInfraCaseStudies,
  ...securityAnalyticsIotCaseStudies,
];

export function getAllCaseStudies(): readonly CaseStudyDetail[] {
  return caseStudiesCatalog;
}

export function getAllCaseStudySlugs(): readonly string[] {
  return caseStudiesCatalog.map((study) => study.slug);
}

export function getCaseStudyBySlug(slug: string): CaseStudyDetail | undefined {
  return caseStudiesCatalog.find((study) => study.slug === slug);
}

export function getCaseStudiesByProjectType(
  type: CaseStudyProjectTypeSlug,
): readonly CaseStudyDetail[] {
  return caseStudiesCatalog.filter((study) => study.projectType === type);
}

export function getCaseStudyProjectTypeBySlug(
  slug: CaseStudyProjectTypeSlug,
): CaseStudyProjectType | undefined {
  return caseStudyProjectTypes.find((item) => item.slug === slug);
}

export const caseStudiesHubContent = {
  seo: {
    title:
      "Technical Case Studies & Architecture Blueprints | Software, AI, Infrastructure & Security",
    description:
      "Read GENZ DIGITAL's in-depth technical case study demonstrations covering custom software, AI automation, data centers, enterprise networking, customized CCTV, video analytics, access control, and IoT monitoring.",
    keywords: [
      "GENZ DIGITAL case studies",
      "software and AI architecture case studies Bangladesh",
      "data center and enterprise network case study",
      "CCTV video analytics and access control case study",
      "IoT monitoring technical case study",
    ],
  },
  hero: {
    eyebrow: "Case Studies • Technical Architecture & Outcomes Framework",
    h1: "In-Depth Technical Case Studies Across Eight Core Engineering Domains.",
    description:
      "Walk through real-world business challenges, formal requirements, multi-tier technology architectures, solution design decisions, integration protocols, and verification KPIs.",
    primaryCta: {
      label: "Get a Free Consultation",
      href: "/contact",
    },
    secondaryCta: {
      label: "Explore Our Services",
      href: "/services",
    },
  },
  transparencyNotice: {
    title:
      "Verification & Transparency Standard — Clearly Labeled Hypothetical Demonstrations",
    body: "GENZ DIGITAL publishes only verified client information and measured outcomes. Until client-authorized project disclosures are published, every case study below is explicitly labeled as a Hypothetical Demonstration — detailing our real engineering methodology, approved technology stack, integration rigor, and post-deployment KPI verification framework without fabricating client names or results.",
  },
  cta: {
    eyebrow: "Request Architecture Scoping",
    title: "Want a Tailored Technical Blueprint for Your Own Initiative?",
    description:
      "Share your operational bottlenecks, facility conditions, or integration targets with GENZ DIGITAL's engineering team for a structured consultation.",
    primaryLabel: "Get a Free Consultation",
    primaryHref: "/contact",
    secondaryLabel: "Explore Portfolio Demos",
    secondaryHref: "/portfolio",
  },
} as const;
