import type { FaqItem } from "@/content/homepage";
import type { RelatedServiceRef } from "@/components/services/landing";
import type { ServiceSlug } from "@/types";

export interface SecurityRoleClarityItem {
  readonly scope:
    | "Hardware Supply"
    | "Systems Integration"
    | "Customization"
    | "Software Development";
  readonly title: string;
  readonly detail: string;
}

export interface SecuritySystemComponent {
  readonly code: string;
  readonly layer: string;
  readonly name: string;
  readonly description: string;
  readonly highlights: readonly string[];
}

export interface SecurityTechnicalCapability {
  readonly code: string;
  readonly title: string;
  readonly description: string;
  readonly deliverables: readonly string[];
}

export interface SecurityCustomizationOption {
  readonly option: string;
  readonly description: string;
  readonly suitableFor: string;
}

export interface SecurityIntegrationItem {
  readonly target: string;
  readonly title: string;
  readonly description: string;
}

export interface SecurityArchitectureStage {
  readonly layer: string;
  readonly title: string;
  readonly elements: string;
  readonly role: string;
}

export interface SecurityUseCase {
  readonly sector: string;
  readonly title: string;
  readonly description: string;
  readonly focus: string;
}

export interface SecurityDeploymentStep {
  readonly step: string;
  readonly title: string;
  readonly detail: string;
}

export interface PhysicalSecurityPageContent {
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
    readonly roleClarityHeading: string;
    readonly roleClarityNote: string;
    readonly roleClarity: readonly SecurityRoleClarityItem[];
  };
  readonly components: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly SecuritySystemComponent[];
  };
  readonly capabilities: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly SecurityTechnicalCapability[];
  };
  readonly customization: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly SecurityCustomizationOption[];
  };
  readonly architectureDiagram: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly stages: readonly SecurityArchitectureStage[];
    readonly governanceRail: string;
    readonly footnote: string;
  };
  readonly integrations: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly SecurityIntegrationItem[];
  };
  readonly useCases: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly SecurityUseCase[];
  };
  readonly deployment: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly steps: readonly SecurityDeploymentStep[];
  };
  readonly privacyAndCompliance: {
    readonly heading: string;
    readonly intro: string;
    readonly principles: readonly string[];
    readonly boundaryNote: string;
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
