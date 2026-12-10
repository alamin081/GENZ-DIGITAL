export interface ColorTokenSpec {
  readonly name: string;
  readonly token: string;
  readonly swatchClass: string;
  readonly role: string;
  readonly hexApprox: string;
}

export interface TypographyTokenSpec {
  readonly label: string;
  readonly className: string;
  readonly font: string;
  readonly weight: string;
  readonly usage: string;
}

export interface ContainerTokenSpec {
  readonly size: "prose" | "narrow" | "default" | "wide";
  readonly maxWidth: string;
  readonly usage: string;
}

export interface BreakpointSpec {
  readonly token: string;
  readonly minWidth: string;
  readonly behavior: string;
}

export const designSystemTokens = {
  colors: {
    brand: [
      {
        name: "Azure Blue (Primary)",
        token: "--brand / --brand-royal",
        swatchClass: "bg-brand",
        role: "Official GENZ DIGITAL primary color (#3B9AF2) — top announcement bar, primary CTAs, focus rings & accents",
        hexApprox: "#3B9AF2",
      },
      {
        name: "Deep Azure",
        token: "--primary / --brand-deep",
        swatchClass: "bg-primary",
        role: "High-contrast links, active anchors & deeper azure accents (#1668B8 / hover #2282DB)",
        hexApprox: "#1668B8",
      },
      {
        name: "Soft Azure Tint",
        token: "--brand-tint / --brand-light",
        swatchClass: "bg-brand-tint border border-border",
        role: "Subtle interactive washes & light callout surfaces",
        hexApprox: "#EEF7FF",
      },
      {
        name: "Deep Blue Slate (Dark Band)",
        token: "--surface-dark / --brand-navy-950",
        swatchClass: "bg-surface-dark",
        role: "High-contrast enterprise footer and dark showcase surfaces harmonized with Deep Blue",
        hexApprox: "#0F2547",
      },
    ] satisfies readonly ColorTokenSpec[],
    accents: [
      {
        name: "DIGITAL Emerald",
        token: "--accent-emerald-600 / accent-emerald",
        swatchClass: "bg-accent-emerald",
        role: "Aligned with official DIGITAL logo emerald — uptime, SLA & verified status indicators",
        hexApprox: "#006B35",
      },
      {
        name: "Signal Deep Blue",
        token: "--status-info / accent-cyan",
        swatchClass: "bg-accent-cyan",
        role: "System architecture callouts, AI pipelines & engineering telemetry highlights",
        hexApprox: "#1E4F9A",
      },
      {
        name: "Alert Amber",
        token: "--status-warning / status-warning",
        swatchClass: "bg-status-warning",
        role: "Perimeter security alerts, maintenance notices & advisory flags",
        hexApprox: "#9A5B04",
      },
      {
        name: "Critical Crimson",
        token: "--destructive / --brand-crimson",
        swatchClass: "bg-destructive",
        role: "Logo heritage crimson accent, validation errors & critical alerts",
        hexApprox: "#DC2626",
      },
    ] satisfies readonly ColorTokenSpec[],
    surfaces: [
      {
        name: "Pure White Canvas",
        token: "--background",
        swatchClass: "bg-background border border-border",
        role: "Official primary website background for clean corporate readability",
        hexApprox: "#FFFFFF",
      },
      {
        name: "Primary Text Ink",
        token: "--foreground",
        swatchClass: "bg-foreground",
        role: "Official primary typography ink for headings, labels & body copy",
        hexApprox: "#111827",
      },
      {
        name: "Hairline Border",
        token: "--border",
        swatchClass: "bg-border",
        role: "Official 1px structural borders, card outlines & section dividers",
        hexApprox: "#E5E7EB",
      },
      {
        name: "Subtle Neutral Band",
        token: "--surface-subtle",
        swatchClass: "bg-surface-subtle border border-border",
        role: "Crisp neutral surface for secondary grids & panel wells",
        hexApprox: "#F8FAFC",
      },
    ] satisfies readonly ColorTokenSpec[],
  },
  typography: [
    {
      label: "Display 2XL",
      className: "text-display-2xl",
      font: "Plus Jakarta Sans",
      weight: "700",
      usage: "Flagship homepage hero headlines (38px -> 68px fluid)",
    },
    {
      label: "Display XL",
      className: "text-display-xl",
      font: "Plus Jakarta Sans",
      weight: "700",
      usage: "Practice & industry landing page hero titles (32px -> 54px fluid)",
    },
    {
      label: "Heading LG",
      className: "text-heading-lg",
      font: "Plus Jakarta Sans",
      weight: "700",
      usage: "Primary section titles & architectural statements (28px -> 42px fluid)",
    },
    {
      label: "Heading MD",
      className: "text-heading-md",
      font: "Plus Jakarta Sans",
      weight: "600",
      usage: "Sub-sections, feature pillars, case-study chapters (22px -> 32px fluid)",
    },
    {
      label: "Heading SM",
      className: "text-heading-sm",
      font: "Plus Jakarta Sans",
      weight: "600",
      usage: "Card titles, panel headers, mega-menu column titles (18px -> 22px)",
    },
    {
      label: "Eyebrow / Technical Label",
      className: "text-eyebrow",
      font: "JetBrains Mono",
      weight: "500",
      usage: "Section kickers, ISO/Tier badges, SLA tags (12px uppercase +0.12em)",
    },
    {
      label: "Body Large",
      className: "text-body-lg",
      font: "Inter",
      weight: "400",
      usage: "Hero subtitles, executive summaries, lead paragraphs (18px / 1.68)",
    },
    {
      label: "Body Default",
      className: "text-body-md",
      font: "Inter",
      weight: "400",
      usage: "Primary narrative copy, technical descriptions (16px / 1.65)",
    },
    {
      label: "Body Small",
      className: "text-body-sm",
      font: "Inter",
      weight: "400",
      usage: "Card summaries, navigation descriptions, form helper text (14px / 1.58)",
    },
  ] satisfies readonly TypographyTokenSpec[],
  spacing: {
    baseUnit: "4px (0.25rem)",
    sectionRhythm: [
      { name: "Compact", classes: "py-12 md:py-16", pixels: "48px -> 64px" },
      { name: "Default", classes: "py-16 md:py-24", pixels: "64px -> 96px" },
      { name: "Spacious", classes: "py-20 md:py-28 lg:py-32", pixels: "80px -> 128px" },
    ],
  },
  breakpoints: [
    { token: "base", minWidth: "0px", behavior: "Single-column mobile-first stack, compact 16px gutters, mobile nav drawer" },
    { token: "sm", minWidth: "640px", behavior: "2-column metric grids, side-by-side CTA groups, 24px gutters" },
    { token: "md", minWidth: "768px", behavior: "2-column service & form layouts, expanded section vertical rhythm" },
    { token: "lg", minWidth: "1024px", behavior: "Desktop mega menu active, 3-column capability grids, 32px gutters" },
    { token: "xl", minWidth: "1280px", behavior: "Full 1280px enterprise container width, asymmetric editorial splits" },
    { token: "2xl", minWidth: "1536px", behavior: "Widescreen 1440px wide-container ceiling for flagship showcases" },
  ] satisfies readonly BreakpointSpec[],
  containers: [
    { size: "prose", maxWidth: "768px (max-w-3xl)", usage: "Long-form engineering blog posts, legal policies" },
    { size: "narrow", maxWidth: "1024px (max-w-5xl)", usage: "Consultation forms, focused CTA banners, FAQs" },
    { size: "default", maxWidth: "1280px (max-w-7xl)", usage: "Standard corporate grids, services, portfolio, footer" },
    { size: "wide", maxWidth: "1440px (max-w-[1440px])", usage: "Hero showcases, mega-menu panels, infrastructure diagrams" },
  ] satisfies readonly ContainerTokenSpec[],
  motion: [
    { name: "Micro-Interaction (Fast)", duration: "150ms", easing: "cubic-bezier(0.2, 0, 0, 1)", usage: "Button fills, focus rings, link underlines, icon chevrons" },
    { name: "Surface & Card Transition (Base)", duration: "220ms", easing: "cubic-bezier(0.16, 1, 0.3, 1)", usage: "Card elevation lift (-2px), mega-menu panels, form states" },
    { name: "Editorial Reveal (Slow)", duration: "360ms", easing: "cubic-bezier(0.16, 1, 0.3, 1)", usage: "Subtle 10px fade-up on section entry; disabled under reduced motion" },
  ],
} as const;
