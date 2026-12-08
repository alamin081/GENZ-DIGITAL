import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo";
import { ServiceCard, ServicesCtaSection } from "@/components/services";
import {
  Badge,
  Button,
  Panel,
  Section,
  SectionHeader,
  ServiceIcon,
} from "@/components/ui";
import { siteConfig } from "@/config/site";
import {
  getAllIndividualServices,
  getIndividualService,
} from "@/content/services";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/structured-data";
import { getAbsoluteUrl } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams(): Array<{
  slug: string;
  service: string;
}> {
  return getAllIndividualServices()
    .filter((item) => !item.hasDedicatedPage)
    .map((item) => ({
      slug: item.divisionSlug,
      service: item.slug,
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; service: string }>;
}): Promise<Metadata> {
  const { slug, service: serviceSlug } = await params;
  const entry = getIndividualService(slug, serviceSlug);

  if (!entry) {
    return createPageMetadata({
      title: "Service Not Found",
      description: "The requested service page could not be found.",
      path: `/services/${slug}/${serviceSlug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: `${entry.service.title} — ${entry.division.title}`,
    description: entry.service.shortSummary,
    path: entry.service.href,
    keywords: [...entry.service.keywords, ...entry.division.keywords],
  });
}

export default async function IndividualServicePage({
  params,
}: {
  params: Promise<{ slug: string; service: string }>;
}) {
  const { slug, service: serviceSlug } = await params;
  const entry = getIndividualService(slug, serviceSlug);

  if (!entry) {
    notFound();
  }

  const { division, service } = entry;
  const relatedServices = division.services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  const structuredData = [
    {
      "@context": "https://schema.org" as const,
      "@type": "Service",
      name: service.title,
      description: service.shortSummary,
      serviceType: division.title,
      url: getAbsoluteUrl(service.href),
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
      { name: division.title, path: `/services/${division.slug}` },
      { name: service.title, path: service.href },
    ]),
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      <Section
        surface="dark"
        spacing="spacious"
        pattern="grid-radial"
        bordered="bottom"
      >
        <div className="max-w-3xl space-y-6">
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
                  href={`/services/${division.slug}`}
                  className="transition-enterprise hover:text-surface-dark-foreground"
                >
                  {division.title}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" />
              </li>
              <li
                aria-current="page"
                className="font-medium text-surface-dark-foreground"
              >
                {service.title}
              </li>
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="dark-tech">
              Division {division.divisionNumber} &bull; {division.title}
            </Badge>
            <Badge variant="dark">{service.focusTag}</Badge>
          </div>

          <h1 className="text-display-xl text-surface-dark-foreground">
            {service.title}
          </h1>

          <p className="text-body-lg text-surface-dark-muted">
            {service.shortSummary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button asChild variant="brand" size="lg">
              <Link href="/contact">
                Get a Free Consultation
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline-dark" size="lg">
              <Link href={`/services/${division.slug}`}>
                <ArrowLeft aria-hidden="true" />
                Back to {division.title}
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      <Section surface="canvas" spacing="default" bordered="bottom">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-eyebrow text-brand">Core Scope &amp; Deliverables</p>
            <h2 className="text-heading-md text-foreground">
              Engineering Focus for {service.title}
            </h2>
            <p className="text-body-md text-muted-foreground">
              Delivered by GENZ DIGITAL&apos;s {division.title} division with
              clean architecture, security-first implementation, and complete
              technical documentation.
            </p>

            <ul className="space-y-3 pt-2">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-lg border border-border bg-surface-subtle/60 p-4 text-sm text-foreground"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-accent-emerald"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <Panel variant="subtle" className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-brand-tint text-brand">
                  <ServiceIcon name={division.icon} className="size-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Parent Division
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    {division.title}
                  </p>
                </div>
              </div>
              <p className="text-body-sm text-muted-foreground">
                {division.overview}
              </p>
              <Button asChild variant="outline" size="sm" className="w-full">
                <Link href="/contact">
                  Request Technical Scoping
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </Panel>
          </div>
        </div>
      </Section>

      {relatedServices.length > 0 ? (
        <Section surface="subtle" spacing="default" bordered="bottom">
          <SectionHeader
            eyebrow="Related Capabilities"
            title={`More in ${division.title}`}
            className="mb-10"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((related) => (
              <ServiceCard
                key={related.slug}
                service={related}
                divisionIcon={division.icon}
              />
            ))}
          </div>
        </Section>
      ) : null}

      <ServicesCtaSection />
    </>
  );
}
