import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Info,
  Layers,
  ShieldAlert,
} from "lucide-react";
import { JsonLd } from "@/components/seo";
import { ServiceCard } from "@/components/services/service-card";
import {
  ActionLink,
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Panel,
  Section,
  SectionHeader,
} from "@/components/ui";
import { siteConfig } from "@/config/site";
import { getIndividualService } from "@/content/services";
import { buildBreadcrumbSchema } from "@/lib/structured-data";
import { getAbsoluteUrl } from "@/lib/utils";
import type { PortfolioProject } from "@/types";
import { ProjectCard } from "./project-card";

export interface ProjectDetailTemplateProps {
  readonly project: PortfolioProject;
  readonly siblingProjects: readonly PortfolioProject[];
}

export function ProjectDetailTemplate({
  project,
  siblingProjects,
}: ProjectDetailTemplateProps) {
  const connectedServices = project.relatedServices
    .map((ref) => getIndividualService(ref.divisionSlug, ref.serviceSlug))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const structuredData = [
    {
      "@context": "https://schema.org" as const,
      "@type": "CreativeWork",
      name: project.isDemonstration
        ? `${project.title} (Demonstration Project)`
        : project.title,
      description: project.seo.description,
      url: getAbsoluteUrl(project.canonicalPath),
      genre: project.categoryLabel,
      keywords: project.technologyTags.join(", "),
      image: getAbsoluteUrl(project.thumbnail.src),
      creator: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      about: {
        "@type": "Thing",
        name: project.clientSector,
      },
    },
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Portfolio", path: "/portfolio" },
      { name: project.title, path: project.canonicalPath },
    ]),
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* 1. Project Hero */}
      <Section
        surface="dark"
        pattern="grid-radial"
        spacing="default"
        bordered="bottom"
        aria-labelledby="project-hero-heading"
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
            href="/portfolio"
            className="transition-enterprise hover:text-surface-dark-foreground"
          >
            Portfolio
          </Link>
          <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
          <span className="text-surface-dark-foreground" aria-current="page">
            {project.categoryLabel}
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <Badge variant={project.isDemonstration ? "warning" : "success"}>
                {project.demonstrationLabel}
              </Badge>
              <Badge variant="dark-tech">{project.categoryLabel}</Badge>
            </div>

            <h1
              id="project-hero-heading"
              className="text-balance text-3xl font-semibold tracking-tight text-surface-dark-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]"
            >
              {project.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-surface-dark-muted sm:text-lg">
              {project.summary}
            </p>

            <dl className="mt-8 grid gap-4 border-y border-surface-dark-border/80 py-5 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-surface-dark-muted">
                  Project Status
                </dt>
                <dd className="mt-1 text-sm font-medium text-surface-dark-foreground">
                  {project.isDemonstration
                    ? "Reference Demonstration"
                    : "Live Production Deployment"}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-surface-dark-muted">
                  Scenario Context
                </dt>
                <dd className="mt-1 text-sm font-medium text-surface-dark-foreground">
                  {project.clientSector}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-surface-dark-muted">
                  Primary Domain
                </dt>
                <dd className="mt-1 text-sm font-medium text-accent-cyan-bright">
                  {project.categoryLabel}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.liveUrl ? (
                <Button asChild size="lg" variant="brand">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit Live Website
                    <ExternalLink aria-hidden="true" />
                  </a>
                </Button>
              ) : null}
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
                <Link href="/portfolio">
                  <ArrowLeft aria-hidden="true" />
                  All Portfolio Projects
                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-lg border border-surface-dark-border bg-surface-dark-elevated shadow-enterprise-lg">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={project.thumbnail.src}
                  alt={project.thumbnail.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/70 via-transparent to-transparent"
                />
              </div>
              <figcaption className="border-t border-surface-dark-border px-5 py-4 text-xs leading-relaxed text-surface-dark-muted">
                {project.thumbnail.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </Section>

      {/* 2. Demonstration Transparency Notice + Overview & Objectives */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="project-objectives-heading"
      >
        {project.isDemonstration ? (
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
                Demonstration Architecture Notice:
              </strong>{" "}
              {project.representativeEnvironment}. This entry is a clearly
              labeled demonstration project illustrating GENZ DIGITAL&apos;s
              engineering methodology and approved technology capabilities. It
              does not represent a named client contract or fabricated
              performance metrics.
            </p>
          </Panel>
        ) : null}

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Overview + Technology Tags */}
          <div className="space-y-8 lg:col-span-6">
            <div className="space-y-3">
              <p className="eyebrow-label">Architecture Overview</p>
              <h2
                id="project-objectives-heading"
                className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                Operational Context &amp; Technical Scope
              </h2>
              <div className="space-y-4 pt-1">
                {project.overview.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <Panel variant="default" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-heading-sm text-foreground">
                  Technology Stack &amp; Standards
                </h3>
                <Badge variant="tech">Approved Capabilities</Badge>
              </div>
              <ul
                aria-label="Project technology tags"
                className="flex flex-wrap gap-2"
              >
                {project.technologyTags.map((tag) => (
                  <li key={tag}>
                    <Badge
                      variant="tech"
                      className="px-2.5 py-1 text-foreground"
                    >
                      {tag}
                    </Badge>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>

          {/* Project Objectives */}
          <div className="lg:col-span-6">
            <Panel variant="subtle" className="space-y-5">
              <div className="space-y-1.5">
                <p className="eyebrow-label">Project Objectives</p>
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  Core Engineering Goals Addressed
                </h3>
              </div>

              <ol className="space-y-3.5">
                {project.objectives.map((objective, idx) => (
                  <li
                    key={objective}
                    className="flex items-start gap-3 rounded-md border border-border/80 bg-card p-4"
                  >
                    <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-sm bg-brand-tint font-mono text-xs font-semibold text-brand">
                      0{idx + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-foreground/90">
                      {objective}
                    </span>
                  </li>
                ))}
              </ol>
            </Panel>
          </div>
        </div>
      </Section>

      {/* 3. Solution Architecture Description */}
      <Section
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="project-solution-heading"
      >
        <SectionHeader
          eyebrow="Solution Description"
          title={project.solutionDescription.headline}
          titleId="project-solution-heading"
          className="mb-8"
        />

        <div className="mb-10 max-w-4xl space-y-4">
          {project.solutionDescription.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-base leading-relaxed text-muted-foreground"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {project.solutionDescription.architectureLayers.map((layer) => (
            <Card key={layer.layer} variant="default" className="h-full">
              <CardHeader className="space-y-3">
                <div className="flex items-center gap-2">
                  <Layers
                    aria-hidden="true"
                    className="size-4 text-brand"
                  />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand">
                    {layer.layer}
                  </span>
                </div>
                <CardTitle>{layer.title}</CardTitle>
                <CardDescription>{layer.detail}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* Deliverables + Responsible Deployment Considerations */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Panel variant="default" className="space-y-4">
            <h3 className="text-heading-sm text-foreground">
              Reference Engineering Deliverables
            </h3>
            <ul className="space-y-2.5">
              {project.keyDeliverables.map((item) => (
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

          <Panel variant="default" className="space-y-4">
            <div className="flex items-center gap-2">
              <ShieldAlert
                aria-hidden="true"
                className="size-4 text-brand"
              />
              <h3 className="text-heading-sm text-foreground">
                Scope &amp; Deployment Considerations
              </h3>
            </div>
            <ul className="space-y-2.5">
              {project.deploymentConsiderations.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-2.5 text-sm text-muted-foreground"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-brand"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </Section>

      {/* 4. Related GENZ DIGITAL Services */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="project-related-services-heading"
      >
        <SectionHeader
          eyebrow="Related Services"
          title="GENZ DIGITAL Engineering Services Connected to This Architecture"
          description="Explore the specialized service practices behind the components shown in this demonstration."
          titleId="project-related-services-heading"
          action={
            <ActionLink href="/services" withArrow>
              Explore all services
            </ActionLink>
          }
          className="mb-12"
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

      {/* 5. More Demonstration Architectures */}
      {siblingProjects.length > 0 ? (
        <Section
          surface="subtle"
          spacing="default"
          bordered="bottom"
          aria-labelledby="project-more-demos-heading"
        >
          <SectionHeader
            eyebrow="Continue Exploring"
            title="More Reference Architecture Demonstrations"
            titleId="project-more-demos-heading"
            action={
              <ActionLink href="/portfolio" withArrow>
                View full portfolio
              </ActionLink>
            }
            className="mb-10"
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {siblingProjects.map((sibling) => (
              <ProjectCard key={sibling.slug} project={sibling} />
            ))}
          </div>
        </Section>
      ) : null}

      {/* 6. Consultation CTA */}
      <Section
        surface="dark"
        pattern="grid-radial"
        spacing="default"
        aria-labelledby="project-cta-heading"
      >
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex justify-center">
            <Badge variant="dark-tech">Architecture Consultation</Badge>
          </div>
          <h2
            id="project-cta-heading"
            className="text-balance text-2xl font-semibold tracking-tight text-surface-dark-foreground sm:text-3xl lg:text-4xl"
          >
            Planning a {project.categoryLabel} Initiative for Your Organization?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-surface-dark-muted sm:text-lg">
            Let&apos;s tailor a practical, vendor-neutral blueprint around your
            exact facility conditions, workflows, and security requirements.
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
              <Link href="/portfolio">Browse All 11 Demonstrations</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
