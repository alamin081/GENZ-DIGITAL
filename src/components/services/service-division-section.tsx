import Image from "next/image";
import {
  ActionLink,
  Badge,
  Section,
  ServiceIcon,
} from "@/components/ui";
import type { ServiceDivisionCatalog } from "@/types";
import { ServiceCard } from "./service-card";

export interface ServiceDivisionSectionProps {
  readonly division: ServiceDivisionCatalog;
  readonly surface: "canvas" | "subtle";
}

export function ServiceDivisionSection({
  division,
  surface,
}: ServiceDivisionSectionProps) {
  const headingId = `${division.slug}-heading`;

  return (
    <Section
      id={division.slug}
      surface={surface}
      spacing="default"
      bordered="bottom"
      aria-labelledby={headingId}
      className="scroll-mt-20"
    >
      {/* Division Overview Header */}
      <div className="mb-10 grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="brand">Division {division.divisionNumber}</Badge>
            <Badge variant="tech">{division.category}</Badge>
            <Badge variant="outline">
              {division.services.length} Specialized Services
            </Badge>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-brand shadow-enterprise-xs">
              <ServiceIcon name={division.icon} className="size-5" />
            </span>
            <h2 id={headingId} className="text-heading-lg text-foreground">
              {division.title}
            </h2>
          </div>

          <p className="text-body-lg max-w-2xl text-muted-foreground">
            {division.overview}
          </p>

          <div className="pt-1">
            <ActionLink href={`/services/${division.slug}`} withArrow>
              Explore {division.title} Division Overview
            </ActionLink>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-border bg-surface-dark shadow-enterprise-md">
            <div className="relative aspect-video w-full overflow-hidden">
              <Image
                src={division.visual.src}
                alt={division.visual.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/55 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Individual Service Cards Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {division.services.map((service) => (
          <ServiceCard
            key={service.slug}
            service={service}
            divisionIcon={division.icon}
          />
        ))}
      </div>
    </Section>
  );
}
