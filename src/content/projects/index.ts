import type {
  PortfolioCategory,
  PortfolioCategorySlug,
  PortfolioProject,
  ProjectSummary,
} from "@/types";
import { caseStudiesCatalog, getAllCaseStudies } from "@/content/case-studies";
import { portfolioCategories } from "./categories";
import { infraAndSecurityDemoProjects } from "./infra-security-projects";
import { softwareAndAiDemoProjects } from "./software-ai-projects";

export { portfolioCategories };

/**
 * Clearly labeled demonstration portfolio projects spanning all 11 GENZ DIGITAL
 * engineering categories. Replace or augment with client-approved project records
 * as real deployments are authorized for public showcase.
 */
export const portfolioProjects: readonly PortfolioProject[] = [
  ...softwareAndAiDemoProjects,
  ...infraAndSecurityDemoProjects,
];

export const projectsContent: readonly ProjectSummary[] = portfolioProjects;

export const caseStudiesContent = caseStudiesCatalog;

export { getAllCaseStudies };

export function getAllProjects(): readonly PortfolioProject[] {
  return portfolioProjects;
}

export function getAllProjectSlugs(): readonly string[] {
  return portfolioProjects.map((project) => project.slug);
}

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((project) => project.slug === slug);
}

export function getProjectsByCategory(
  category: PortfolioCategorySlug,
): readonly PortfolioProject[] {
  return portfolioProjects.filter((project) => project.category === category);
}

export function getPortfolioCategoryBySlug(
  slug: PortfolioCategorySlug,
): PortfolioCategory | undefined {
  return portfolioCategories.find((cat) => cat.slug === slug);
}

export const portfolioHubContent = {
  seo: {
    title:
      "Engineering Portfolio & Reference Architecture Demos | Software, AI, Infrastructure & Security",
    description:
      "Explore GENZ DIGITAL's demonstration architecture portfolio spanning software engineering, web development, AI automation, computer vision, video analytics, IT infrastructure, data centers, CCTV, access control, IoT, and cybersecurity.",
    keywords: [
      "GENZ DIGITAL portfolio",
      "software engineering reference projects Bangladesh",
      "AI computer vision video analytics portfolio",
      "data center and IT infrastructure architecture demos",
      "CCTV access control IoT cybersecurity portfolio",
    ],
  },
  hero: {
    eyebrow: "Portfolio • Reference Architecture Demonstrations",
    h1: "Reference Architecture Demonstrations Across Eleven Engineering Domains.",
    description:
      "Inspect how GENZ DIGITAL structures real-world software platforms, AI and vision pipelines, enterprise networks, data centers, intelligent surveillance, access control, IoT telemetry, and cybersecurity hardening.",
    primaryCta: {
      label: "Get a Free Consultation",
      href: "/contact",
    },
    secondaryCta: {
      label: "Explore All Services",
      href: "/services",
    },
  },
  demonstrationNotice: {
    title: "Transparency Notice — Clearly Labeled Demonstration Projects",
    body: "All entries currently displayed in this portfolio are reference demonstration architectures prepared by GENZ DIGITAL to illustrate our engineering approach, technology stack, and system design standards. They are not completed client engagements and contain no fabricated client names or results. Authorized client projects will be published here once approved for public disclosure.",
  },
  cta: {
    eyebrow: "Scope Your Architecture",
    title: "Ready to Plan a Real Deployment Tailored to Your Organization?",
    description:
      "Share your operational objectives, facility constraints, or software roadmap with GENZ DIGITAL's engineers for a focused, vendor-neutral technical consultation.",
    primaryLabel: "Get a Free Consultation",
    primaryHref: "/contact",
    secondaryLabel: "Explore All 38 Services",
    secondaryHref: "/services",
  },
} as const;
