import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ActionLink, Section } from "@/components/ui";
import { servicesConfig } from "@/config/services";
import { divisionVisualAssets } from "@/content/homepage";
import type { ServiceDefinition } from "@/types";
import { DivisionPremiumIcon } from "./division-premium-icon";

type CheckerboardCell =
  | { readonly kind: "text"; readonly service: ServiceDefinition }
  | { readonly kind: "photo"; readonly service: ServiceDefinition };

export function DivisionsSection() {
  // Balanced 3x4 alternating checkerboard (6 official capability cards + 6 crisp photos = 12 cells)
  // Row 1: [Software]     | [Photo: Software] | [AI & Automation]
  // Row 2: [Photo: Net]   | [IT Infra & Net]  | [Photo: AI]
  // Row 3: [Data Center]  | [Photo: DC]       | [Physical Security]
  // Row 4: [Photo: Sec]   | [IoT & Smart]     | [Photo: IoT]
  const [software, ai, networking, datacenter, security, iot] = servicesConfig;
  const cells: CheckerboardCell[] = [
    ...(software ? [{ kind: "text" as const, service: software }] : []),
    ...(software ? [{ kind: "photo" as const, service: software }] : []),
    ...(ai ? [{ kind: "text" as const, service: ai }] : []),
    ...(networking ? [{ kind: "photo" as const, service: networking }] : []),
    ...(networking ? [{ kind: "text" as const, service: networking }] : []),
    ...(ai ? [{ kind: "photo" as const, service: ai }] : []),
    ...(datacenter ? [{ kind: "text" as const, service: datacenter }] : []),
    ...(datacenter ? [{ kind: "photo" as const, service: datacenter }] : []),
    ...(security ? [{ kind: "text" as const, service: security }] : []),
    ...(security ? [{ kind: "photo" as const, service: security }] : []),
    ...(iot ? [{ kind: "text" as const, service: iot }] : []),
    ...(iot ? [{ kind: "photo" as const, service: iot }] : []),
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
      <div
        data-gsap="section-heading"
        className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
      >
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
      <div
        data-gsap="division-grid"
        className="grid grid-cols-1 items-center gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-11"
      >
        {cells.map((cell) => {
          const { service } = cell;

          if (cell.kind === "photo") {
            const visual = divisionVisualAssets[service.slug];
            return (
              <div
                key={`photo-${service.slug}`}
                data-gsap="division-photo-card"
              >
                <Link
                  href={`/services/${service.slug}`}
                  aria-label={`Explore ${service.title}`}
                  className="capability-photo-card hover-tilt group block overflow-hidden border border-border bg-surface-subtle shadow-enterprise-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="capability-photo-media">
                    <Image
                      src={visual.src}
                      alt={visual.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      data-gsap="division-photo"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </Link>
              </div>
            );
          }

          return (
            <div key={`text-${service.slug}`} data-gsap="division-text-card">
              <Link
                href={`/services/${service.slug}`}
                className="hover-tilt group block rounded-xl py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <DivisionPremiumIcon slug={service.slug} className="size-12" />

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
            </div>
          );
        })}
      </div>
    </Section>
  );
}
