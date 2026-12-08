import type { FaqItem } from "@/content/homepage";
import type { ServiceSlug } from "@/types";

export interface ServiceProblemItem {
  readonly number: string;
  readonly problem: string;
  readonly resolution: string;
}

export interface ServiceCapabilityBlock {
  readonly code: string;
  readonly title: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly maturityLabel?: string;
}

export interface ServiceIllustrationStage {
  readonly step: string;
  readonly title: string;
  readonly component: string;
  readonly description: string;
}

export interface ServiceArchitectureIllustration {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly stages: readonly ServiceIllustrationStage[];
  readonly footnote: string;
}

export interface ServiceGovernanceSection {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly capabilityClarity: {
    readonly heading: string;
    readonly availablePoints: readonly string[];
    readonly scopedOrDemoPoints: readonly string[];
  };
  readonly accuracyAndLimits: {
    readonly heading: string;
    readonly body: string;
  };
  readonly privacyAndLawfulUse?: {
    readonly heading: string;
    readonly intro: string;
    readonly principles: readonly string[];
  };
}

export interface ServiceTechStackCategory {
  readonly category: string;
  readonly role: string;
  readonly technologies: readonly string[];
}

export interface ServiceProcessStep {
  readonly step: string;
  readonly title: string;
  readonly detail: string;
}

export interface ServiceIndustryUseCase {
  readonly industry: string;
  readonly scenario: string;
  readonly outcomeFocus: string;
}

export interface ServiceDemoShowcaseItem {
  readonly title: string;
  readonly domain: string;
  readonly summary: string;
  readonly keyComponents: readonly string[];
  readonly tags: readonly string[];
}

export interface RelatedServiceRef {
  readonly divisionSlug: ServiceSlug;
  readonly serviceSlug: string;
}

export interface ServiceLandingPageContent {
  readonly slug: string;
  readonly canonicalPath: string;
  readonly divisionSlug: ServiceSlug;
  readonly divisionTitle: string;
  readonly breadcrumbLabel: string;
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
    readonly pillars: ReadonlyArray<{
      readonly title: string;
      readonly description: string;
    }>;
  };
  readonly problems: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly ServiceProblemItem[];
  };
  readonly capabilities: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly ServiceCapabilityBlock[];
  };
  readonly techStack: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly groups: readonly ServiceTechStackCategory[];
  };
  readonly architectureIllustration?: ServiceArchitectureIllustration;
  readonly governance?: ServiceGovernanceSection;
  readonly process: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly steps: readonly ServiceProcessStep[];
  };
  readonly industries: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly useCases: readonly ServiceIndustryUseCase[];
  };
  readonly showcase: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly notice: string;
    readonly items: readonly ServiceDemoShowcaseItem[];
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
