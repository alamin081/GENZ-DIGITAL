import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo";
import { ServiceCard, ServicesCtaSection } from "@/components/services";
import {
  Badge,
  Button,
  Section,
  SectionHeader,
  ServiceIcon,
} from "@/components/ui";
import { getAllServiceSlugs } from "@/config/services";
import { getDivisionCatalogBySlug } from "@/content/services";
import { createPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildServiceSchema,
} from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams(): Array<{ slug: string }> {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const division = getDivisionCatalogBySlug(slug);

  if (!division) {
    return createPageMetadata({
      title: "Service Division Not Found",
      description: "The requested service division could not be found.",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: division.title,
    description: division.overview,
    path: `/services/${division.slug}`,
    keywords: division.keywords,
  });
}

export default async function ServiceDivisionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const division = getDivisionCatalogBySlug(slug);

  if (!division) {
    notFound();
  }

  const structuredData = [
    buildServiceSchema(division),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: division.title, path: `/services/${division.slug}` },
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
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-7">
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
                <li
                  aria-current="page"
                  className="font-medium text-surface-dark-foreground"
                >
                  {division.title}
                </li>
              </ol>
            </nav>

            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="dark-tech">
                Division {division.divisionNumber}
              </Badge>
              <Badge variant="dark">{division.category}</Badge>
            </div>

            <div className="flex items-center gap-3.5">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg border border-surface-dark-border bg-surface-dark-elevated text-accent-cyan-bright">
                <ServiceIcon name={division.icon} className="size-6" />
              </span>
              <h1 className="text-display-xl text-surface-dark-foreground">
                {division.title}
              </h1>
            </div>

            <p className="text-body-lg max-w-2xl text-surface-dark-muted">
              {division.overview}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild variant="brand" size="lg">
                <Link href="/contact">
                  Get a Free Consultation
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline-dark" size="lg">
                <Link href="/services">All Service Divisions</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-surface-dark-border bg-surface-dark-elevated shadow-enterprise-lg">
              <div className="relative aspect-video w-full">
                <Image
                  src={division.visual.src}
                  alt={division.visual.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section surface="canvas" spacing="default" bordered="bottom">
        <SectionHeader
          eyebrow={`Division ${division.divisionNumber} Capabilities`}
          title={`${division.title} Services`}
          description={`Explore all ${division.services.length} specialized services delivered under our ${division.title} division.`}
          className="mb-12"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {division.services.map((service) => (
            <ServiceCard
              key={service.slug}
              service={service}
              divisionIcon={division.icon}
              showDeliverables
            />
          ))}
        </div>
      </Section>

      <ServicesCtaSection />
    </>
  );
}
