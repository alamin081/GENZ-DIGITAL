import type { IndustrySlug } from "./industry";
import type { ServiceSlug } from "./service";

export type PortfolioCategorySlug =
  | "software-engineering"
  | "web-development"
  | "ai-automation"
  | "computer-vision"
  | "video-analytics"
  | "it-infrastructure"
  | "data-center"
  | "cctv-surveillance"
  | "access-control"
  | "iot-smart-automation"
  | "cybersecurity";

export interface PortfolioCategory {
  readonly slug: PortfolioCategorySlug;
  readonly label: string;
  readonly shortLabel: string;
  readonly description: string;
  readonly divisionSlug: ServiceSlug;
}

export interface PortfolioServiceRef {
  readonly divisionSlug: ServiceSlug;
  readonly serviceSlug: string;
}

export interface PortfolioArchitectureLayer {
  readonly layer: string;
  readonly title: string;
  readonly detail: string;
}

export interface ProjectSummary {
  readonly slug: string;
  readonly title: string;
  readonly clientSector: string;
  readonly summary: string;
  readonly services: readonly ServiceSlug[];
  readonly year: string;
  readonly featured?: boolean;
}

export interface PortfolioProject extends ProjectSummary {
  readonly canonicalPath: string;
  readonly isDemonstration: true;
  readonly demonstrationLabel: string;
  readonly category: PortfolioCategorySlug;
  readonly categoryLabel: string;
  readonly representativeEnvironment: string;
  readonly relatedIndustrySlug?: IndustrySlug;
  readonly thumbnail: {
    readonly src: string;
    readonly alt: string;
    readonly caption: string;
  };
  readonly seo: {
    readonly title: string;
    readonly description: string;
    readonly keywords: readonly string[];
  };
  readonly technologyTags: readonly string[];
  readonly overview: readonly string[];
  readonly objectives: readonly string[];
  readonly solutionDescription: {
    readonly headline: string;
    readonly paragraphs: readonly string[];
    readonly architectureLayers: readonly PortfolioArchitectureLayer[];
  };
  readonly keyDeliverables: readonly string[];
  readonly deploymentConsiderations: readonly string[];
  readonly relatedServices: readonly PortfolioServiceRef[];
}

export interface CaseStudySummary {
  readonly slug: string;
  readonly title: string;
  readonly industry: string;
  readonly summary: string;
  readonly publishedAt: string;
  readonly services: readonly ServiceSlug[];
}

export interface ArticleSummary {
  readonly slug: string;
  readonly title: string;
  readonly excerpt: string;
  readonly category: string;
  readonly publishedAt: string;
  readonly updatedAt?: string;
  readonly readingTimeMinutes: number;
}
