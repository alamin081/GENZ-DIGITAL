import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Info,
  Layers,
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
} from "@/components/ui";
import { siteConfig } from "@/config/site";
import { getIndividualService } from "@/content/services";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/lib/structured-data";
import { getAbsoluteUrl } from "@/lib/utils";
import type { IndustryDetailContent } from "@/types";
import { IndustryIcon } from "./industry-icon";

export interface IndustryDetailTemplateProps {
  readonly content: IndustryDetailContent;
}

export function IndustryDetailTemplate({
  content,
}: IndustryDetailTemplateProps) {
  const connectedServices = content.serviceConnections.refs
    .map((ref) => getIndividualService(ref.divisionSlug, ref.serviceSlug))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const structuredData = [
    {
      "@context": "https://schema.org" as const,
      "@type": "WebPage",
      name: content.seo.title,
      description: content.seo.description,
      url: getAbsoluteUrl(content.canonicalPath),
      about: {
        "@type": "Thing",
        name: content.name,
      },
      publisher: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
      { name: content.name, path: content.canonicalPath },
    ]),
    buildFaqSchema(content.faqs.items),
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* 1. Industry-Specific Hero */}
      <Section
        surface="dark"
        spacing="spacious"
        pattern="grid-radial"
        bordered="bottom"
        aria-labelledby="industry-hero-heading"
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
                    href="/industries"
                    className="transition-enterprise hover:text-surface-dark-foreground"
                  >
                    Industries
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="size-3.5" />
                </li>
                <li
                  aria-current="page"
                  className="font-medium text-surface-dark-foreground"
                >
                  {content.name}
                </li>
              </ol>
            </nav>

            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="dark-tech">{content.hero.eyebrow}</Badge>
            </div>

            <h1
              id="industry-hero-heading"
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
                <Link href="#technology-solutions">Explore Solutions</Link>
              </Button>
            </div>

            <ul className="grid gap-2.5 border-t border-surface-dark-border pt-6 sm:grid-cols-2">
              {content.solutionHighlights.map((item) => (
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
                <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-surface-dark-border bg-surface-dark text-accent-cyan-bright">
                  <IndustryIcon name={content.icon} className="size-4" />
                </span>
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

      {/* Sector Context Overview */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="industry-overview-heading"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-3 lg:col-span-5">
            <p className="text-eyebrow text-brand">{content.overview.eyebrow}</p>
            <h2
              id="industry-overview-heading"
              className="text-heading-lg text-foreground"
            >
              {content.overview.title}
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-7">
            {content.overview.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-body-lg text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* 2. Business Challenges */}
      <Section
        surface="dark"
        spacing="default"
        pattern="grid"
        bordered="bottom"
        aria-labelledby="industry-challenges-heading"
      >
        <SectionHeader
          eyebrow={content.challenges.eyebrow}
          title={content.challenges.title}
          description={content.challenges.description}
          inverted
          titleId="industry-challenges-heading"
          className="mb-12"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {content.challenges.items.map((item) => (
            <Card key={item.number} variant="dark">
              <CardHeader className="space-y-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent-cyan-bright">
                  <AlertTriangle className="size-3.5" aria-hidden="true" />
                  Sector Challenge {item.number}
                </span>
                <CardTitle className="text-surface-dark-foreground">
                  {item.title}
                </CardTitle>
                <CardDescription className="text-surface-dark-muted">
                  {item.detail}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      {/* 3. Relevant Technology Solutions */}
      <Section
        id="technology-solutions"
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="industry-solutions-heading"
        className="scroll-mt-20"
      >
        <SectionHeader
          eyebrow={content.solutions.eyebrow}
          title={content.solutions.title}
          description={content.solutions.description}
          titleId="industry-solutions-heading"
          className="mb-12"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {content.solutions.items.map((solution) => (
            <Card
              key={solution.code}
              variant="interactive"
              className="flex flex-col justify-between"
            >
              <CardHeader className="space-y-3">
                <Badge variant="brand" className="w-fit">
                  {solution.code}
                </Badge>
                <CardTitle>{solution.title}</CardTitle>
                <CardDescription>{solution.summary}</CardDescription>
              </CardHeader>
              <CardContent className="border-t border-border/70 pt-4">
                <ul className="space-y-2">
                  {solution.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2 text-xs text-foreground/85"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 size-3.5 shrink-0 text-accent-emerald"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* 4. Service Connections */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="industry-services-heading"
      >
        <SectionHeader
          eyebrow={content.serviceConnections.eyebrow}
          title={content.serviceConnections.title}
          description={content.serviceConnections.description}
          titleId="industry-services-heading"
          action={
            <ActionLink href="/services" withArrow>
              View full service catalog
            </ActionLink>
          }
          className="mb-12"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {connectedServices.map(({ division, service }) => (
            <ServiceCard
              key={`${division.slug}-${service.slug}`}
              service={service}
              divisionIcon={division.icon}
            />
          ))}
        </div>
      </Section>

      {/* 5. Application Scenarios */}
      <Section
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="industry-scenarios-heading"
      >
        <SectionHeader
          eyebrow={content.scenarios.eyebrow}
          title={content.scenarios.title}
          description={content.scenarios.description}
          titleId="industry-scenarios-heading"
          className="mb-12"
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {content.scenarios.items.map((scenario) => (
            <Card
              key={scenario.title}
              variant="default"
              className="flex flex-col justify-between"
            >
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="tech">{scenario.tag}</Badge>
                  <Layers
                    aria-hidden="true"
                    className="size-4 text-brand"
                  />
                </div>
                <CardTitle className="text-base">{scenario.title}</CardTitle>
                <CardDescription>{scenario.context}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2.5 border-t border-border/70 pt-4 text-xs">
                <p className="text-muted-foreground">
                  <strong className="font-semibold text-foreground">
                    Integrated Stack:{" "}
                  </strong>
                  {scenario.integratedStack}
                </p>
                <p className="text-muted-foreground">
                  <strong className="font-semibold text-accent-emerald">
                    Operational Focus:{" "}
                  </strong>
                  {scenario.operationalValue}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* 6. Implementation Process */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="industry-process-heading"
      >
        <SectionHeader
          eyebrow={content.process.eyebrow}
          title={content.process.title}
          description={content.process.description}
          titleId="industry-process-heading"
          className="mb-12"
        />

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {content.process.steps.map((step) => (
            <li key={step.step} className="flex">
              <Card className="w-full">
                <CardHeader className="space-y-3 p-5">
                  <span className="inline-flex h-7 w-fit items-center rounded-sm bg-primary px-2.5 font-mono text-xs font-semibold text-primary-foreground">
                    {step.step}
                  </span>
                  <CardTitle className="text-base">{step.title}</CardTitle>
                  <CardDescription className="text-xs leading-relaxed">
                    {step.detail}
                  </CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ol>

        {content.process.sectorNote ? (
          <Panel
            variant="subtle"
            className="mt-8 flex items-start gap-3 p-4 sm:px-5 sm:py-4"
          >
            <Info
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-brand"
            />
            <p className="text-xs leading-relaxed text-muted-foreground">
              {content.process.sectorNote}
            </p>
          </Panel>
        ) : null}
      </Section>

      {/* 7. FAQs */}
      <Section
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="industry-faq-heading"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-4">
            <SectionHeader
              eyebrow={content.faqs.eyebrow}
              title={content.faqs.title}
              description={content.faqs.description}
              titleId="industry-faq-heading"
            />
            <div className="pt-2">
              <ActionLink href="/contact" withArrow>
                Speak with a sector solutions architect
              </ActionLink>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion items={content.faqs.items} />
          </div>
        </div>
      </Section>

      {/* 8. Consultation CTA */}
      <Section
        surface="dark"
        spacing="spacious"
        pattern="grid-radial"
        containerSize="narrow"
        aria-labelledby="industry-cta-heading"
      >
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <Badge variant="dark-tech">{content.cta.eyebrow}</Badge>
          <h2
            id="industry-cta-heading"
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
