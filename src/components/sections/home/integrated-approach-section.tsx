import { Layers, ShieldCheck } from "lucide-react";
import {
  ActionLink,
  Badge,
  Panel,
  Section,
  SectionHeader,
  Separator,
} from "@/components/ui";
import { homepageContent } from "@/content/homepage";

export function IntegratedApproachSection() {
  const { integratedApproach } = homepageContent;

  return (
    <Section
      surface="dark-elevated"
      spacing="default"
      pattern="grid-radial"
      bordered="bottom"
      aria-labelledby="integrated-approach-heading"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-5">
          <SectionHeader
            eyebrow={integratedApproach.eyebrow}
            title={integratedApproach.title}
            description={integratedApproach.description}
            inverted
            titleId="integrated-approach-heading"
          />

          <Panel variant="dark" className="space-y-4">
            <div className="flex items-center gap-2.5">
              <Layers
                aria-hidden="true"
                className="size-4 text-accent-cyan-bright"
              />
              <h3 className="text-sm font-semibold text-surface-dark-foreground">
                {integratedApproach.scenarioTitle}
              </h3>
            </div>
            <p className="text-body-sm text-surface-dark-muted">
              {integratedApproach.scenarioDescription}
            </p>
            <Separator tone="dark" />
            <ActionLink href="/contact" variant="inverted" withArrow size="sm">
              Discuss an integrated architecture
            </ActionLink>
          </Panel>
        </div>

        <div className="space-y-3 lg:col-span-7">
          {integratedApproach.layers.map((layer) => {
            const isCrossCutting = layer.code === "CROSS-CUTTING";

            return (
              <div
                key={layer.code}
                className={
                  isCrossCutting
                    ? "rounded-lg border border-accent-emerald-bright/40 bg-accent-emerald/12 p-5"
                    : "rounded-lg border border-surface-dark-border bg-surface-dark/80 p-5"
                }
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    {isCrossCutting ? (
                      <ShieldCheck
                        aria-hidden="true"
                        className="size-4 text-accent-emerald-bright"
                      />
                    ) : null}
                    <h3 className="font-heading text-base font-semibold text-surface-dark-foreground">
                      {layer.title}
                    </h3>
                  </div>
                  <Badge variant={isCrossCutting ? "success" : "dark-tech"}>
                    {layer.code}
                  </Badge>
                </div>

                <p className="mt-2 font-mono text-xs text-accent-cyan-bright">
                  {layer.elements}
                </p>
                <p className="mt-1.5 text-sm text-surface-dark-muted">
                  {layer.role}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
