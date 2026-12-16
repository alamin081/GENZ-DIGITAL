export interface CompanyMetricItem {
  readonly id: string;
  readonly target: number;
  readonly suffix: string;
  readonly label: string;
  readonly aboutCaption: string;
}

/**
 * Single source of truth for GENZ DIGITAL's headline delivery metrics,
 * shared between the Homepage counter strip and the About page "Who We Are" tiles.
 */
export const companyDeliveryMetrics: readonly CompanyMetricItem[] = [
  {
    id: "happy-clients",
    target: 50,
    suffix: "+",
    label: "Happy clients",
    aboutCaption:
      "Happy clients supported across digital platforms and infrastructure",
  },
  {
    id: "years-in-business",
    target: 1,
    suffix: "+",
    label: "Years in business",
    aboutCaption:
      "Years in business delivering disciplined, engineering-first technology",
  },
  {
    id: "projects",
    target: 5,
    suffix: "+",
    label: "Enterprise projects",
    aboutCaption:
      "Enterprise projects delivered across software, AI & infrastructure",
  },
  {
    id: "team-members",
    target: 10,
    suffix: "+",
    label: "Specialists on the team",
    aboutCaption:
      "Specialists on the team working together under one roof",
  },
] as const;
