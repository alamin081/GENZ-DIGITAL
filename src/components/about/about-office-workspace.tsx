import Image from "next/image";
import { Building2, Camera, Clock, MapPin, Monitor, Users } from "lucide-react";
import {
  ActionLink,
  Badge,
  Card,
  CardContent,
  Section,
  SectionHeader,
} from "@/components/ui";
import {
  companyPhotographyContent,
  type OfficeSpaceShowcase,
} from "@/content/company-photography";

const SPACE_ICONS = {
  "office-headquarters": Building2,
  "office-workspace": Monitor,
  "office-meeting": Users,
} as const;

function OfficeSpaceCard({ space }: { readonly space: OfficeSpaceShowcase }) {
  const Icon =
    SPACE_ICONS[space.id as keyof typeof SPACE_ICONS] ?? Building2;

  return (
    <Card
      variant="default"
      className="group flex flex-col overflow-hidden transition-enterprise hover:border-border-strong hover:shadow-enterprise-sm"
    >
      {/* Explicit 16:10 Landscape Frame — Zero CLS */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-dark">
        {space.photo ? (
          <Image
            src={space.photo.src}
            alt={space.photo.alt}
            fill
            quality={82}
            sizes="(max-width: 1024px) 94vw, 32vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="bg-grid-dark relative flex h-full w-full flex-col justify-between p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="dark-tech" className="text-[10px]">
                {space.code}
              </Badge>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-surface-dark-muted uppercase">
                <Camera className="size-3 text-accent-cyan-bright" aria-hidden="true" />
                Real Photo Pending
              </span>
            </div>

            <div className="flex flex-col items-center justify-center gap-2.5 py-2 text-center">
              <span className="inline-flex size-12 items-center justify-center rounded-xl border border-surface-dark-border bg-surface-dark-elevated text-accent-cyan-bright shadow-enterprise-sm">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-surface-dark-muted">
                {space.uploadSpec.recommendedSize}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-surface-dark-border/70 pt-2.5 text-[10px] font-mono text-surface-dark-muted/85">
              <span className="truncate">{space.locationLabel}</span>
              <span className="shrink-0 text-accent-emerald-bright">
                Upload-Ready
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

      <CardContent className="flex flex-1 flex-col justify-between space-y-3 p-5">
        <div className="space-y-1.5">
          <Badge variant="tech" className="text-[10px]">
            {space.category}
          </Badge>
          <h3 className="text-heading-sm pt-1 text-foreground">
            {space.title}
          </h3>
          <p className="text-body-sm text-muted-foreground">
            {space.description}
          </p>
        </div>

        <p className="border-t border-border/70 pt-3 font-mono text-[11px] text-muted-foreground">
          {space.locationLabel}
        </p>
      </CardContent>
    </Card>
  );
}

export function AboutOfficeWorkspace() {
  const { officeSection } = companyPhotographyContent;

  return (
    <Section
      surface="canvas"
      spacing="default"
      bordered="bottom"
      aria-labelledby="about-office-heading"
    >
      <SectionHeader
        eyebrow={officeSection.eyebrow}
        title={officeSection.title}
        description={officeSection.description}
        titleId="about-office-heading"
        action={
          <ActionLink href="/contact" withArrow>
            Schedule an office or online visit
          </ActionLink>
        }
        className="mb-8"
      />

      {/* Verified Office Address & Hours Bar */}
      <div className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-xl border border-border bg-surface-subtle px-5 py-3.5 text-xs text-foreground">
        <div className="flex items-center gap-2">
          <MapPin className="size-4 shrink-0 text-brand" aria-hidden="true" />
          <span className="font-medium">{officeSection.address}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Clock className="size-4 shrink-0 text-accent-emerald" aria-hidden="true" />
          <span>{officeSection.hours}</span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {officeSection.spaces.map((space) => (
          <OfficeSpaceCard key={space.id} space={space} />
        ))}
      </div>
    </Section>
  );
}
