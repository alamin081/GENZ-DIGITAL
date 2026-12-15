import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Cpu,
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
} from "@/components/ui";
import { siteConfig } from "@/config/site";
import { getIndividualService } from "@/content/services";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/lib/structured-data";
import { getAbsoluteUrl } from "@/lib/utils";
import { IotArchitectureSvg } from "./iot-architecture-svg";
import type { IotServicePageContent } from "./types";

export interface IotServiceTemplateProps {
  readonly content: IotServicePageContent;
}

export function IotServiceTemplate({ content }: IotServiceTemplateProps) {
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

      {/* Hero with One Descriptive H1 */}
      <Section
        surface="dark"
        spacing="spacious"
        pattern="grid-radial"
        bordered="bottom"
        aria-labelledby="iot-hero-heading"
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
              id="iot-hero-heading"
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
                <Link href="#solution-architecture">View Architecture</Link>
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
                <Cpu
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

      {/* Service Introduction */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="iot-intro-heading"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-3 lg:col-span-5">
            <p className="text-eyebrow text-brand">
              {content.introduction.eyebrow}
            </p>
            <h2
              id="iot-intro-heading"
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

      {/* Capability Tracks (IoT Solutions + Industrial IoT, or Smart Automation) */}
      {content.capabilityTracks.map((track, idx) => (
        <Section
          key={track.id}
          id={track.id}
          surface={idx % 2 === 0 ? "subtle" : "canvas"}
          spacing="default"
          bordered="bottom"
          aria-labelledby={`${track.id}-heading`}
          className="scroll-mt-20"
        >
          <SectionHeader
            eyebrow={track.eyebrow}
            title={track.title}
            description={track.description}
            titleId={`${track.id}-heading`}
            className="mb-12"
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {track.items.map((cap) => (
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
      ))}

      {/* Solution Architecture + Bespoke SVG Diagram */}
      <Section
        id="solution-architecture"
        surface="dark-elevated"
        spacing="default"
        pattern="grid-radial"
        bordered="bottom"
        aria-labelledby="iot-architecture-heading"
        className="scroll-mt-20"
      >
        <SectionHeader
          eyebrow={content.architecture.eyebrow}
          title={content.architecture.title}
          description={content.architecture.description}
          inverted
          titleId="iot-architecture-heading"
          className="mb-10"
        />

        <IotArchitectureSvg variant={content.diagramVariant} />

        <ol className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {content.architecture.stages.map((stage, index) => (
            <li key={stage.layer} className="flex">
              <div className="flex w-full flex-col justify-between rounded-xl border border-surface-dark-border bg-surface-dark/85 p-5">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="dark-tech">{stage.layer}</Badge>
                    {index < content.architecture.stages.length - 1 ? (
                      <ArrowRight
                        aria-hidden="true"
                        className="hidden size-4 text-accent-cyan-bright xl:block"
                      />
                    ) : (
                      <Activity
                        aria-hidden="true"
                        className="size-4 text-accent-emerald-bright"
                      />
                    )}
                  </div>
                  <h3 className="font-heading text-base font-semibold text-surface-dark-foreground">
                    {stage.title}
                  </h3>
                  <p className="font-mono text-xs text-accent-cyan-bright">
                    {stage.elements}
                  </p>
                  <p className="text-xs leading-relaxed text-surface-dark-muted">
                    {stage.role}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-5 flex items-start gap-3 rounded-lg border border-accent-emerald-bright/35 bg-accent-emerald/12 px-5 py-4">
          <ShieldCheck
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-accent-emerald-bright"
          />
          <p className="text-xs leading-relaxed text-surface-dark-foreground">
            <strong className="font-semibold">
              OT / IT Security &amp; Fail-Safe Control Plane:{" "}
            </strong>
            {content.architecture.securityRail}
          </p>
        </div>

        <p className="mt-4 text-xs text-surface-dark-muted">
          {content.architecture.footnote}
        </p>
      </Section>

      {/* Supported Hardware & Software */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="iot-supported-heading"
      >
        <SectionHeader
          eyebrow={content.supportedStack.eyebrow}
          title={content.supportedStack.title}
          description={content.supportedStack.description}
          titleId="iot-supported-heading"
          className="mb-12"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {content.supportedStack.groups.map((group) => (
            <Panel key={group.category} variant="subtle" className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-heading-sm text-foreground">
                  {group.category}
                </h3>
                <p className="text-body-sm text-muted-foreground">
                  {group.role}
                </p>
              </div>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-foreground/90"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-3.5 shrink-0 text-accent-emerald"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          ))}
        </div>

        <Panel
          variant="default"
          className="mt-8 flex items-start gap-3 p-4 sm:px-5 sm:py-4"
        >
          <Info
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-brand"
          />
          <p className="text-xs leading-relaxed text-muted-foreground">
            <strong className="font-semibold text-foreground">
              Hardware &amp; Compatibility Scope:{" "}
            </strong>
            {content.supportedStack.accuracyNotice}
          </p>
        </Panel>
      </Section>

      {/* Use Cases */}
      <Section
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="iot-usecases-heading"
      >
        <SectionHeader
          eyebrow={content.useCases.eyebrow}
          title={content.useCases.title}
          description={content.useCases.description}
          titleId="iot-usecases-heading"
          className="mb-12"
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {content.useCases.items.map((useCase) => (
            <Card
              key={useCase.title}
              variant="interactive"
              className="flex flex-col justify-between"
            >
              <CardHeader className="space-y-3">
                <Badge variant="brand" className="w-fit">
                  {useCase.tag}
                </Badge>
                <CardTitle>{useCase.title}</CardTitle>
                <CardDescription>{useCase.summary}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2.5 border-t border-border/70 pt-4 text-xs">
                <p className="text-muted-foreground">
                  <strong className="font-semibold text-foreground">
                    Input Signal:{" "}
                  </strong>
                  {useCase.inputSignal}
                </p>
                <p className="text-muted-foreground">
                  <strong className="font-semibold text-accent-emerald">
                    Automated Output:{" "}
                  </strong>
                  {useCase.actionOutcome}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Industry Applications */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="iot-industries-heading"
      >
        <SectionHeader
          eyebrow={content.industryApplications.eyebrow}
          title={content.industryApplications.title}
          description={content.industryApplications.description}
          titleId="iot-industries-heading"
          action={
            <ActionLink href="/portfolio" withArrow>
              Explore reference portfolio
            </ActionLink>
          }
          className="mb-12"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.industryApplications.items.map((item) => (
            <Card key={item.title} variant="default">
              <CardHeader className="space-y-3">
                <Badge variant="tech" className="w-fit">
                  {item.sector}
                </Badge>
                <CardTitle className="text-base">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
                <p className="border-t border-border/70 pt-3 font-mono text-[11px] uppercase tracking-wider text-brand">
                  Focus: {item.focus}
                </p>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      {/* Implementation Process */}
      <Section
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="iot-process-heading"
      >
        <SectionHeader
          eyebrow={content.process.eyebrow}
          title={content.process.title}
          description={content.process.description}
          titleId="iot-process-heading"
          className="mb-12"
        />

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.process.steps.map((step) => (
            <li key={step.step} className="flex">
              <Card className="w-full">
                <CardHeader className="space-y-3">
                  <span className="inline-flex h-7 w-fit items-center rounded-sm bg-primary px-2.5 font-mono text-xs font-semibold text-primary-foreground">
                    Stage {step.step}
                  </span>
                  <CardTitle className="text-base">{step.title}</CardTitle>
                  <CardDescription>{step.detail}</CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      {/* FAQs */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="iot-faq-heading"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-4">
            <SectionHeader
              eyebrow={content.faqs.eyebrow}
              title={content.faqs.title}
              description={content.faqs.description}
              titleId="iot-faq-heading"
            />
            <div className="pt-2">
              <ActionLink href="/contact" withArrow>
                Discuss your sensors &amp; facility protocols
              </ActionLink>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion items={content.faqs.items} />
          </div>
        </div>
      </Section>

      {/* Related Services */}
      {relatedEntries.length > 0 ? (
        <Section
          surface="subtle"
          spacing="default"
          bordered="bottom"
          aria-labelledby="iot-related-heading"
        >
          <SectionHeader
            eyebrow={content.related.eyebrow}
            title={content.related.title}
            description={content.related.description}
            titleId="iot-related-heading"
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

      {/* Contact CTA */}
      <Section
        surface="dark"
        spacing="spacious"
        pattern="grid-radial"
        containerSize="narrow"
        aria-labelledby="iot-cta-heading"
      >
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <Badge variant="dark-tech">{content.cta.eyebrow}</Badge>
          <h2
            id="iot-cta-heading"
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
