import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Compass,
  Info,
  ShieldCheck,
} from "lucide-react";
import { FaqAccordion } from "@/components/sections/home/faq-accordion";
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
  Separator,
} from "@/components/ui";
import { siteConfig } from "@/config/site";
import { getIndividualService } from "@/content/services";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/lib/structured-data";
import { getAbsoluteUrl } from "@/lib/utils";
import { AdvisoryFrameworkSvg } from "./advisory-framework-svg";
import type { AdvisoryPageContent } from "./types";

export interface AdvisoryServiceTemplateProps {
  readonly content: AdvisoryPageContent;
}

export function AdvisoryServiceTemplate({
  content,
}: AdvisoryServiceTemplateProps) {
  const relatedEntries = content.related.refs
    .map((ref) => getIndividualService(ref.divisionSlug, ref.serviceSlug))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const structuredData = [
    {
      "@context": "https://schema.org" as const,
      "@type": "Service",
      name: content.breadcrumbLabel,
      description: content.seo.description,
      serviceType: content.divisionTitle,
      url: getAbsoluteUrl(content.canonicalPath),
      provider: {
        "@id": `${siteConfig.url}/#organization`,
      },
      areaServed: {
        "@type": "Country",
        name: siteConfig.address.countryName,
      },
    },
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: content.divisionTitle, path: `/services/${content.divisionSlug}` },
      { name: content.breadcrumbLabel, path: content.canonicalPath },
    ]),
    buildFaqSchema(content.faqs.items),
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* 1. Executive Consulting Hero with Unique H1 */}
      <Section
        surface="dark"
        spacing="spacious"
        pattern="grid-radial"
        bordered="bottom"
        aria-labelledby="advisory-hero-heading"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-7">
            <nav aria-label="Breadcrumb">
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
                  <ChevronRight className="size-3.5" />
                </li>
                <li>
                  <Link
                    href="/services"
                    className="transition-enterprise hover:text-surface-dark-foreground"
                  >
                    Services
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="size-3.5" />
                </li>
                <li>
                  <Link
                    href={`/services/${content.divisionSlug}`}
                    className="transition-enterprise hover:text-surface-dark-foreground"
                  >
                    {content.divisionTitle}
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="size-3.5" />
                </li>
                <li
                  aria-current="page"
                  className="font-medium text-surface-dark-foreground"
                >
                  {content.breadcrumbLabel}
                </li>
              </ol>
            </nav>

            <Badge variant="dark-tech">{content.hero.eyebrow}</Badge>

            <h1
              id="advisory-hero-heading"
              className="text-display-xl text-surface-dark-foreground"
            >
              {content.hero.h1}
            </h1>

            <p className="text-body-lg max-w-2xl text-surface-dark-muted">
              {content.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button asChild variant="brand" size="xl">
                <Link href="/contact">
                  Get a Free Consultation
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline-dark" size="xl">
                <Link href="#advisory-capabilities">Explore Capabilities</Link>
              </Button>
            </div>

            <ul className="grid gap-2.5 border-t border-surface-dark-border pt-6 sm:grid-cols-2">
              {content.hero.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-surface-dark-muted"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="size-4 shrink-0 text-accent-emerald-bright"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-surface-dark-border bg-surface-dark-elevated shadow-enterprise-lg">
              <div className="h-1 w-full bg-gradient-to-r from-brand via-accent-cyan-bright to-accent-emerald-bright" />
              <div className="relative aspect-video w-full overflow-hidden bg-surface-dark">
                <Image
                  src={content.hero.visual.src}
                  alt={content.hero.visual.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-start gap-3 border-t border-surface-dark-border px-5 py-4">
                <Compass
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-accent-cyan-bright"
                />
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-surface-dark-foreground">
                    {content.hero.visual.captionTitle}
                  </p>
                  <p className="font-mono text-xs text-surface-dark-muted">
                    {content.hero.visual.captionSubtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 2. Professional Introduction */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="advisory-intro-heading"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-3 lg:col-span-5">
            <p className="text-eyebrow text-brand">
              {content.introduction.eyebrow}
            </p>
            <h2
              id="advisory-intro-heading"
              className="text-heading-lg text-foreground"
            >
              {content.introduction.title}
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-7">
            {content.introduction.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-body-lg text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {content.introduction.principles.map((principle, index) => (
            <Panel
              key={principle.title}
              variant="subtle"
              className="space-y-3"
            >
              <span className="font-mono text-xs font-semibold text-brand">
                0{index + 1}
              </span>
              <h3 className="text-heading-sm text-foreground">
                {principle.title}
              </h3>
              <p className="text-body-sm text-muted-foreground">
                {principle.description}
              </p>
            </Panel>
          ))}
        </div>
      </Section>

      {/* 3. Service Capabilities */}
      <Section
        id="advisory-capabilities"
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="advisory-capabilities-heading"
        className="scroll-mt-20"
      >
        <SectionHeader
          eyebrow={content.capabilities.eyebrow}
          title={content.capabilities.title}
          description={content.capabilities.description}
          titleId="advisory-capabilities-heading"
          className="mb-12"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {content.capabilities.items.map((cap) => (
            <Card
              key={cap.code}
              variant="interactive"
              className="flex flex-col justify-between"
            >
              <CardHeader className="space-y-3">
                <Badge variant="brand" className="w-fit">
                  {cap.code}
                </Badge>
                <CardTitle>{cap.title}</CardTitle>
                <CardDescription>{cap.description}</CardDescription>
              </CardHeader>
              <CardContent className="border-t border-border/70 pt-4">
                <ul className="space-y-2">
                  {cap.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-foreground/85"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 size-3.5 shrink-0 text-accent-emerald"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* 4 & 5. Business Challenges & Proposed Solutions (Paired Consulting Matrix) */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="advisory-challenges-heading"
      >
        <SectionHeader
          eyebrow={content.challengesAndSolutions.eyebrow}
          title={content.challengesAndSolutions.title}
          description={content.challengesAndSolutions.description}
          titleId="advisory-challenges-heading"
          className="mb-12"
        />

        <div className="space-y-5">
          {content.challengesAndSolutions.pairs.map((pair) => (
            <div
              key={pair.number}
              className="grid overflow-hidden rounded-xl border border-border bg-card shadow-enterprise-xs lg:grid-cols-12"
            >
              <div className="space-y-2.5 bg-surface-subtle/80 p-6 lg:col-span-5 lg:border-r lg:border-border">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-status-warning">
                  <AlertTriangle className="size-3.5" aria-hidden="true" />
                  <span>Business Challenge {pair.number}</span>
                </div>
                <h3 className="text-heading-sm text-foreground">
                  {pair.challengeTitle}
                </h3>
                <p className="text-body-sm text-muted-foreground">
                  {pair.challengeDetail}
                </p>
              </div>

              <div className="space-y-2.5 p-6 lg:col-span-7">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-accent-emerald">
                  <ShieldCheck className="size-3.5" aria-hidden="true" />
                  <span>Proposed Engineering Solution</span>
                </div>
                <h4 className="font-heading text-base font-semibold text-foreground">
                  {pair.solutionTitle}
                </h4>
                <p className="text-body-sm text-muted-foreground">
                  {pair.solutionDetail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Executive Consulting Framework Diagram */}
      <Section
        surface="dark-elevated"
        spacing="default"
        pattern="grid-radial"
        bordered="bottom"
        aria-labelledby="advisory-framework-heading"
      >
        <SectionHeader
          eyebrow={content.framework.eyebrow}
          title={content.framework.title}
          description={content.framework.description}
          inverted
          titleId="advisory-framework-heading"
          className="mb-10"
        />

        <AdvisoryFrameworkSvg variant={content.frameworkVariant} />

        <div className="mt-5 flex items-start gap-3 rounded-lg border border-accent-emerald-bright/35 bg-accent-emerald/12 px-5 py-4">
          <ShieldCheck
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-accent-emerald-bright"
          />
          <p className="text-xs leading-relaxed text-surface-dark-foreground">
            <strong className="font-semibold">Advisory Governance: </strong>
            {content.framework.governanceStatement}
          </p>
        </div>

        <p className="mt-4 text-xs text-surface-dark-muted">
          {content.framework.footnote}
        </p>
      </Section>

      {/* 6. Methodology & Responsible Practice Governance */}
      <Section
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="advisory-methodology-heading"
      >
        <SectionHeader
          eyebrow={content.methodology.eyebrow}
          title={content.methodology.title}
          description={content.methodology.description}
          titleId="advisory-methodology-heading"
          className="mb-12"
        />

        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.methodology.steps.map((step) => (
            <li key={step.step} className="flex">
              <Card className="flex w-full flex-col justify-between">
                <CardHeader className="space-y-3">
                  <span className="inline-flex h-7 w-fit items-center rounded-sm bg-primary px-2.5 font-mono text-xs font-semibold text-primary-foreground">
                    Stage {step.step}
                  </span>
                  <CardTitle className="text-base">{step.title}</CardTitle>
                  <CardDescription>{step.detail}</CardDescription>
                </CardHeader>
                <CardContent className="border-t border-border/70 pt-3">
                  <p className="font-mono text-[11px] text-brand">
                    Output: {step.output}
                  </p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>

        <Panel variant="default" className="mt-10 space-y-5">
          <div className="flex items-center gap-2.5">
            <ShieldCheck aria-hidden="true" className="size-5 text-brand" />
            <h3 className="text-heading-sm text-foreground">
              {content.responsiblePractice.heading}
            </h3>
          </div>
          <p className="text-body-sm text-muted-foreground">
            {content.responsiblePractice.intro}
          </p>
          <ul className="grid gap-2.5 md:grid-cols-2">
            {content.responsiblePractice.commitments.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs leading-relaxed text-foreground/90"
              >
                <Check
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0 text-accent-emerald"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Separator />
          <div className="flex items-start gap-2.5 text-xs text-muted-foreground">
            <Info
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-brand"
            />
            <span>{content.responsiblePractice.transparencyNote}</span>
          </div>
        </Panel>
      </Section>

      {/* 7. Use Cases */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="advisory-usecases-heading"
      >
        <SectionHeader
          eyebrow={content.useCases.eyebrow}
          title={content.useCases.title}
          description={content.useCases.description}
          titleId="advisory-usecases-heading"
          action={
            <ActionLink href="/portfolio" withArrow>
              Explore reference portfolio
            </ActionLink>
          }
          className="mb-12"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.useCases.items.map((item) => (
            <Card key={item.title} variant="interactive">
              <CardHeader className="space-y-3">
                <Badge variant="tech" className="w-fit">
                  {item.organizationType}
                </Badge>
                <CardTitle className="text-base">{item.title}</CardTitle>
                <CardDescription>{item.scenario}</CardDescription>
                <p className="border-t border-border/70 pt-3 font-mono text-[11px] uppercase tracking-wider text-brand">
                  Outcome: {item.advisoryOutcome}
                </p>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      {/* 8. FAQs */}
      <Section
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="advisory-faq-heading"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-4">
            <SectionHeader
              eyebrow={content.faqs.eyebrow}
              title={content.faqs.title}
              description={content.faqs.description}
              titleId="advisory-faq-heading"
            />
            <div className="pt-2">
              <ActionLink href="/contact" withArrow>
                Schedule an advisory discussion
              </ActionLink>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion items={content.faqs.items} />
          </div>
        </div>
      </Section>

      {/* 9. Related Services */}
      {relatedEntries.length > 0 ? (
        <Section
          surface="canvas"
          spacing="default"
          bordered="bottom"
          aria-labelledby="advisory-related-heading"
        >
          <SectionHeader
            eyebrow={content.related.eyebrow}
            title={content.related.title}
            description={content.related.description}
            titleId="advisory-related-heading"
            action={
              <ActionLink href="/services" withArrow>
                View all 38 services
              </ActionLink>
            }
            className="mb-10"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedEntries.map(({ division, service }) => (
              <ServiceCard
                key={`${division.slug}-${service.slug}`}
                service={service}
                divisionIcon={division.icon}
              />
            ))}
          </div>
        </Section>
      ) : null}

      {/* 10. Consultation CTA */}
      <Section
        surface="dark"
        spacing="spacious"
        pattern="grid-radial"
        containerSize="narrow"
        aria-labelledby="advisory-cta-heading"
      >
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <Badge variant="dark-tech">{content.cta.eyebrow}</Badge>
          <h2
            id="advisory-cta-heading"
            className="text-display-xl text-surface-dark-foreground"
          >
            {content.cta.title}
          </h2>
          <p className="text-body-lg mx-auto max-w-2xl text-surface-dark-muted">
            {content.cta.description}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Button asChild variant="brand" size="xl">
              <Link href="/contact">
                {content.cta.primaryLabel}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline-dark" size="xl">
              <Link href={content.cta.secondaryHref}>
                {content.cta.secondaryLabel}
              </Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
