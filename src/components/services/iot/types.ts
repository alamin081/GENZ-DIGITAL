import type { FaqItem } from "@/content/homepage";
import type { RelatedServiceRef } from "@/components/services/landing";
import type { ServiceSlug } from "@/types";

export interface IotCapabilityCard {
  readonly code: string;
  readonly title: string;
  readonly description: string;
  readonly deliverables: readonly string[];
}

export interface IotCapabilityTrack {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly items: readonly IotCapabilityCard[];
}

export interface IotArchitectureStage {
  readonly layer: string;
  readonly title: string;
  readonly elements: string;
  readonly role: string;
}

export interface IotSupportedMatrixGroup {
  readonly category: string;
  readonly role: string;
  readonly items: readonly string[];
}

export interface IotUseCaseItem {
  readonly tag: string;
  readonly title: string;
  readonly inputSignal: string;
  readonly actionOutcome: string;
  readonly summary: string;
}

export interface IotIndustryApplication {
  readonly sector: string;
  readonly title: string;
  readonly description: string;
  readonly focus: string;
}

export interface IotProcessStep {
  readonly step: string;
  readonly title: string;
  readonly detail: string;
}

export interface IotServicePageContent {
  readonly slug: string;
  readonly canonicalPath: string;
  readonly divisionSlug: ServiceSlug;
  readonly divisionTitle: string;
  readonly breadcrumbLabel: string;
  readonly diagramVariant: "iot-telemetry" | "smart-building";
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
  readonly capabilityTracks: readonly IotCapabilityTrack[];
  readonly architecture: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly stages: readonly IotArchitectureStage[];
    readonly securityRail: string;
    readonly footnote: string;
  };
  readonly supportedStack: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly groups: readonly IotSupportedMatrixGroup[];
    readonly accuracyNotice: string;
  };
  readonly useCases: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly IotUseCaseItem[];
  };
  readonly industryApplications: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly IotIndustryApplication[];
  };
  readonly process: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly steps: readonly IotProcessStep[];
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
