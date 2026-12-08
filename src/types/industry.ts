import type { FaqItem } from "@/content/homepage";
import type { RelatedServiceRef } from "@/components/services/landing";

export type IndustrySlug =
  | "corporate-business"
  | "manufacturing"
  | "healthcare"
  | "education"
  | "retail"
  | "banking-finance"
  | "government"
  | "smart-buildings";

export type IndustryIconName =
  | "building-2"
  | "factory"
  | "heart-pulse"
  | "graduation-cap"
  | "shopping-bag"
  | "landmark"
  | "building"
  | "layers";

export interface IndustryChallenge {
  readonly number: string;
  readonly title: string;
  readonly detail: string;
}

export interface IndustryTechSolution {
  readonly code: string;
  readonly title: string;
  readonly summary: string;
  readonly capabilities: readonly string[];
}

export interface IndustryScenario {
  readonly tag: string;
  readonly title: string;
  readonly context: string;
  readonly integratedStack: string;
  readonly operationalValue: string;
}

export interface IndustryProcessPhase {
  readonly step: string;
  readonly title: string;
  readonly detail: string;
}

export interface IndustryDetailContent {
  readonly slug: IndustrySlug;
  readonly canonicalPath: `/industries/${IndustrySlug}`;
  readonly name: string;
  readonly shortName: string;
  readonly icon: IndustryIconName;
  readonly cardSummary: string;
  readonly solutionHighlights: readonly string[];
  readonly seo: {
    readonly title: string;
    readonly description: string;
    readonly keywords: readonly string[];
  };
  readonly hero: {
    readonly eyebrow: string;
    readonly h1: string;
    readonly subtitle: string;
    readonly visual: {
      readonly src: string;
      readonly alt: string;
      readonly captionTitle: string;
      readonly captionSubtitle: string;
    };
  };
  readonly overview: {
    readonly eyebrow: string;
    readonly title: string;
    readonly paragraphs: readonly string[];
  };
  readonly challenges: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly IndustryChallenge[];
  };
  readonly solutions: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly IndustryTechSolution[];
  };
  readonly serviceConnections: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly refs: readonly RelatedServiceRef[];
  };
  readonly scenarios: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly IndustryScenario[];
  };
  readonly process: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly steps: readonly IndustryProcessPhase[];
    readonly sectorNote?: string;
  };
  readonly faqs: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly FaqItem[];
  };
  readonly cta: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly primaryLabel: string;
    readonly secondaryLabel: string;
    readonly secondaryHref: string;
  };
}
