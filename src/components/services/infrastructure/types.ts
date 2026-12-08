import type { FaqItem } from "@/content/homepage";
import type { RelatedServiceRef } from "@/components/services/landing";
import type { ServiceSlug } from "@/types";

export interface InfrastructureComponentItem {
  readonly code: string;
  readonly layer: string;
  readonly name: string;
  readonly description: string;
  readonly specs: readonly string[];
}

export interface InfrastructureCapabilityItem {
  readonly code: string;
  readonly title: string;
  readonly description: string;
  readonly deliverables: readonly string[];
}

export interface InfrastructureTopologyNode {
  readonly tier: string;
  readonly title: string;
  readonly elements: string;
  readonly role: string;
}

export interface InfrastructureMethodologyStep {
  readonly step: string;
  readonly title: string;
  readonly detail: string;
}

export interface InfrastructureApplicationItem {
  readonly sector: string;
  readonly title: string;
  readonly description: string;
  readonly focus: string;
}

export interface InfrastructureReliabilityItem {
  readonly category: "Security" | "Reliability" | "Governance";
  readonly title: string;
  readonly detail: string;
}

export interface InfrastructurePageContent {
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
    readonly principles: ReadonlyArray<{
      readonly title: string;
      readonly description: string;
    }>;
  };
  readonly components: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly InfrastructureComponentItem[];
  };
  readonly capabilities: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly InfrastructureCapabilityItem[];
  };
  readonly topologyDiagram: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly nodes: readonly InfrastructureTopologyNode[];
    readonly securityRail: string;
    readonly footnote: string;
  };
  readonly methodology: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly steps: readonly InfrastructureMethodologyStep[];
  };
  readonly businessApplications: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly InfrastructureApplicationItem[];
  };
  readonly securityAndReliability: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly disclaimer: string;
    readonly items: readonly InfrastructureReliabilityItem[];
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
