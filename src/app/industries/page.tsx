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
    "Explore how GENZ DIGITAL engineers software, AI automation, IT infrastructure, data centers, intelligent surveillance, IoT, and IT consultancy across corporate, manufacturing, healthcare, education, retail, banking, government, and smart building sectors in Bangladesh.",
  path: "/industries",
  keywords: [
    "GENZ DIGITAL industries",
    "enterprise IT solutions by industry Bangladesh",
    "manufacturing IoT and CCTV Bangladesh",
    "healthcare and education technology infrastructure",
    "banking IT consultancy and access control",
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
        "Domain-specific software engineering, AI automation, IT infrastructure, data centers, physical security, IoT, and IT consultancy solutions across eight core industries.",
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
      <Section
        surface="dark"
        spacing="default"
        pattern="grid-radial"
        bordered="bottom"
        aria-labelledby="industries-hub-heading"
      >
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-surface-dark-muted">
            <li>
              <Link
                href="/"
                className="transition-enterprise hover:text-surface-dark-foreground"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5 opacity-60" />
            </li>
            <li
              className="font-medium text-surface-dark-foreground"
              aria-current="page"
            >
              Industries
            </li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="min-w-0 space-y-5 sm:space-y-6 lg:col-span-7">
            <div>
              <Badge
                variant="dark-tech"
                className="max-w-full whitespace-normal leading-snug"
              >
                {industriesHubContent.hero.eyebrow}
              </Badge>
            </div>

            <h1
              id="industries-hub-heading"
              className="text-display-xl text-balance text-surface-dark-foreground"
            >
              {industriesHubContent.hero.title}
            </h1>

            <p className="text-body-lg max-w-2xl text-pretty text-surface-dark-muted">
              {industriesHubContent.hero.description}
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                asChild
                variant="brand"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Link href="/contact">
                  Get a Free Consultation
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline-dark"
                size="lg"
                className="w-full sm:w-auto"
              >
                <a href="#industry-sectors">Browse All 8 Sectors</a>
              </Button>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-xl border border-surface-dark-border bg-surface-dark-elevated/95 p-5 shadow-enterprise-md sm:p-6">
              <p className="mb-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-accent-cyan-bright">
                Direct Sector Index ({industries.length} Dedicated Guides)
              </p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {industries.map((industry) => (
                  <li key={industry.slug} className="min-w-0">
                    <Link
                      href={industry.canonicalPath}
                      className="group flex min-w-0 items-center gap-2 rounded-md border border-surface-dark-border/80 bg-surface-dark/65 px-3 py-2.5 text-xs text-surface-dark-foreground transition-enterprise hover:border-accent-cyan-bright/60 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <IndustryIcon
                        name={industry.icon}
                        className="size-3.5 shrink-0 text-accent-cyan-bright"
                      />
                      <span className="truncate font-medium">
                        {industry.shortName}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="ml-auto size-3 shrink-0 opacity-60 transition-enterprise group-hover:translate-x-0.5 group-hover:text-accent-cyan-bright group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* 2. Cross-Sector Engineering Overview */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="industries-overview-heading"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="min-w-0 space-y-3 lg:col-span-5">
            <p className="text-eyebrow text-brand">
              {industriesHubContent.overview.eyebrow}
            </p>
            <h2
              id="industries-overview-heading"
              className="text-heading-lg text-balance text-foreground"
            >
              {industriesHubContent.overview.title}
            </h2>
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-7">
            {industriesHubContent.overview.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-body-lg text-pretty text-muted-foreground"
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
        className="scroll-mt-20"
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
        pattern="grid-radial"
        containerSize="narrow"
        aria-labelledby="industries-cta-heading"
      >
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex justify-center">
            <Badge variant="dark-tech">
              {industriesHubContent.cta.eyebrow}
            </Badge>
          </div>
          <h2
            id="industries-cta-heading"
            className="text-heading-lg text-balance text-surface-dark-foreground"
          >
            {industriesHubContent.cta.title}
          </h2>
          <p className="text-body-lg mx-auto mt-4 max-w-2xl text-pretty text-surface-dark-muted">
            {industriesHubContent.cta.description}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Button
              asChild
              variant="brand"
              size="lg"
              className="w-full sm:w-auto"
            >
              <Link href="/contact">
                {industriesHubContent.cta.primaryLabel}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline-dark"
              size="lg"
              className="w-full sm:w-auto"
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
