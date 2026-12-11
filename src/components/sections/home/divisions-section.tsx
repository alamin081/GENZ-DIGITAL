import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  ActionLink,
  RevealOnScroll,
  Section,
} from "@/components/ui";
import { servicesConfig } from "@/config/services";
import { divisionVisualAssets } from "@/content/homepage";
import type { ServiceDefinition } from "@/types";
import { DivisionPremiumIcon } from "./division-premium-icon";

type CheckerboardCell =
  | { readonly kind: "text"; readonly service: ServiceDefinition }
  | { readonly kind: "photo"; readonly service: ServiceDefinition };

export function DivisionsSection() {
  // Exact 3x3 checkerboard (5 capability cards + 4 crisp photos = 9 cells)
  // Row 1: [Software] | [Photo: Software]    | [AI & Automation]
  // Row 2: [Photo: DC] | [IT Infra & DC]     | [Photo: Security]
  // Row 3: [Security]  | [Photo: IoT]        | [IoT & Automation]
  const [software, ai, infra, security, iot] = servicesConfig;
  const cells: CheckerboardCell[] = [
    ...(software ? [{ kind: "text" as const, service: software }] : []),
    ...(software ? [{ kind: "photo" as const, service: software }] : []),
    ...(ai ? [{ kind: "text" as const, service: ai }] : []),
    ...(infra ? [{ kind: "photo" as const, service: infra }] : []),
    ...(infra ? [{ kind: "text" as const, service: infra }] : []),
    ...(security ? [{ kind: "photo" as const, service: security }] : []),
    ...(security ? [{ kind: "text" as const, service: security }] : []),
    ...(iot ? [{ kind: "photo" as const, service: iot }] : []),
    ...(iot ? [{ kind: "text" as const, service: iot }] : []),
  ];

  return (
    <Section
      id="core-divisions"
      surface="canvas"
      spacing="default"
      aria-labelledby="core-divisions-heading"
      className="bg-[#F8F8FC]"
    >
      {/* Header Row: Left Larger Regular-Weight Title + Right Action Link */}
      <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2
          id="core-divisions-heading"
          className="text-section-display text-foreground"
        >
          Drive Growth with Our Core
          <br />
          <span className="text-brand">Capabilities</span>
        </h2>

        <ActionLink
          href="/services"
          variant="brand"
          withArrow
          size="lg"
          className="text-base font-normal hover:text-brand-deep sm:text-lg"
        >
          Explore all Services
        </ActionLink>
      </div>

      {/* Exact 3x3 Alternating Checkerboard Grid */}
      <div className="grid grid-cols-1 items-center gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-11">
        {cells.map((cell, index) => {
          const { service } = cell;

          if (cell.kind === "photo") {
            const visual = divisionVisualAssets[service.slug];
            return (
              <RevealOnScroll
                key={`photo-${service.slug}`}
                delayMs={(index % 3) * 60}
              >
                <Link
                  href={`/services/${service.slug}`}
                  aria-label={`Explore ${service.title}`}
                  className="hover-tilt group block overflow-hidden rounded-2xl border border-border bg-surface-subtle shadow-enterprise-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={visual.src}
                      alt={visual.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </Link>
              </RevealOnScroll>
            );
          }

          return (
            <RevealOnScroll
              key={`text-${service.slug}`}
              delayMs={(index % 3) * 60}
            >
              <Link
                href={`/services/${service.slug}`}
                className="hover-tilt group block rounded-xl py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <DivisionPremiumIcon
                  slug={service.slug}
                  className="size-12"
                />

                <h3 className="text-capability-title mt-5 text-foreground">
                  {service.title}
                </h3>

                <p className="text-capability-desc mt-5 w-full text-muted-foreground">
                  {service.summary}
                </p>

                <span className="mt-5 inline-flex items-center gap-1.5 text-base font-normal text-brand-deep">
                  <span>Explore capability</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-150 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </RevealOnScroll>
          );
        })}
      </div>
    </Section>
  );
}
