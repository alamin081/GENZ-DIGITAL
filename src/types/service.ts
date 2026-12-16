export type ServiceSlug =
  | "software-engineering"
  | "ai-intelligent-automation"
  | "it-infrastructure-networking"
  | "data-center-infrastructure"
  | "physical-security-surveillance"
  | "iot-smart-automation";

export type ServiceIconName =
  | "code-2"
  | "brain-circuit"
  | "network"
  | "server"
  | "shield-alert"
  | "cpu"
  | "lock";

export type ServicePillar = "digital-intelligence" | "infrastructure-security";

export interface SubServiceItem {
  readonly title: string;
  readonly slug: string;
  readonly href: string;
}

export interface ServiceItemDetail {
  readonly slug: string;
  readonly divisionSlug: ServiceSlug;
  readonly title: string;
  readonly shortSummary: string;
  readonly focusTag: string;
  readonly visual: {
    readonly src: string;
    readonly alt: string;
  };
  readonly deliverables: readonly string[];
  readonly keywords: readonly string[];
  readonly href: string;
  /** True when a dedicated top-level route exists at /services/<slug> instead of /services/[division]/[service]. */
  readonly hasDedicatedPage?: boolean;
}

export interface ServiceDefinition {
  readonly order: number;
  readonly slug: ServiceSlug;
  readonly pillar: ServicePillar;
  readonly title: string;
  readonly shortTitle: string;
  readonly summary: string;
  readonly category: string;
  readonly icon: ServiceIconName;
  readonly subServices: readonly SubServiceItem[];
  readonly keywords: readonly string[];
}

export interface ServiceDivisionCatalog extends ServiceDefinition {
  readonly divisionNumber: string;
  readonly visual: {
    readonly src: string;
    readonly alt: string;
  };
  readonly overview: string;
  readonly services: readonly ServiceItemDetail[];
}

export interface ServiceContentEntry extends ServiceDefinition {
  readonly overview?: string;
  readonly capabilities?: readonly string[];
}
