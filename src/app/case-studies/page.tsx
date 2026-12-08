import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight, Info } from "lucide-react";
import { CaseStudyBrowser } from "@/components/case-studies";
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
  caseStudiesHubContent,
  caseStudyProjectTypes,
  getAllCaseStudies,
} from "@/content/case-studies";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/structured-data";
import { getAbsoluteUrl } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: caseStudiesHubContent.seo.title,
  description: caseStudiesHubContent.seo.description,
  path: "/case-studies",
  keywords: caseStudiesHubContent.seo.keywords,
});

const TEMPLATE_PILLARS = [
  "01–03. Title, Overview & Industry Context",
  "04–05. Business Challenge & Formal Requirements",
  "06–07. Proposed Architecture & Solution Design",
  "08–10. Phased Execution, Tech Stack & Integrations",
  "11–12. Verified/Expected Outcomes & Reference Gallery",
  "13–14. Connected Services & Technical Consultation CTA",
] as const;

export default function CaseStudiesPage() {
  const studies = getAllCaseStudies();

  const structuredData = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ]),
    {
      "@context": "https://schema.org" as const,
      "@type": "CollectionPage",
      name: "GENZ DIGITAL Technical Case Studies",
      description: caseStudiesHubContent.seo.description,
      url: getAbsoluteUrl("/case-studies"),
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: studies.length,
        itemListElement: studies.map((study, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name:
            study.publicationStatus === "hypothetical-demonstration"
              ? `${study.title} (Hypothetical Demonstration)`
              : study.title,
          description: study.summary,
          url: getAbsoluteUrl(study.canonicalPath),
        })),
      },
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* 1. Case Studies Hero */}
      <Section
        surface="dark"
        pattern="grid-radial"
        spacing="default"
        bordered="bottom"
        aria-labelledby="case-studies-hero-heading"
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
            Case Studies
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <Badge variant="dark-tech">
                {caseStudiesHubContent.hero.eyebrow}
              </Badge>
              <Badge variant="warning">Labeled Demonstrations</Badge>
            </div>

            <h1
              id="case-studies-hero-heading"
              className="text-balance text-3xl font-semibold tracking-tight text-surface-dark-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]"
            >
              {caseStudiesHubContent.hero.h1}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-surface-dark-muted sm:text-lg">
              {caseStudiesHubContent.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href={caseStudiesHubContent.hero.primaryCta.href}>
                  {caseStudiesHubContent.hero.primaryCta.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-surface-dark-border bg-transparent text-surface-dark-foreground hover:bg-white/10 hover:text-surface-dark-foreground"
              >
                <a href="#case-studies-catalog">Browse All 8 Case Studies</a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Panel variant="dark" className="space-y-4 p-5 sm:p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent-cyan-bright">
                Structured Engineering Documentation
              </p>
              <dl className="grid grid-cols-3 gap-4 border-b border-surface-dark-border pb-4">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-surface-dark-muted">
                    Project Types
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-surface-dark-foreground">
                    0{caseStudyProjectTypes.length}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-surface-dark-muted">
                    Template Depth
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-surface-dark-foreground">
                    14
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
                Every case study follows a disciplined 14-section template
                covering challenges, requirements, layered architecture,
                protocols, KPI verification methods, and connected services.
              </p>
            </Panel>
          </div>
        </div>
      </Section>

      {/* 2. Verification Standard Notice + Interactive Browser */}
      <Section
        id="case-studies-catalog"
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="case-studies-catalog-heading"
      >
        <SectionHeader
          eyebrow="Technical Case Studies"
          title="Filter by Project Type Across Software, AI, Infrastructure & Security"
          description="Inspect deep technical walkthroughs organized across GENZ DIGITAL's eight core delivery archetypes."
          titleId="case-studies-catalog-heading"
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
              {caseStudiesHubContent.transparencyNotice.title}
            </p>
            <p className="text-xs leading-relaxed text-foreground/85">
              {caseStudiesHubContent.transparencyNotice.body}
            </p>
          </div>
        </Panel>

        <CaseStudyBrowser
          projectTypes={caseStudyProjectTypes}
          studies={studies}
        />
      </Section>

      {/* 3. Reusable 14-Section Documentation Standard */}
      <Section
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="case-study-standard-heading"
      >
        <SectionHeader
          eyebrow="Our Documentation Methodology"
          title="What Every GENZ DIGITAL Case Study Examines"
          description="Consistent engineering depth across hypothetical demonstrations and future verified client publications."
          titleId="case-study-standard-heading"
          action={
            <ActionLink href="/portfolio" withArrow>
              Explore Portfolio Demos
            </ActionLink>
          }
          className="mb-10"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATE_PILLARS.map((pillar) => (
            <Panel key={pillar} variant="default" className="p-5">
              <p className="text-sm font-medium text-foreground">{pillar}</p>
            </Panel>
          ))}
        </div>
      </Section>

      {/* 4. Consultation CTA */}
      <Section
        surface="dark"
        pattern="grid-radial"
        spacing="default"
        aria-labelledby="case-studies-cta-heading"
      >
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex justify-center">
            <Badge variant="dark-tech">{caseStudiesHubContent.cta.eyebrow}</Badge>
          </div>
          <h2
            id="case-studies-cta-heading"
            className="text-balance text-2xl font-semibold tracking-tight text-surface-dark-foreground sm:text-3xl lg:text-4xl"
          >
            {caseStudiesHubContent.cta.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-surface-dark-muted sm:text-lg">
            {caseStudiesHubContent.cta.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href={caseStudiesHubContent.cta.primaryHref}>
                {caseStudiesHubContent.cta.primaryLabel}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-surface-dark-border bg-transparent text-surface-dark-foreground hover:bg-white/10 hover:text-surface-dark-foreground"
            >
              <Link href={caseStudiesHubContent.cta.secondaryHref}>
                {caseStudiesHubContent.cta.secondaryLabel}
              </Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
