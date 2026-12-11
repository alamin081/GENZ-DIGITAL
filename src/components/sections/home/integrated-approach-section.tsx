import { Layers } from "lucide-react";
import {
  ActionLink,
  Panel,
  RevealOnScroll,
  Section,
  SectionHeader,
  Separator,
} from "@/components/ui";
import { homepageContent } from "@/content/homepage";
import { IntegratedStackSvg } from "./integrated-stack-svg";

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
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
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
                className="size-4 text-[#19C875]"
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

        <RevealOnScroll className="lg:col-span-7" delayMs={80}>
          <IntegratedStackSvg />
        </RevealOnScroll>
      </div>
    </Section>
  );
}
