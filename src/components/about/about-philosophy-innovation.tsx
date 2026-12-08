import Image from "next/image";
import {
  Badge,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Section,
  SectionHeader,
} from "@/components/ui";
import { aboutPageContent } from "@/content/about";

export function AboutPhilosophyAndInnovation() {
  const { philosophy, innovation } = aboutPageContent;

  return (
    <>
      {/* 6. Our Engineering Philosophy */}
      <Section
        surface="dark"
        pattern="grid"
        spacing="default"
        bordered="bottom"
        aria-labelledby="about-philosophy-heading"
      >
        <SectionHeader
          eyebrow={philosophy.eyebrow}
          title={philosophy.title}
          description={philosophy.description}
          inverted
          titleId="about-philosophy-heading"
          className="mb-12"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {philosophy.principles.map((principle) => (
            <Card key={principle.number} variant="dark-interactive">
              <CardHeader className="space-y-3">
                <span className="font-mono text-xs font-semibold tracking-wider text-accent-cyan-bright">
                  PRINCIPLE {principle.number}
                </span>
                <CardTitle className="text-surface-dark-foreground">
                  {principle.title}
                </CardTitle>
                <CardDescription className="text-surface-dark-muted">
                  {principle.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      {/* 7. Our Approach to Innovation */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="about-innovation-heading"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <p className="eyebrow-label">{innovation.eyebrow}</p>
              <h2
                id="about-innovation-heading"
                className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                {innovation.title}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {innovation.description}
              </p>
            </div>

            <figure className="overflow-hidden rounded-lg border border-border bg-card shadow-enterprise-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-dark">
                <Image
                  src={innovation.visual.src}
                  alt={innovation.visual.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/80 via-surface-dark/15 to-transparent"
                />
                <div className="absolute right-4 bottom-4 left-4">
                  <p className="text-sm font-semibold text-surface-dark-foreground">
                    {innovation.visual.captionTitle}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-accent-cyan-bright">
                    {innovation.visual.captionSubtitle}
                  </p>
                </div>
              </div>
            </figure>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {innovation.pillars.map((pillar) => (
              <Card key={pillar.title} variant="default" className="h-full">
                <CardHeader className="space-y-3">
                  <div>
                    <Badge variant="brand">{pillar.tag}</Badge>
                  </div>
                  <CardTitle>{pillar.title}</CardTitle>
                  <CardDescription>{pillar.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
