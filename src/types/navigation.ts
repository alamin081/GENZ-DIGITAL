export interface NavItem {
  readonly title: string;
  readonly href: string;
  readonly description?: string;
  readonly exact?: boolean;
  readonly external?: boolean;
}

export interface FooterColumn {
  readonly title: string;
  readonly links: readonly NavItem[];
}

export interface NavigationConfig {
  readonly primary: readonly NavItem[];
  readonly tabletQuickLinks: readonly NavItem[];
  readonly cta: NavItem;
  readonly footer: {
    readonly services: readonly NavItem[];
    readonly company: readonly NavItem[];
  };
  readonly legal: readonly NavItem[];
}
