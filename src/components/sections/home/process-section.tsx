import {
  Compass,
  Cpu,
  FileCode2,
  Headphones,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  RevealOnScroll,
  Section,
  SectionHeader,
} from "@/components/ui";
import { homepageContent } from "@/content/homepage";
import { ProcessFlowSvg } from "./process-flow-svg";

const STAGE_ICONS: readonly LucideIcon[] = [
  Compass,
  FileCode2,
  Cpu,
  Rocket,
  Headphones,
];

export function ProcessSection() {
  const stages = homepageContent.processStages;

  return (
    <Section
      surface="subtle"
      spacing="default"
      bordered="bottom"
      aria-labelledby="process-heading"
    >
      <SectionHeader
        eyebrow="How We Work"
        title="Five Disciplined Stages from Discovery to Ongoing Support"
        description="A transparent, milestone-driven workflow applied across software builds, AI automation, enterprise networking, data centers, surveillance, and IoT."
        titleId="process-heading"
        className="mb-10"
      />

      <RevealOnScroll className="mb-8">
        <ProcessFlowSvg />
      </RevealOnScroll>

      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stages.map((stage, index) => {
          const Icon = STAGE_ICONS[index] ?? Compass;
          return (
            <li key={stage.step} className="flex">
              <RevealOnScroll delayMs={index * 55} className="flex w-full">
                <Card className="flex w-full flex-col transition-enterprise hover:border-brand/30">
                  <CardHeader className="space-y-3 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex size-8 items-center justify-center rounded-md border border-border bg-brand-tint text-brand">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-muted-foreground">
                        {stage.step}
                      </span>
                    </div>
                    <CardTitle className="text-base">{stage.title}</CardTitle>
                    <CardDescription className="text-xs leading-relaxed">
                      {stage.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </RevealOnScroll>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
