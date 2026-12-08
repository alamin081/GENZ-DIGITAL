import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  GitBranch,
  Info,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { JsonLd } from "@/components/seo";
import { ServiceCard } from "@/components/services/service-card";
import {
  ActionLink,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Panel,
  Section,
  SectionHeader,
} from "@/components/ui";
import { siteConfig } from "@/config/site";
import { getIndustryBySlug } from "@/content/industries";
import { getProjectBySlug } from "@/content/projects";
import { getIndividualService } from "@/content/services";
import { buildBreadcrumbSchema } from "@/lib/structured-data";
import { getAbsoluteUrl } from "@/lib/utils";
import type { CaseStudyDetail } from "@/types";
import { CaseStudyCard } from "./case-study-card";

export interface CaseStudyTemplateProps {
  readonly study: CaseStudyDetail;
  readonly siblingStudies: readonly CaseStudyDetail[];
}

const SECTION_JUMP_LINKS = [
  { href: "#overview", label: "Overview & Industry" },
  { href: "#challenge", label: "Challenge" },
  { href: "#requirements", label: "Requirements" },
  { href: "#architecture", label: "Architecture" },
  { href: "#solution-design", label: "Solution Design" },
  { href: "#implementation", label: "Implementation" },
  { href: "#technologies", label: "Technologies" },
  { href: "#integrations", label: "Integrations" },
  { href: "#outcomes", label: "Outcomes" },
  { href: "#gallery", label: "Gallery" },
  { href: "#related-services", label: "Related Services" },
] as const;

export function CaseStudyTemplate({
  study,
  siblingStudies,
}: CaseStudyTemplateProps) {
  const isDemo = study.publicationStatus === "hypothetical-demonstration";
  const industryPage = getIndustryBySlug(study.industrySlug);
  const relatedDemo = study.relatedPortfolioSlug
    ? getProjectBySlug(study.relatedPortfolioSlug)
    : undefined;

  const connectedServices = study.relatedServices
    .map((ref) => getIndividualService(ref.divisionSlug, ref.serviceSlug))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const structuredData = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
      { name: study.title, path: study.canonicalPath },
    ]),
    {
      "@context": "https://schema.org" as const,
      "@type": "TechArticle",
      headline: isDemo
        ? `${study.title} (Hypothetical Demonstration)`
        : study.title,
      description: study.seo.description,
      url: getAbsoluteUrl(study.canonicalPath),
      datePublished: study.publishedAt,
      inLanguage: siteConfig.language,
      image: getAbsoluteUrl(study.heroImage.src),
      proficiencyLevel: "Expert",
      about: [
        { "@type": "Thing", name: study.projectTypeLabel },
        { "@type": "Thing", name: study.industry },
      ],
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
        logo: {
          "@type": "ImageObject",
          url: getAbsoluteUrl("/images/brand/genz-digital-logo.png"),
        },
      },
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* 1. Project Title Hero */}
      <Section
        surface="dark"
        pattern="grid-radial"
        spacing="default"
        bordered="bottom"
        aria-labelledby="case-study-title-heading"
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
          <Link
            href="/case-studies"
            className="transition-enterprise hover:text-surface-dark-foreground"
          >
            Case Studies
          </Link>
          <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
          <span className="text-surface-dark-foreground" aria-current="page">
            {study.projectTypeLabel}
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <Badge variant={isDemo ? "warning" : "success"}>
                {study.statusBadgeLabel}
              </Badge>
              <Badge variant="dark-tech">{study.projectTypeLabel}</Badge>
              <Badge variant="dark">{study.industry}</Badge>
            </div>

            <h1
              id="case-study-title-heading"
              className="text-balance text-3xl font-semibold tracking-tight text-surface-dark-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]"
            >
              {study.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-surface-dark-muted sm:text-lg">
              {study.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/contact">
                  Discuss a Similar Project
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-surface-dark-border bg-transparent text-surface-dark-foreground hover:bg-white/10 hover:text-surface-dark-foreground"
              >
                <Link href="/case-studies">
                  <ArrowLeft aria-hidden="true" />
                  All Case Studies
                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-lg border border-surface-dark-border bg-surface-dark-elevated shadow-enterprise-lg">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={study.heroImage.src}
                  alt={study.heroImage.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/75 via-transparent to-transparent"
                />
              </div>
              <figcaption className="border-t border-surface-dark-border px-5 py-4 text-xs leading-relaxed text-surface-dark-muted">
                {study.heroImage.caption}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Section Jump Navigation */}
        <nav
          aria-label="Case study sections"
          className="mt-10 flex flex-wrap items-center gap-2 border-t border-surface-dark-border/80 pt-6"
        >
          <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-surface-dark-muted">
            Jump to:
          </span>
          {SECTION_JUMP_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-sm border border-surface-dark-border bg-white/5 px-2.5 py-1 text-xs text-surface-dark-foreground/90 transition-enterprise hover:border-accent-cyan-bright/50 hover:text-accent-cyan-bright"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </Section>

      {/* 2. Project Overview & 3. Industry */}
      <Section
        id="overview"
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="case-study-overview-heading"
      >
        {isDemo ? (
          <Panel
            variant="subtle"
            className="mb-12 flex items-start gap-3 border-status-warning/35 bg-status-warning-subtle/40 p-4 sm:px-5 sm:py-4"
          >
            <Info
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-status-warning"
            />
            <p className="text-xs leading-relaxed text-foreground/90">
              <strong className="font-semibold text-foreground">
                Hypothetical Demonstration Notice:
              </strong>{" "}
              {study.scenarioContext}. This technical case study illustrates
              GENZ DIGITAL&apos;s real engineering methodology, approved
              capabilities, and KPI measurement rigor. It does not represent a
              disclosed client engagement or fabricated post-deployment results.
            </p>
          </Panel>
        ) : null}

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* 2. Project Overview */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <p className="eyebrow-label">01 • Project Overview</p>
              <h2
                id="case-study-overview-heading"
                className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                Scope &amp; Technical Summary
              </h2>
            </div>

            <div className="space-y-4">
              {study.overview.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <Panel variant="default" className="space-y-3">
              <h3 className="text-heading-sm text-foreground">
                Core Architectural Scope
              </h3>
              <ul className="space-y-2">
                {study.overview.scopeSummary.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-foreground/90"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-accent-emerald"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>

          {/* 3. Industry */}
          <aside aria-labelledby="case-study-industry-heading" className="lg:col-span-5">
            <Panel variant="subtle" className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <p className="eyebrow-label">02 • Industry Context</p>
                <span className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-card text-brand">
                  <Building2 className="size-4" aria-hidden="true" />
                </span>
              </div>

              <div className="space-y-2">
                <h2
                  id="case-study-industry-heading"
                  className="text-xl font-semibold tracking-tight text-foreground"
                >
                  {study.industryContext.headline}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {study.industryContext.summary}
                </p>
              </div>

              <div className="border-t border-border pt-4">
                <h3 className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Sector Operational Drivers
                </h3>
                <ul className="space-y-2">
                  {study.industryContext.operationalDrivers.map((driver) => (
                    <li
                      key={driver}
                      className="flex items-start gap-2 text-xs leading-relaxed text-foreground/85"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 size-3.5 shrink-0 text-brand"
                      />
                      <span>{driver}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-border pt-4">
                {industryPage ? (
                  <ActionLink
                    href={industryPage.canonicalPath}
                    withArrow
                    size="sm"
                  >
                    Explore {industryPage.shortName} Solutions
                  </ActionLink>
                ) : null}
                {relatedDemo ? (
                  <Link
                    href={relatedDemo.canonicalPath}
                    className="text-xs font-medium text-muted-foreground transition-enterprise hover:text-brand"
                  >
                    View Portfolio Blueprint
                  </Link>
                ) : null}
              </div>
            </Panel>
          </aside>
        </div>
      </Section>

      {/* 4. Business Challenge */}
      <Section
        id="challenge"
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="case-study-challenge-heading"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-6">
            <p className="eyebrow-label">03 • Business Challenge</p>
            <h2
              id="case-study-challenge-heading"
              className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              {study.businessChallenge.headline}
            </h2>
            {study.businessChallenge.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid gap-4 lg:col-span-6">
            {study.businessChallenge.painPoints.map((point, index) => (
              <Card key={point} variant="default">
                <CardHeader className="flex-row items-start gap-3.5 space-y-0 p-5">
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-sm bg-status-warning-subtle text-status-warning">
                    <AlertTriangle className="size-4" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Constraint 0{index + 1}
                    </p>
                    <p className="text-sm leading-relaxed text-foreground">
                      {point}
                    </p>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* 5. Project Requirements */}
      <Section
        id="requirements"
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="case-study-requirements-heading"
      >
        <SectionHeader
          eyebrow="04 • Project Requirements"
          title="Functional, Operational & Security Requirements"
          description="Clear acceptance requirements established before architectural selection or component sizing."
          titleId="case-study-requirements-heading"
          className="mb-10"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <Panel variant="default" className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-heading-sm text-foreground">
                Functional Requirements
              </h3>
              <Badge variant="brand">Operational Scope</Badge>
            </div>
            <ul className="space-y-3">
              {study.projectRequirements.functional.map((req) => (
                <li
                  key={req}
                  className="flex items-start gap-2.5 text-sm text-foreground/90"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-accent-emerald"
                  />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel variant="subtle" className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-heading-sm text-foreground">
                Non-Functional, Safety &amp; Security Requirements
              </h3>
              <Badge variant="tech">Governance &amp; Resilience</Badge>
            </div>
            <ul className="space-y-3">
              {study.projectRequirements.nonFunctionalAndSecurity.map((req) => (
                <li
                  key={req}
                  className="flex items-start gap-2.5 text-sm text-foreground/90"
                >
                  <ShieldCheck
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-brand"
                  />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </Section>

      {/* 6. Proposed Technology Architecture */}
      <Section
        id="architecture"
        surface="dark"
        pattern="grid"
        spacing="default"
        bordered="bottom"
        aria-labelledby="case-study-architecture-heading"
      >
        <SectionHeader
          eyebrow="05 • Proposed Technology Architecture"
          title={study.proposedArchitecture.headline}
          description={study.proposedArchitecture.summary}
          inverted
          titleId="case-study-architecture-heading"
          className="mb-12"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {study.proposedArchitecture.layers.map((layer) => (
            <Card
              key={layer.tier}
              variant="dark-interactive"
              className="flex h-full flex-col justify-between"
            >
              <CardHeader className="space-y-3">
                <div className="flex items-center gap-2">
                  <Layers
                    aria-hidden="true"
                    className="size-4 text-accent-cyan-bright"
                  />
                  <span className="font-mono text-xs font-semibold tracking-wider text-accent-cyan-bright">
                    {layer.tier}
                  </span>
                </div>
                <CardTitle className="text-surface-dark-foreground">
                  {layer.name}
                </CardTitle>
                <CardDescription className="text-surface-dark-muted">
                  {layer.role}
                </CardDescription>
              </CardHeader>

              <CardContent className="border-t border-surface-dark-border pt-4">
                <ul className="flex flex-wrap gap-1.5">
                  {layer.components.map((component) => (
                    <li key={component}>
                      <Badge variant="dark-tech" className="text-[10px]">
                        {component}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* 7. Solution Design & 8. Implementation Approach */}
      <Section
        id="solution-design"
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="case-study-solution-heading"
      >
        <SectionHeader
          eyebrow="06 • Solution Design"
          title={study.solutionDesign.headline}
          description={study.solutionDesign.summary}
          titleId="case-study-solution-heading"
          className="mb-10"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {study.solutionDesign.decisions.map((decision, idx) => (
            <Card key={decision.title} variant="default" className="h-full">
              <CardHeader className="space-y-2.5">
                <Badge variant="tech" className="w-fit">
                  Design Decision 0{idx + 1}
                </Badge>
                <CardTitle>{decision.title}</CardTitle>
                <CardDescription>{decision.detail}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      {/* 8. Implementation Approach */}
      <Section
        id="implementation"
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="case-study-implementation-heading"
      >
        <SectionHeader
          eyebrow="07 • Implementation Approach"
          title="Phased Delivery & Phase-Gate Acceptance"
          description={study.implementationApproach.summary}
          titleId="case-study-implementation-heading"
          className="mb-10"
        />

        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {study.implementationApproach.phases.map((phase) => (
            <li key={phase.phase} className="flex">
              <Card variant="default" className="flex w-full flex-col justify-between">
                <CardHeader className="space-y-2.5">
                  <span className="inline-flex w-fit items-center rounded-sm bg-primary px-2 py-0.5 font-mono text-xs font-semibold text-primary-foreground">
                    {phase.phase}
                  </span>
                  <CardTitle className="text-base">{phase.title}</CardTitle>
                  <CardDescription>{phase.activities}</CardDescription>
                </CardHeader>
                <div className="border-t border-border/70 px-6 py-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Gate Deliverable
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-foreground">
                    {phase.gateDeliverable}
                  </p>
                </div>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      {/* 9. Technologies and Components & 10. Integration Details */}
      <Section
        id="technologies"
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="case-study-technologies-heading"
      >
        <SectionHeader
          eyebrow="08 • Technologies & Components"
          title="Approved Software, Hardware Categories & Governance Standards"
          description="Every component reflects GENZ DIGITAL's approved, vendor-neutral engineering capabilities."
          titleId="case-study-technologies-heading"
          className="mb-10"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {study.technologiesAndComponents.map((group) => (
            <Panel key={group.group} variant="default" className="space-y-4">
              <h3 className="text-heading-sm text-foreground">{group.group}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Badge
                      variant="tech"
                      className="px-2.5 py-1 text-foreground"
                    >
                      {item}
                    </Badge>
                  </li>
                ))}
              </ul>
            </Panel>
          ))}
        </div>
      </Section>

      {/* 10. Integration Details */}
      <Section
        id="integrations"
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="case-study-integrations-heading"
      >
        <SectionHeader
          eyebrow="09 • Integration Details"
          title="Cross-System Protocols, Interfaces & Security Boundaries"
          description={study.integrationDetails.summary}
          titleId="case-study-integrations-heading"
          className="mb-10"
        />

        <div className="grid gap-5 md:grid-cols-3">
          {study.integrationDetails.touchpoints.map((point) => (
            <Panel
              key={`${point.source}-${point.target}`}
              variant="default"
              className="flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-brand">
                  <GitBranch className="size-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                    {point.protocol}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {point.source} &rarr; {point.target}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {point.purpose}
                </p>
              </div>
            </Panel>
          ))}
        </div>
      </Section>

      {/* 11. Results and Outcomes */}
      <Section
        id="outcomes"
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="case-study-outcomes-heading"
      >
        <SectionHeader
          eyebrow="10 • Results & Outcomes"
          title={
            isDemo
              ? "Expected Operational Outcomes & Verification KPI Framework"
              : "Verified Results & Measurable Outcomes"
          }
          titleId="case-study-outcomes-heading"
          className="mb-8"
        />

        <Panel
          variant="subtle"
          className="mb-8 flex items-start gap-3 border-status-warning/35 bg-status-warning-subtle/40 p-4 sm:px-5 sm:py-4"
        >
          <Info
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-status-warning"
          />
          <p className="text-xs leading-relaxed text-foreground/90">
            {study.resultsAndOutcomes.verificationNotice}
          </p>
        </Panel>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <Panel variant="default" className="space-y-4 lg:col-span-5">
            <h3 className="text-heading-sm text-foreground">
              Intended Operational Improvements
            </h3>
            <ul className="space-y-3">
              {study.resultsAndOutcomes.expectedOperationalOutcomes.map(
                (outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2.5 text-sm text-foreground/90"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-accent-emerald"
                    />
                    <span>{outcome}</span>
                  </li>
                ),
              )}
            </ul>
          </Panel>

          <Panel variant="default" className="overflow-hidden p-0 lg:col-span-7">
            <div className="border-b border-border px-6 py-4">
              <h3 className="text-heading-sm text-foreground">
                Measurable KPI Verification Framework
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border bg-surface-subtle text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-6 py-3 font-medium">
                      Metric
                    </th>
                    <th scope="col" className="px-6 py-3 font-medium">
                      How Measured
                    </th>
                    <th scope="col" className="px-6 py-3 font-medium">
                      Status / Verified Value
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/80">
                  {study.resultsAndOutcomes.measurableKpiFramework.map(
                    (row) => (
                      <tr key={row.metric}>
                        <td className="px-6 py-4 font-medium text-foreground">
                          {row.metric}
                        </td>
                        <td className="px-6 py-4 text-xs leading-relaxed text-muted-foreground">
                          {row.measurementMethod}
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant={isDemo ? "outline" : "success"}>
                            {row.statusValue}
                          </Badge>
                        </td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
      </Section>

      {/* 12. Project Gallery */}
      <Section
        id="gallery"
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="case-study-gallery-heading"
      >
        <SectionHeader
          eyebrow="11 • Project Gallery"
          title="Architectural Reference Visuals"
          description="Reference architectural imagery illustrating the technical layers covered in this case study."
          titleId="case-study-gallery-heading"
          className="mb-10"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {study.gallery.map((item) => (
            <figure
              key={item.title}
              className="overflow-hidden rounded-lg border border-border bg-card shadow-enterprise-xs"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-dark">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="space-y-1 border-t border-border p-4">
                <p className="text-sm font-semibold text-foreground">
                  {item.title}
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* 13. Related Services */}
      <Section
        id="related-services"
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="case-study-services-heading"
      >
        <SectionHeader
          eyebrow="12 • Related Services"
          title="GENZ DIGITAL Services Powering This Architecture"
          description="Explore the dedicated service divisions and practices connected to this case study."
          titleId="case-study-services-heading"
          action={
            <ActionLink href="/services" withArrow>
              Explore all services
            </ActionLink>
          }
          className="mb-10"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {connectedServices.map((entry) => (
            <ServiceCard
              key={entry.service.href}
              service={entry.service}
              divisionIcon={entry.division.icon}
            />
          ))}
        </div>
      </Section>

      {/* Adjacent Case Studies Discovery */}
      {siblingStudies.length > 0 ? (
        <Section
          surface="subtle"
          spacing="default"
          bordered="bottom"
          aria-labelledby="case-study-more-heading"
        >
          <SectionHeader
            eyebrow="Continue Reading"
            title="More Technical Case Study Demonstrations"
            titleId="case-study-more-heading"
            action={
              <ActionLink href="/case-studies" withArrow>
                View all case studies
              </ActionLink>
            }
            className="mb-10"
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {siblingStudies.map((sibling) => (
              <CaseStudyCard key={sibling.slug} study={sibling} />
            ))}
          </div>
        </Section>
      ) : null}

      {/* 14. Contact CTA */}
      <Section
        surface="dark"
        pattern="grid-radial"
        spacing="default"
        aria-labelledby="case-study-cta-heading"
      >
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex justify-center">
            <Badge variant="dark-tech">Engineering Consultation</Badge>
          </div>
          <h2
            id="case-study-cta-heading"
            className="text-balance text-2xl font-semibold tracking-tight text-surface-dark-foreground sm:text-3xl lg:text-4xl"
          >
            Planning a {study.projectTypeLabel} Project?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-surface-dark-muted sm:text-lg">
            Let&apos;s evaluate your operational requirements, site conditions,
            and integration boundaries together before committing budget.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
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
              className="border-surface-dark-border bg-transparent text-surface-dark-foreground hover:bg-white/10 hover:text-surface-dark-foreground"
            >
              <Link href="/case-studies">Browse All Case Studies</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
