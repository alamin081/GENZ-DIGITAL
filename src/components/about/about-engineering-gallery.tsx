import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Camera } from "lucide-react";
import { Badge, Section, SectionHeader, ServiceIcon } from "@/components/ui";
import {
  companyPhotographyContent,
  type EngineeringEnvironmentItem,
} from "@/content/company-photography";

const ACCENT_STYLES = {
  brand: {
    iconText: "text-brand-cobalt",
    dot: "bg-brand",
    glow: "from-brand/20 via-brand/5 to-transparent",
  },
  cyan: {
    iconText: "text-accent-cyan-bright",
    dot: "bg-accent-cyan-bright",
    glow: "from-accent-cyan-bright/20 via-accent-cyan-bright/5 to-transparent",
  },
  emerald: {
    iconText: "text-accent-emerald-bright",
    dot: "bg-accent-emerald-bright",
    glow: "from-accent-emerald-bright/20 via-accent-emerald-bright/5 to-transparent",
  },
} as const;

function EngineeringGalleryCard({
  item,
}: {
  readonly item: EngineeringEnvironmentItem;
}) {
  const accent = ACCENT_STYLES[item.accent];

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-surface-dark-border/90 bg-surface-dark-elevated/90 shadow-enterprise-md transition-enterprise hover:border-accent-cyan-bright/45">
      {/* Explicit 16:9 Gallery Visual Frame — Zero CLS */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-surface-dark-border/80 bg-surface-dark">
        {item.photo ? (
          <>
            <Image
              src={item.photo.src}
              alt={item.photo.alt}
              fill
              quality={82}
              sizes="(max-width: 768px) 94vw, (max-width: 1024px) 48vw, 32vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/75 via-surface-dark/15 to-transparent"
            />
            <div className="absolute top-3 left-3">
              <Badge variant="dark-tech" className="text-[10px]">
                {item.code}
              </Badge>
            </div>
          </>
        ) : (
          <div className="bg-grid-dark relative flex h-full w-full flex-col justify-between p-4">
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent.glow}`}
            />

            <div className="relative flex items-center justify-between gap-2">
              <Badge variant="dark-tech" className="text-[10px]">
                {item.code}
              </Badge>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-surface-dark-muted">
                <Camera className="size-3 text-accent-cyan-bright" aria-hidden="true" />
                Field Photo Slot
              </span>
            </div>

            <div className="relative flex flex-col items-center justify-center gap-2 text-center">
              <span
                className={`inline-flex size-11 items-center justify-center rounded-lg border border-surface-dark-border bg-surface-dark/90 shadow-enterprise-sm ${accent.iconText}`}
              >
                <ServiceIcon name={item.icon} className="size-5" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-surface-dark-muted">
                {item.scopeTag}
              </span>
            </div>

            <div className="relative flex items-center justify-between gap-2 border-t border-surface-dark-border/70 pt-2 font-mono text-[10px] text-surface-dark-muted/85">
              <span>{item.uploadSpec.recommendedSize}</span>
              <span className="inline-flex items-center gap-1.5 text-surface-dark-foreground/85">
                <span
                  aria-hidden="true"
                  className={`size-1.5 rounded-full ${accent.dot}`}
                />
                Ready
              </span>
            </div>

            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 left-2.5 size-2.5 border-t border-l border-white/20"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 bottom-2.5 size-2.5 border-r border-b border-white/20"
            />
          </div>
        )}
      </div>

      {/* Practice Description & Service Link */}
      <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
        <div className="space-y-2">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-accent-cyan-bright">
            {item.domain}
          </p>
          <h3 className="text-heading-sm text-surface-dark-foreground">
            {item.title}
          </h3>
          <p className="text-body-sm text-surface-dark-muted">{item.summary}</p>
        </div>

        <div className="border-t border-surface-dark-border/70 pt-3.5">
          <Link
            href={item.serviceHref}
            className="group/link inline-flex items-center gap-1.5 text-xs font-semibold text-surface-dark-foreground transition-enterprise hover:text-accent-cyan-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>Explore {item.domain} Practice</span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function AboutEngineeringGallery() {
  const { engineeringGallery } = companyPhotographyContent;

  return (
    <Section
      surface="dark"
      spacing="default"
      pattern="grid"
      bordered="bottom"
      aria-labelledby="about-engineering-gallery-heading"
    >
      <SectionHeader
        eyebrow={engineeringGallery.eyebrow}
        title={engineeringGallery.title}
        description={engineeringGallery.description}
        inverted
        titleId="about-engineering-gallery-heading"
        className="mb-12"
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {engineeringGallery.items.map((item) => (
          <EngineeringGalleryCard key={item.id} item={item} />
        ))}
      </div>
    </Section>
  );
}
