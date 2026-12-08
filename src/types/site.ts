export interface OrganizationAddress {
  readonly streetAddress: string;
  readonly countryCode: string;
  readonly countryName: string;
  readonly formatted: string;
}

export interface OrganizationContact {
  readonly email: string;
  readonly emailHref: string;
  readonly phoneDisplay: string;
  readonly phoneE164: string;
  readonly phoneHref: string;
  readonly whatsappDisplay: string;
  readonly whatsappHref: string;
  readonly businessHours: string;
  readonly businessHoursTimezone: string;
}

export interface SocialProfile {
  readonly platform: string;
  readonly label: string;
  readonly href: string;
}

export interface CompanyProfileSummary {
  readonly founderName: string;
  readonly founderDesignation: string;
  readonly teamSize: number;
  readonly foundingYearProvided: number;
  readonly foundingYearStatus: "pending-verification";
  readonly registrationStatus: string;
  readonly background: string;
  readonly mission: string;
  readonly vision: string;
  readonly coreValues: readonly string[];
}

export interface SiteConfig {
  readonly name: string;
  readonly legalName: string;
  readonly tagline: string;
  readonly description: string;
  readonly url: string;
  readonly locale: string;
  readonly language: string;
  readonly keywords: readonly string[];
  readonly address: OrganizationAddress;
  readonly contact: OrganizationContact;
  readonly socialLinks: readonly SocialProfile[];
  readonly companyProfile: CompanyProfileSummary;
  readonly ogImage: {
    readonly url: string;
    readonly width: number;
    readonly height: number;
    readonly alt: string;
  };
}
