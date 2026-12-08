import type { CaseStudySummary } from "./content";
import type { IndustrySlug } from "./industry";
import type { ServiceSlug } from "./service";

export type CaseStudyProjectTypeSlug =
  | "custom-business-software"
  | "ai-powered-automation"
  | "data-center-implementation"
  | "enterprise-network-infrastructure"
  | "customized-cctv-integration"
  | "intelligent-video-analytics"
  | "access-control-implementation"
  | "iot-monitoring-systems";

export type CaseStudyPublicationStatus =
  | "hypothetical-demonstration"
  | "verified-client";

export interface CaseStudyProjectType {
  readonly slug: CaseStudyProjectTypeSlug;
  readonly label: string;
  readonly shortLabel: string;
  readonly description: string;
  readonly divisionSlug: ServiceSlug;
}

export interface CaseStudyArchitectureLayer {
  readonly tier: string;
  readonly name: string;
  readonly role: string;
  readonly components: readonly string[];
}

export interface CaseStudySolutionDesignItem {
  readonly title: string;
  readonly detail: string;
}

export interface CaseStudyImplementationPhase {
  readonly phase: string;
  readonly title: string;
  readonly activities: string;
  readonly gateDeliverable: string;
}

export interface CaseStudyTechGroup {
  readonly group: string;
  readonly items: readonly string[];
}

export interface CaseStudyIntegrationPoint {
  readonly source: string;
  readonly target: string;
  readonly protocol: string;
  readonly purpose: string;
}

export interface CaseStudyOutcomeKpi {
  readonly metric: string;
  readonly measurementMethod: string;
  readonly statusValue: string;
}

export interface CaseStudyGalleryItem {
  readonly src: string;
  readonly alt: string;
  readonly title: string;
  readonly caption: string;
}

export interface CaseStudyServiceRef {
  readonly divisionSlug: ServiceSlug;
  readonly serviceSlug: string;
}

export interface CaseStudyDetail extends CaseStudySummary {
  readonly canonicalPath: string;
  readonly publicationStatus: CaseStudyPublicationStatus;
  readonly statusBadgeLabel: string;
  readonly projectType: CaseStudyProjectTypeSlug;
  readonly projectTypeLabel: string;
  readonly scenarioContext: string;
  readonly industrySlug: IndustrySlug;
  readonly relatedPortfolioSlug?: string;
  readonly seo: {
    readonly title: string;
    readonly description: string;
    readonly keywords: readonly string[];
  };
  readonly heroImage: {
    readonly src: string;
    readonly alt: string;
    readonly caption: string;
  };
  readonly overview: {
    readonly paragraphs: readonly string[];
    readonly scopeSummary: readonly string[];
  };
  readonly industryContext: {
    readonly headline: string;
    readonly summary: string;
    readonly operationalDrivers: readonly string[];
  };
  readonly businessChallenge: {
    readonly headline: string;
    readonly paragraphs: readonly string[];
    readonly painPoints: readonly string[];
  };
  readonly projectRequirements: {
    readonly functional: readonly string[];
    readonly nonFunctionalAndSecurity: readonly string[];
  };
  readonly proposedArchitecture: {
    readonly headline: string;
    readonly summary: string;
    readonly layers: readonly CaseStudyArchitectureLayer[];
  };
  readonly solutionDesign: {
    readonly headline: string;
    readonly summary: string;
    readonly decisions: readonly CaseStudySolutionDesignItem[];
  };
  readonly implementationApproach: {
    readonly summary: string;
    readonly phases: readonly CaseStudyImplementationPhase[];
  };
  readonly technologiesAndComponents: readonly CaseStudyTechGroup[];
  readonly integrationDetails: {
    readonly summary: string;
    readonly touchpoints: readonly CaseStudyIntegrationPoint[];
  };
  readonly resultsAndOutcomes: {
    readonly verificationNotice: string;
    readonly expectedOperationalOutcomes: readonly string[];
    readonly measurableKpiFramework: readonly CaseStudyOutcomeKpi[];
  };
  readonly gallery: readonly CaseStudyGalleryItem[];
  readonly relatedServices: readonly CaseStudyServiceRef[];
}
