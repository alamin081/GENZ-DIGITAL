import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { IndustryCard, IndustryIcon } from "@/components/industries";
import { IntegratedApproachSection } from "@/components/sections/home";
import { JsonLd } from "@/components/seo";
import {
  Badge,
  Button,
  Section,
  SectionHeader,
} from "@/components/ui";
import { siteConfig } from "@/config/site";
import { getAllIndustries, industriesHubContent } from "@/content/industries";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/structured-data";
import { getAbsoluteUrl } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title:
    "Industries We Serve — Domain-Specific Software, AI, Infrastructure & Security",
  description:
    "Explore how GENZ DIGITAL engineers software, AI automation, IT infrastructure, data centers, intelligent surveillance, IoT, and cybersecurity across corporate, manufacturing, healthcare, education, retail, banking, government, and smart building sectors in Bangladesh.",
  path: "/industries",
  keywords: [
    "GENZ DIGITAL industries",
    "enterprise IT solutions by industry Bangladesh",
    "manufacturing IoT and CCTV Bangladesh",
    "healthcare and education technology infrastructure",
    "banking cybersecurity and access control",
    "smart building automation Bangladesh",
  ],
});

export default function IndustriesPage() {
  const industries = getAllIndustries();

  const structuredData = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ]),
    {
      "@context": "https://schema.org" as const,
      "@type": "CollectionPage",
      name: "Industries We Serve | GENZ DIGITAL",
      description:
        "Domain-specific software engineering, AI automation, IT infrastructure, data centers, physical security, IoT, and cybersecurity solutions across eight core industries.",
      url: getAbsoluteUrl("/industries"),
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: industries.length,
        itemListElement: industries.map((industry, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: industry.name,
          description: industry.cardSummary,
          url: getAbsoluteUrl(industry.canonicalPath),
        })),
      },
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* 1. Industries Hub Hero */}
      <section
        aria-labelledby="industries-hub-heading"
        className="relative overflow-hidden border-b border-surface-obsidian-border bg-surface-obsidian text-surface-obsidian-foreground"
      >
        <div
          aria-hidden="true"
          className="bg-blueprint-grid-dark pointer-events-none absolute inset-0 opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 h-[28rem] w-[36rem] rounded-full bg-brand/15 blur-3xl"
        />

        <div className="container-page relative py-16 md:py-24">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-surface-obsidian-muted"
          >
            <Link
              href="/"
              className="transition-enterprise hover:text-surface-obsidian-foreground"
            >
              Home
            </Link>
            <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
            <span
              className="text-surface-obsidian-foreground"
              aria-current="page"
            >
              Industries
            </span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="mb-5">
                <Badge variant="dark">
                  {industriesHubContent.hero.eyebrow}
                </Badge>
              </div>
              <h1
                id="industries-hub-heading"
                className="text-balance text-3xl font-semibold tracking-tight text-surface-obsidian-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]"
              >
                {industriesHubContent.hero.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-surface-obsidian-muted sm:text-lg">
                {industriesHubContent.hero.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild size="lg">
                  <Link href="/contact">
                    Get a Free Consultation
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-surface-obsidian-border bg-transparent text-surface-obsidian-foreground hover:bg-white/10"
                >
                  <a href="#industry-sectors">Browse All 8 Sectors</a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-surface-obsidian-border bg-surface-obsidian-elevated/90 p-5">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-brand-bright">
                  Direct Sector Index ({industries.length} Dedicated Guides)
                </p>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {industries.map((industry) => (
                    <li key={industry.slug}>
                      <Link
                        href={industry.canonicalPath}
                        className="group flex items-center gap-2 rounded-md border border-surface-obsidian-border/80 bg-surface-obsidian/60 px-3 py-2 text-xs text-surface-obsidian-foreground transition-enterprise hover:border-brand-bright/60 hover:bg-white/5"
                      >
                        <IndustryIcon
                          name={industry.icon}
                          className="size-3.5 shrink-0 text-brand-bright"
                        />
                        <span className="truncate font-medium">
                          {industry.shortName}
                        </span>
                        <ArrowRight
                          aria-hidden="true"
                          className="ml-auto size-3 shrink-0 opacity-50 transition-enterprise group-hover:translate-x-0.5 group-hover:text-brand-bright group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Cross-Sector Engineering Overview */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="industries-overview-heading"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow-label mb-3">
              {industriesHubContent.overview.eyebrow}
            </p>
            <h2
              id="industries-overview-heading"
              className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              {industriesHubContent.overview.title}
            </h2>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {industriesHubContent.overview.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* 3. Dedicated Industry Sector Grid */}
      <Section
        id="industry-sectors"
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="industry-sectors-heading"
      >
        <SectionHeader
          eyebrow="Dedicated Sector Solutions"
          title="Eight Industries Engineered with Domain-Specific Architecture"
          description="Select your sector to review concrete operational challenges, mapped GENZ DIGITAL capabilities, connected service pages, deployment workflows, and technical FAQs."
          titleId="industry-sectors-heading"
          className="mb-12"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <IndustryCard key={industry.slug} industry={industry} />
          ))}
        </div>
      </Section>

      {/* 4. Cross-Division Architectural Convergence */}
      <IntegratedApproachSection />

      {/* 5. Consultation CTA Band */}
      <Section
        surface="dark"
        spacing="default"
        aria-labelledby="industries-cta-heading"
        className="relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="bg-blueprint-grid-dark pointer-events-none absolute inset-0 opacity-45"
        />

        <div className="relative mx-auto max-w-3xl text-center">
          <div className="mb-4 flex justify-center">
            <Badge variant="dark">{industriesHubContent.cta.eyebrow}</Badge>
          </div>
          <h2
            id="industries-cta-heading"
            className="text-balance text-2xl font-semibold tracking-tight text-surface-obsidian-foreground sm:text-3xl lg:text-4xl"
          >
            {industriesHubContent.cta.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-surface-obsidian-muted sm:text-lg">
            {industriesHubContent.cta.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/contact">
                {industriesHubContent.cta.primaryLabel}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-surface-obsidian-border bg-transparent text-surface-obsidian-foreground hover:bg-white/10"
            >
              <Link href={industriesHubContent.cta.secondaryHref}>
                {industriesHubContent.cta.secondaryLabel}
              </Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
