import { Check, Compass, Target } from "lucide-react";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Panel,
  Section,
  SectionHeader,
} from "@/components/ui";
import { aboutPageContent } from "@/content/about";

export function AboutPurposeAndMission() {
  const { purpose, missionVision } = aboutPageContent;

  return (
    <>
      {/* 3. Our Purpose */}
      <Section
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="about-purpose-heading"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-5">
            <p className="eyebrow-label">{purpose.eyebrow}</p>
            <h2
              id="about-purpose-heading"
              className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              {purpose.title}
            </h2>
            <blockquote className="border-l-2 border-brand pl-5 text-lg font-medium leading-relaxed text-foreground">
              &ldquo;{purpose.statement}&rdquo;
            </blockquote>
          </div>

          <div className="grid gap-5 lg:col-span-7">
            {purpose.pillars.map((pillar) => (
              <Card key={pillar.number} variant="default">
                <CardHeader className="flex-row items-start gap-4 space-y-0">
                  <span className="inline-flex h-8 shrink-0 items-center rounded-sm bg-brand-tint px-2.5 font-mono text-xs font-semibold text-brand">
                    {pillar.number}
                  </span>
                  <div className="space-y-1.5">
                    <CardTitle>{pillar.title}</CardTitle>
                    <CardDescription>{pillar.description}</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* 4. Mission and Vision */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="about-mission-vision-heading"
      >
        <SectionHeader
          eyebrow={missionVision.eyebrow}
          title={missionVision.title}
          description={missionVision.description}
          titleId="about-mission-vision-heading"
          className="mb-12"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Mission Panel (Light Editorial Card) */}
          <Panel
            variant="default"
            className="flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <Badge variant="brand">{missionVision.mission.badge}</Badge>
                <span className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-surface-subtle text-brand">
                  <Target className="size-5" aria-hidden="true" />
                </span>
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {missionVision.mission.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {missionVision.mission.description}
              </p>
            </div>

            <div className="border-t border-border pt-5">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Operational Commitments
              </p>
              <ul className="space-y-2.5">
                {missionVision.mission.commitments.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-foreground/90"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-accent-emerald"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Panel>

          {/* Vision Panel (Dark Editorial Card) */}
          <Panel
            variant="dark"
            className="flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <Badge variant="dark-tech">{missionVision.vision.badge}</Badge>
                <span className="inline-flex size-10 items-center justify-center rounded-md border border-surface-dark-border bg-white/5 text-accent-cyan-bright">
                  <Compass className="size-5" aria-hidden="true" />
                </span>
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-surface-dark-foreground sm:text-2xl">
                {missionVision.vision.title}
              </h3>
              <p className="text-sm leading-relaxed text-surface-dark-muted sm:text-base">
                {missionVision.vision.description}
              </p>
            </div>

            <CardContent className="border-t border-surface-dark-border p-0 pt-5">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-accent-cyan-bright">
                Long-Term Direction
              </p>
              <ul className="space-y-2.5">
                {missionVision.vision.commitments.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-surface-dark-foreground/90"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-accent-cyan-bright"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Panel>
        </div>

        {/* Core Values Grid */}
        <div className="mt-10 rounded-xl border border-border bg-surface-subtle p-6 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-eyebrow text-brand">Core Values</p>
              <h3 className="mt-1 text-heading-sm text-foreground">
                Principles That Guide GENZ DIGITAL
              </h3>
            </div>
            <Badge variant="tech">
              {missionVision.coreValues.length} Core Values
            </Badge>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {missionVision.coreValues.map((value, index) => (
              <li
                key={value}
                className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground shadow-enterprise-xs"
              >
                <span className="font-mono text-xs font-semibold text-brand">
                  0{index + 1}
                </span>
                <span>{value}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
