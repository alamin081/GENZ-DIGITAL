export interface OrganizationAddress {
  readonly placeholderLabel: string;
  readonly countryCode: string;
  readonly countryName: string;
}

export interface OrganizationContactPlaceholders {
  readonly emailPlaceholder: string;
  readonly phonePlaceholder: string;
  readonly officePlaceholder: string;
}

export interface SocialPlaceholder {
  readonly platform: string;
  readonly label: string;
  readonly statusLabel: string;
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
  readonly contactPlaceholders: OrganizationContactPlaceholders;
  readonly socialPlaceholders: readonly SocialPlaceholder[];
  readonly ogImage: {
    readonly url: string;
    readonly width: number;
    readonly height: number;
    readonly alt: string;
  };
}
