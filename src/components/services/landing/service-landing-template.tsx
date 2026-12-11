import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Info,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { FaqAccordion } from "@/components/sections/home/faq-accordion";
import { JsonLd } from "@/components/seo";
import {
  AiWorkflowSvg,
  SoftwareArchitectureSvg,
} from "@/components/services/diagrams";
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
import type { ServiceLandingPageContent } from "./types";

export interface ServiceLandingTemplateProps {
  readonly content: ServiceLandingPageContent;
}

export function ServiceLandingTemplate({
  content,
}: ServiceLandingTemplateProps) {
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

      {/* 1 & 2. Hero Section with Unique H1 */}
      <Section
        surface="dark"
        spacing="spacious"
        pattern="grid-radial"
        bordered="bottom"
        aria-labelledby="service-hero-heading"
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
              id="service-hero-heading"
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
                <Link href="#capabilities">Explore Capabilities</Link>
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
              <div className="space-y-1 border-t border-surface-dark-border px-5 py-4">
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
      </Section>

      {/* 4. Detailed Service Introduction */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="service-intro-heading"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-3 lg:col-span-5">
            <p className="text-eyebrow text-brand">
              {content.introduction.eyebrow}
            </p>
            <h2
              id="service-intro-heading"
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
          {content.introduction.pillars.map((pillar, index) => (
            <Panel key={pillar.title} variant="subtle" className="space-y-3">
              <span className="font-mono text-xs font-semibold text-brand">
                0{index + 1}
              </span>
              <h3 className="text-heading-sm text-foreground">
                {pillar.title}
              </h3>
              <p className="text-body-sm text-muted-foreground">
                {pillar.description}
              </p>
            </Panel>
          ))}
        </div>

        <div className="mt-12">
          {content.divisionSlug === "ai-intelligent-automation" ? (
            <AiWorkflowSvg />
          ) : (
            <SoftwareArchitectureSvg />
          )}
        </div>
      </Section>

      {/* 5. Business Problems Addressed */}
      <Section
        surface="dark"
        spacing="default"
        pattern="grid"
        bordered="bottom"
        aria-labelledby="service-problems-heading"
      >
        <SectionHeader
          eyebrow={content.problems.eyebrow}
          title={content.problems.title}
          description={content.problems.description}
          inverted
          titleId="service-problems-heading"
          className="mb-12"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {content.problems.items.map((item) => (
            <Card key={item.number} variant="dark">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent-cyan-bright">
                    <AlertTriangle className="size-3.5" aria-hidden="true" />
                    Challenge {item.number}
                  </span>
                </div>
                <CardTitle className="text-surface-dark-foreground">
                  {item.problem}
                </CardTitle>
                <Separator tone="dark" />
                <CardDescription className="text-surface-dark-muted">
                  <strong className="font-semibold text-accent-emerald-bright">
                    Engineering Resolution:{" "}
                  </strong>
                  {item.resolution}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      {/* 6. Our Development Capabilities */}
      <Section
        id="capabilities"
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="service-capabilities-heading"
        className="scroll-mt-20"
      >
        <SectionHeader
          eyebrow={content.capabilities.eyebrow}
          title={content.capabilities.title}
          description={content.capabilities.description}
          titleId="service-capabilities-heading"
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
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="tech" className="w-fit">
                    {cap.code}
                  </Badge>
                  {cap.maturityLabel ? (
                    <Badge
                      variant={
                        cap.maturityLabel.toLowerCase().includes("available")
                          ? "success"
                          : "info"
                      }
                    >
                      {cap.maturityLabel}
                    </Badge>
                  ) : null}
                </div>
                <CardTitle>{cap.title}</CardTitle>
                <CardDescription>{cap.description}</CardDescription>
              </CardHeader>
              <CardContent className="border-t border-border/70 pt-4">
                <ul className="space-y-2">
                  {cap.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-xs text-foreground/85"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 size-3.5 shrink-0 text-accent-emerald"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* 7. Approved Technology Stack */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="service-stack-heading"
      >
        <SectionHeader
          eyebrow={content.techStack.eyebrow}
          title={content.techStack.title}
          description={content.techStack.description}
          titleId="service-stack-heading"
          className="mb-12"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {content.techStack.groups.map((group) => (
            <Panel key={group.category} variant="subtle" className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-heading-sm text-foreground">
                  {group.category}
                </h3>
                <p className="text-body-sm text-muted-foreground">
                  {group.role}
                </p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.technologies.map((tech) => (
                  <li key={tech}>
                    <Badge
                      variant="outline"
                      className="px-2.5 py-1 font-mono text-xs"
                    >
                      {tech}
                    </Badge>
                  </li>
                ))}
              </ul>
            </Panel>
          ))}
        </div>
      </Section>

      {/* Optional Technology Architecture Illustration */}
      {content.architectureIllustration ? (
        <Section
          surface="dark-elevated"
          spacing="default"
          pattern="grid-radial"
          bordered="bottom"
          aria-labelledby="service-architecture-heading"
        >
          <SectionHeader
            eyebrow={content.architectureIllustration.eyebrow}
            title={content.architectureIllustration.title}
            description={content.architectureIllustration.description}
            inverted
            titleId="service-architecture-heading"
            className="mb-12"
          />

          <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {content.architectureIllustration.stages.map((stage, index) => (
              <li key={stage.step} className="flex">
                <div className="flex w-full flex-col justify-between rounded-xl border border-surface-dark-border bg-surface-dark/85 p-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="dark-tech">{stage.step}</Badge>
                      {index <
                      content.architectureIllustration!.stages.length - 1 ? (
                        <ArrowRight
                          aria-hidden="true"
                          className="hidden size-4 text-accent-cyan-bright xl:block"
                        />
                      ) : (
                        <Cpu
                          aria-hidden="true"
                          className="size-4 text-accent-emerald-bright"
                        />
                      )}
                    </div>
                    <h3 className="font-heading text-base font-semibold text-surface-dark-foreground">
                      {stage.title}
                    </h3>
                    <p className="font-mono text-xs text-accent-cyan-bright">
                      {stage.component}
                    </p>
                    <p className="text-xs leading-relaxed text-surface-dark-muted">
                      {stage.description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-6 text-xs text-surface-dark-muted">
            {content.architectureIllustration.footnote}
          </p>
        </Section>
      ) : null}

      {/* Optional Capability Clarity, Accuracy Limits & Privacy / Lawful-Use Governance */}
      {content.governance ? (
        <Section
          surface="canvas"
          spacing="default"
          bordered="bottom"
          aria-labelledby="service-governance-heading"
        >
          <SectionHeader
            eyebrow={content.governance.eyebrow}
            title={content.governance.title}
            description={content.governance.description}
            titleId="service-governance-heading"
            className="mb-10"
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <Panel variant="default" className="space-y-5">
              <div className="flex items-center gap-2.5">
                <ShieldCheck
                  aria-hidden="true"
                  className="size-5 text-accent-emerald"
                />
                <h3 className="text-heading-sm text-foreground">
                  {content.governance.capabilityClarity.heading}
                </h3>
              </div>

              <div className="space-y-3">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent-emerald">
                  Available Engineering Capabilities
                </p>
                <ul className="space-y-2">
                  {content.governance.capabilityClarity.availablePoints.map(
                    (point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm text-foreground/90"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="mt-0.5 size-4 shrink-0 text-accent-emerald"
                        />
                        <span>{point}</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>

              <Separator />

              <div className="space-y-3">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand">
                  Scoped Feasibility, Pilot &amp; Demonstration Capabilities
                </p>
                <ul className="space-y-2">
                  {content.governance.capabilityClarity.scopedOrDemoPoints.map(
                    (point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <Info
                          aria-hidden="true"
                          className="mt-0.5 size-4 shrink-0 text-brand"
                        />
                        <span>{point}</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </Panel>

            <div className="space-y-6">
              <Panel variant="subtle" className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <AlertTriangle
                    aria-hidden="true"
                    className="size-5 text-status-warning"
                  />
                  <h3 className="text-heading-sm text-foreground">
                    {content.governance.accuracyAndLimits.heading}
                  </h3>
                </div>
                <p className="text-body-sm text-muted-foreground">
                  {content.governance.accuracyAndLimits.body}
                </p>
              </Panel>

              {content.governance.privacyAndLawfulUse ? (
                <Panel variant="accent" className="space-y-4">
                  <div className="flex items-center gap-2.5">
                    <Scale
                      aria-hidden="true"
                      className="size-5 text-brand"
                    />
                    <h3 className="text-heading-sm text-foreground">
                      {content.governance.privacyAndLawfulUse.heading}
                    </h3>
                  </div>
                  <p className="text-body-sm text-muted-foreground">
                    {content.governance.privacyAndLawfulUse.intro}
                  </p>
                  <ul className="space-y-2">
                    {content.governance.privacyAndLawfulUse.principles.map(
                      (principle) => (
                        <li
                          key={principle}
                          className="flex items-start gap-2 text-xs leading-relaxed text-foreground/90"
                        >
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 size-3.5 shrink-0 text-brand"
                          />
                          <span>{principle}</span>
                        </li>
                      ),
                    )}
                  </ul>
                </Panel>
              ) : null}
            </div>
          </div>
        </Section>
      ) : null}

      {/* 8. Development Process */}
      <Section
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="service-process-heading"
      >
        <SectionHeader
          eyebrow={content.process.eyebrow}
          title={content.process.title}
          description={content.process.description}
          titleId="service-process-heading"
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

      {/* 9. Industries & Use Cases */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="service-use-cases-heading"
      >
        <SectionHeader
          eyebrow={content.industries.eyebrow}
          title={content.industries.title}
          description={content.industries.description}
          titleId="service-use-cases-heading"
          action={
            <ActionLink href="/industries" withArrow>
              Explore all industries
            </ActionLink>
          }
          className="mb-12"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.industries.useCases.map((item) => (
            <Card key={item.industry} variant="interactive">
              <CardHeader className="space-y-3">
                <Badge variant="brand" className="w-fit">
                  {item.industry}
                </Badge>
                <CardDescription className="text-sm text-foreground">
                  {item.scenario}
                </CardDescription>
                <p className="border-t border-border/70 pt-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Focus: {item.outcomeFocus}
                </p>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      {/* 10. Project Showcase (Clearly Labeled Demonstrations) */}
      <Section
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="service-showcase-heading"
      >
        <SectionHeader
          eyebrow={content.showcase.eyebrow}
          title={content.showcase.title}
          description={content.showcase.description}
          titleId="service-showcase-heading"
          action={
            <ActionLink href="/portfolio" withArrow>
              View portfolio overview
            </ActionLink>
          }
          className="mb-8"
        />

        <Panel
          variant="default"
          className="mb-10 flex items-start gap-3 p-4 sm:px-5 sm:py-4"
        >
          <Info
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-brand"
          />
          <p className="text-xs leading-relaxed text-muted-foreground">
            <strong className="font-semibold text-foreground">
              Demonstration Notice:
            </strong>{" "}
            {content.showcase.notice}
          </p>
        </Panel>

        <div className="grid gap-6 lg:grid-cols-3">
          {content.showcase.items.map((item) => (
            <Card
              key={item.title}
              variant="interactive"
              className="flex flex-col justify-between"
            >
              <div>
                <CardHeader className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="warning">Sample Demonstration</Badge>
                    <Badge variant="tech">{item.domain}</Badge>
                  </div>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.summary}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2 border-t border-border/80 pt-4">
                    {item.keyComponents.map((comp) => (
                      <li
                        key={comp}
                        className="flex items-start gap-2 text-xs text-foreground/85"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="mt-0.5 size-3.5 shrink-0 text-accent-emerald"
                        />
                        <span>{comp}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* 11. FAQs */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="service-faq-heading"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-4">
            <SectionHeader
              eyebrow={content.faqs.eyebrow}
              title={content.faqs.title}
              description={content.faqs.description}
              titleId="service-faq-heading"
            />
            <div className="pt-2">
              <ActionLink href="/contact" withArrow>
                Ask our engineering team
              </ActionLink>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion items={content.faqs.items} />
          </div>
        </div>
      </Section>

      {/* 12. Related Services */}
      {relatedEntries.length > 0 ? (
        <Section
          surface="subtle"
          spacing="default"
          bordered="bottom"
          aria-labelledby="service-related-heading"
        >
          <SectionHeader
            eyebrow={content.related.eyebrow}
            title={content.related.title}
            description={content.related.description}
            titleId="service-related-heading"
            action={
              <ActionLink href="/services" withArrow>
                View all 32 services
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

      {/* 13. Consultation CTA */}
      <Section
        surface="dark"
        spacing="spacious"
        pattern="grid-radial"
        containerSize="narrow"
        aria-labelledby="service-cta-heading"
      >
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <Badge variant="dark-tech">{content.cta.eyebrow}</Badge>
          <h2
            id="service-cta-heading"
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
