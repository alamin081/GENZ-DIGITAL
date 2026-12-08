import type { FaqItem } from "@/content/homepage";
import type { RelatedServiceRef } from "@/components/services/landing";
import type { ServiceSlug } from "@/types";

export interface AdvisoryCapabilityItem {
  readonly code: string;
  readonly title: string;
  readonly description: string;
  readonly deliverables: readonly string[];
}

export interface AdvisoryChallengeSolutionPair {
  readonly number: string;
  readonly challengeTitle: string;
  readonly challengeDetail: string;
  readonly solutionTitle: string;
  readonly solutionDetail: string;
}

export interface AdvisoryMethodologyStep {
  readonly step: string;
  readonly title: string;
  readonly detail: string;
  readonly output: string;
}

export interface AdvisoryUseCaseItem {
  readonly organizationType: string;
  readonly title: string;
  readonly scenario: string;
  readonly advisoryOutcome: string;
}

export interface AdvisoryPageContent {
  readonly slug: string;
  readonly canonicalPath: string;
  readonly divisionSlug: ServiceSlug;
  readonly divisionTitle: string;
  readonly breadcrumbLabel: string;
  readonly frameworkVariant: "defense-in-depth" | "strategy-blueprint";
  readonly seo: {
    readonly title: string;
    readonly description: string;
    readonly keywords: readonly string[];
  };
  readonly hero: {
    readonly eyebrow: string;
    readonly h1: string;
    readonly subtitle: string;
    readonly highlights: readonly string[];
    readonly visual: {
      readonly src: string;
      readonly alt: string;
      readonly captionTitle: string;
      readonly captionSubtitle: string;
    };
  };
  readonly introduction: {
    readonly eyebrow: string;
    readonly title: string;
    readonly paragraphs: readonly string[];
    readonly principles: ReadonlyArray<{
      readonly title: string;
      readonly description: string;
    }>;
  };
  readonly capabilities: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly AdvisoryCapabilityItem[];
  };
  readonly challengesAndSolutions: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly pairs: readonly AdvisoryChallengeSolutionPair[];
  };
  readonly framework: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly governanceStatement: string;
    readonly footnote: string;
  };
  readonly responsiblePractice: {
    readonly heading: string;
    readonly intro: string;
    readonly commitments: readonly string[];
    readonly transparencyNote: string;
  };
  readonly methodology: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly steps: readonly AdvisoryMethodologyStep[];
  };
  readonly useCases: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly AdvisoryUseCaseItem[];
  };
  readonly faqs: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly FaqItem[];
  };
  readonly related: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly refs: readonly RelatedServiceRef[];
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
