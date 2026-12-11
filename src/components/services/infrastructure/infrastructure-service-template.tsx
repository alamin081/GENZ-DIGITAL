import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Info,
  Network,
  Server,
  ShieldCheck,
} from "lucide-react";
import { FaqAccordion } from "@/components/sections/home/faq-accordion";
import { JsonLd } from "@/components/seo";
import { NetworkDatacenterSvg } from "@/components/services/diagrams";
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
import type { InfrastructurePageContent } from "./types";

export interface InfrastructureServiceTemplateProps {
  readonly content: InfrastructurePageContent;
}

export function InfrastructureServiceTemplate({
  content,
}: InfrastructureServiceTemplateProps) {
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

      {/* 1 & 2. Unique SEO H1 & Professional Infrastructure Hero */}
      <Section
        surface="dark"
        spacing="spacious"
        pattern="grid-radial"
        bordered="bottom"
        aria-labelledby="infra-hero-heading"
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
              id="infra-hero-heading"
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
                <Link href="#technical-capabilities">
                  Explore Capabilities
                </Link>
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
                <Server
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

      {/* 3. Service Introduction */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="infra-intro-heading"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-3 lg:col-span-5">
            <p className="text-eyebrow text-brand">
              {content.introduction.eyebrow}
            </p>
            <h2
              id="infra-intro-heading"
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

        <div className="mt-12">
          <NetworkDatacenterSvg
            variant={
              content.divisionSlug === "data-center-infrastructure"
                ? "datacenter"
                : "network"
            }
          />
        </div>
      </Section>

      {/* 4. Infrastructure Components */}
      <Section
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="infra-components-heading"
      >
        <SectionHeader
          eyebrow={content.components.eyebrow}
          title={content.components.title}
          description={content.components.description}
          titleId="infra-components-heading"
          className="mb-12"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {content.components.items.map((comp) => (
            <Card
              key={comp.code}
              variant="default"
              className="flex flex-col justify-between"
            >
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="tech">{comp.code}</Badge>
                  <Badge variant="outline">{comp.layer}</Badge>
                </div>
                <CardTitle className="text-base">{comp.name}</CardTitle>
                <CardDescription>{comp.description}</CardDescription>
              </CardHeader>
              <CardContent className="border-t border-border/70 pt-4">
                <ul className="space-y-1.5">
                  {comp.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-start gap-2 font-mono text-[11px] text-foreground/85"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 size-3.5 shrink-0 text-accent-emerald"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* 5. Technical Capabilities */}
      <Section
        id="technical-capabilities"
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="infra-capabilities-heading"
        className="scroll-mt-20"
      >
        <SectionHeader
          eyebrow={content.capabilities.eyebrow}
          title={content.capabilities.title}
          description={content.capabilities.description}
          titleId="infra-capabilities-heading"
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

      {/* Infrastructure Architecture & Network Diagram Illustration */}
      <Section
        surface="dark-elevated"
        spacing="default"
        pattern="grid-radial"
        bordered="bottom"
        aria-labelledby="infra-topology-heading"
      >
        <SectionHeader
          eyebrow={content.topologyDiagram.eyebrow}
          title={content.topologyDiagram.title}
          description={content.topologyDiagram.description}
          inverted
          titleId="infra-topology-heading"
          className="mb-12"
        />

        <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {content.topologyDiagram.nodes.map((node, index) => (
            <li key={node.tier} className="flex">
              <div className="flex w-full flex-col justify-between rounded-xl border border-surface-dark-border bg-surface-dark/85 p-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="dark-tech">{node.tier}</Badge>
                    {index < content.topologyDiagram.nodes.length - 1 ? (
                      <ArrowRight
                        aria-hidden="true"
                        className="hidden size-4 text-accent-cyan-bright xl:block"
                      />
                    ) : (
                      <Network
                        aria-hidden="true"
                        className="size-4 text-accent-emerald-bright"
                      />
                    )}
                  </div>
                  <h3 className="font-heading text-base font-semibold text-surface-dark-foreground">
                    {node.title}
                  </h3>
                  <p className="font-mono text-xs text-accent-cyan-bright">
                    {node.elements}
                  </p>
                  <p className="text-xs leading-relaxed text-surface-dark-muted">
                    {node.role}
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
              Security &amp; Telemetry Plane:{" "}
            </strong>
            {content.topologyDiagram.securityRail}
          </p>
        </div>

        <p className="mt-4 text-xs text-surface-dark-muted">
          {content.topologyDiagram.footnote}
        </p>
      </Section>

      {/* 6. Implementation Methodology */}
      <Section
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="infra-methodology-heading"
      >
        <SectionHeader
          eyebrow={content.methodology.eyebrow}
          title={content.methodology.title}
          description={content.methodology.description}
          titleId="infra-methodology-heading"
          className="mb-12"
        />

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.methodology.steps.map((step) => (
            <li key={step.step} className="flex">
              <Card className="w-full">
                <CardHeader className="space-y-3">
                  <span className="inline-flex h-7 w-fit items-center rounded-sm bg-primary px-2.5 font-mono text-xs font-semibold text-primary-foreground">
                    Phase {step.step}
                  </span>
                  <CardTitle className="text-base">{step.title}</CardTitle>
                  <CardDescription>{step.detail}</CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      {/* 7. Business Applications */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="infra-applications-heading"
      >
        <SectionHeader
          eyebrow={content.businessApplications.eyebrow}
          title={content.businessApplications.title}
          description={content.businessApplications.description}
          titleId="infra-applications-heading"
          action={
            <ActionLink href="/industries" withArrow>
              Explore industries served
            </ActionLink>
          }
          className="mb-12"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.businessApplications.items.map((item) => (
            <Card key={item.title} variant="interactive">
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

      {/* 8. Security & Reliability Considerations */}
      <Section
        surface="dark"
        spacing="default"
        pattern="grid"
        bordered="bottom"
        aria-labelledby="infra-security-heading"
      >
        <SectionHeader
          eyebrow={content.securityAndReliability.eyebrow}
          title={content.securityAndReliability.title}
          description={content.securityAndReliability.description}
          inverted
          titleId="infra-security-heading"
          className="mb-10"
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {content.securityAndReliability.items.map((item) => (
            <Card key={item.title} variant="dark">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    variant={
                      item.category === "Security"
                        ? "dark-tech"
                        : item.category === "Reliability"
                          ? "success"
                          : "dark"
                    }
                  >
                    {item.category}
                  </Badge>
                  <Activity
                    aria-hidden="true"
                    className="size-4 text-accent-cyan-bright"
                  />
                </div>
                <CardTitle className="text-base text-surface-dark-foreground">
                  {item.title}
                </CardTitle>
                <CardDescription className="text-surface-dark-muted">
                  {item.detail}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-lg border border-surface-dark-border bg-surface-dark-elevated/80 px-5 py-4">
          <Info
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-accent-cyan-bright"
          />
          <p className="text-xs leading-relaxed text-surface-dark-muted">
            <strong className="font-semibold text-surface-dark-foreground">
              Engineering Transparency:{" "}
            </strong>
            {content.securityAndReliability.disclaimer}
          </p>
        </div>
      </Section>

      {/* 9. FAQs */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="infra-faq-heading"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-4">
            <SectionHeader
              eyebrow={content.faqs.eyebrow}
              title={content.faqs.title}
              description={content.faqs.description}
              titleId="infra-faq-heading"
            />
            <div className="pt-2">
              <ActionLink href="/contact" withArrow>
                Consult with our infrastructure engineers
              </ActionLink>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion items={content.faqs.items} />
          </div>
        </div>
      </Section>

      {/* 10. Related Services */}
      {relatedEntries.length > 0 ? (
        <Section
          surface="subtle"
          spacing="default"
          bordered="bottom"
          aria-labelledby="infra-related-heading"
        >
          <SectionHeader
            eyebrow={content.related.eyebrow}
            title={content.related.title}
            description={content.related.description}
            titleId="infra-related-heading"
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

      {/* 11. Contact CTA */}
      <Section
        surface="dark"
        spacing="spacious"
        pattern="grid-radial"
        containerSize="narrow"
        aria-labelledby="infra-cta-heading"
      >
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <Badge variant="dark-tech">{content.cta.eyebrow}</Badge>
          <h2
            id="infra-cta-heading"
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
