import { ArrowRight } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle, Section, SectionHeader } from "@/components/ui";
import { homepageContent } from "@/content/homepage";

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
        eyebrow="Development & Implementation Process"
        title="Seven Disciplined Stages from Discovery to Production"
        description="A transparent, milestone-driven methodology applied consistently across software engineering, AI deployments, infrastructure builds, and physical security integration."
        titleId="process-heading"
        className="mb-12"
      />

      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        {stages.map((stage, index) => (
          <li key={stage.step} className="relative flex">
            <Card className="flex w-full flex-col">
              <CardHeader className="space-y-3 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-7 items-center rounded-sm bg-primary px-2 font-mono text-xs font-semibold text-primary-foreground">
                    {stage.step}
                  </span>
                  {index < stages.length - 1 ? (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden size-4 text-muted-foreground/60 xl:block"
                    />
                  ) : null}
                </div>
                <CardTitle className="text-base">{stage.title}</CardTitle>
                <CardDescription className="text-xs leading-relaxed">
                  {stage.description}
                </CardDescription>
              </CardHeader>
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  );
}
