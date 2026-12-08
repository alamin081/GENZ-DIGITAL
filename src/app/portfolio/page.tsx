import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight, Info } from "lucide-react";
import { PortfolioGridBrowser } from "@/components/portfolio";
import { JsonLd } from "@/components/seo";
import {
  ActionLink,
  Badge,
  Button,
  Panel,
  Section,
  SectionHeader,
} from "@/components/ui";
import { siteConfig } from "@/config/site";
import {
  getAllProjects,
  portfolioCategories,
  portfolioHubContent,
} from "@/content/projects";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/structured-data";
import { getAbsoluteUrl } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: portfolioHubContent.seo.title,
  description: portfolioHubContent.seo.description,
  path: "/portfolio",
  keywords: portfolioHubContent.seo.keywords,
});

export default function PortfolioPage() {
  const projects = getAllProjects();

  const structuredData = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Portfolio", path: "/portfolio" },
    ]),
    {
      "@context": "https://schema.org" as const,
      "@type": "CollectionPage",
      name: "GENZ DIGITAL Engineering Portfolio — Reference Demonstrations",
      description: portfolioHubContent.seo.description,
      url: getAbsoluteUrl("/portfolio"),
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${project.title} (Demonstration Project)`,
          description: project.summary,
          url: getAbsoluteUrl(project.canonicalPath),
        })),
      },
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* 1. Portfolio Hero */}
      <Section
        surface="dark"
        pattern="grid-radial"
        spacing="default"
        bordered="bottom"
        aria-labelledby="portfolio-hero-heading"
      >
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-surface-dark-muted"
        >
          <Link
            href="/"
            className="transition-enterprise hover:text-surface-dark-foreground"
          >
            Home
          </Link>
          <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
          <span className="text-surface-dark-foreground" aria-current="page">
            Portfolio
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <Badge variant="dark-tech">
                {portfolioHubContent.hero.eyebrow}
              </Badge>
              <Badge variant="warning">Clearly Labeled Demos</Badge>
            </div>

            <h1
              id="portfolio-hero-heading"
              className="text-balance text-3xl font-semibold tracking-tight text-surface-dark-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]"
            >
              {portfolioHubContent.hero.h1}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-surface-dark-muted sm:text-lg">
              {portfolioHubContent.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href={portfolioHubContent.hero.primaryCta.href}>
                  {portfolioHubContent.hero.primaryCta.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-surface-dark-border bg-transparent text-surface-dark-foreground hover:bg-white/10 hover:text-surface-dark-foreground"
              >
                <a href="#portfolio-catalog">Browse Demonstrations</a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Panel variant="dark" className="space-y-4 p-5 sm:p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent-cyan-bright">
                Portfolio Coverage
              </p>
              <dl className="grid grid-cols-3 gap-4 border-b border-surface-dark-border pb-4">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-surface-dark-muted">
                    Categories
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-surface-dark-foreground">
                    {portfolioCategories.length}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-surface-dark-muted">
                    Demo Projects
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-surface-dark-foreground">
                    {projects.length}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-surface-dark-muted">
                    Divisions
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-surface-dark-foreground">
                    06
                  </dd>
                </div>
              </dl>
              <p className="text-xs leading-relaxed text-surface-dark-muted">
                Every blueprint below links directly to its full objectives,
                layered solution architecture, approved technology tags, and
                connected GENZ DIGITAL service pages.
              </p>
            </Panel>
          </div>
        </div>
      </Section>

      {/* 2. Demonstration Transparency Notice + Interactive Category Browser & Grid */}
      <Section
        id="portfolio-catalog"
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="portfolio-catalog-heading"
      >
        <SectionHeader
          eyebrow="Category-Based Architecture Showcase"
          title="Explore Demonstration Projects by Engineering Domain"
          description="Select any of our eleven technology categories to inspect representative solution architectures, technology stacks, and system boundaries."
          titleId="portfolio-catalog-heading"
          className="mb-8"
        />

        <Panel
          variant="subtle"
          className="mb-10 flex items-start gap-3 border-status-warning/35 bg-status-warning-subtle/40 p-4 sm:px-5 sm:py-4"
        >
          <Info
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-status-warning"
          />
          <div className="space-y-1">
            <p className="text-xs font-semibold text-foreground">
              {portfolioHubContent.demonstrationNotice.title}
            </p>
            <p className="text-xs leading-relaxed text-foreground/85">
              {portfolioHubContent.demonstrationNotice.body}
            </p>
          </div>
        </Panel>

        <PortfolioGridBrowser
          categories={portfolioCategories}
          projects={projects}
        />
      </Section>

      {/* 3. Category-to-Division Engineering Directory */}
      <Section
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="portfolio-categories-index-heading"
      >
        <SectionHeader
          eyebrow="Service Alignment"
          title="How Our Eleven Portfolio Categories Connect to Service Divisions"
          description="Every demonstration architecture corresponds directly to active GENZ DIGITAL service capabilities."
          titleId="portfolio-categories-index-heading"
          action={
            <ActionLink href="/services" withArrow>
              Explore all services
            </ActionLink>
          }
          className="mb-10"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioCategories.map((category) => {
            const matchingProject = projects.find(
              (project) => project.category === category.slug,
            );

            return (
              <Panel
                key={category.slug}
                variant="default"
                className="flex flex-col justify-between space-y-3 p-5"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-foreground">
                      {category.label}
                    </h3>
                    <Badge variant="tech">Demo</Badge>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {category.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
                  {matchingProject ? (
                    <ActionLink
                      href={matchingProject.canonicalPath}
                      withArrow
                      size="sm"
                    >
                      View Demo
                    </ActionLink>
                  ) : null}
                  <Link
                    href={`/services/${category.divisionSlug}`}
                    className="text-xs font-medium text-muted-foreground transition-enterprise hover:text-brand"
                  >
                    Related Division
                  </Link>
                </div>
              </Panel>
            );
          })}
        </div>
      </Section>

      {/* 4. Consultation CTA */}
      <Section
        surface="dark"
        pattern="grid-radial"
        spacing="default"
        aria-labelledby="portfolio-cta-heading"
      >
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex justify-center">
            <Badge variant="dark-tech">{portfolioHubContent.cta.eyebrow}</Badge>
          </div>
          <h2
            id="portfolio-cta-heading"
            className="text-balance text-2xl font-semibold tracking-tight text-surface-dark-foreground sm:text-3xl lg:text-4xl"
          >
            {portfolioHubContent.cta.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-surface-dark-muted sm:text-lg">
            {portfolioHubContent.cta.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href={portfolioHubContent.cta.primaryHref}>
                {portfolioHubContent.cta.primaryLabel}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-surface-dark-border bg-transparent text-surface-dark-foreground hover:bg-white/10 hover:text-surface-dark-foreground"
            >
              <Link href={portfolioHubContent.cta.secondaryHref}>
                {portfolioHubContent.cta.secondaryLabel}
              </Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
