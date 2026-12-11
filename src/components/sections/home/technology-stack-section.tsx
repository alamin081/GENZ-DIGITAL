import {
  BrainCircuit,
  Code2,
  Cpu,
  Server,
  type LucideIcon,
} from "lucide-react";
import {
  Badge,
  Panel,
  RevealOnScroll,
  Section,
  SectionHeader,
} from "@/components/ui";
import { homepageContent } from "@/content/homepage";

const TECH_GROUP_ICONS: readonly LucideIcon[] = [
  Code2,
  BrainCircuit,
  Server,
  Cpu,
];

export function TechnologyStackSection() {
  return (
    <Section
      surface="subtle"
      spacing="default"
      bordered="bottom"
      aria-labelledby="technology-expertise-heading"
    >
      <SectionHeader
        eyebrow="Technology & Capabilities"
        title="Proven Open Platforms Across Software, AI, Infrastructure & Edge"
        description="We standardize on mature, widely supported engineering stacks and open hardware protocols built for long-term operational ownership."
        titleId="technology-expertise-heading"
        className="mb-12"
      />

      <div className="grid gap-6 md:grid-cols-2">
        {homepageContent.technologyExpertise.map((group, index) => {
          const Icon = TECH_GROUP_ICONS[index] ?? Server;
          return (
            <RevealOnScroll key={group.category} delayMs={(index % 2) * 70}>
              <Panel
                variant="default"
                className="flex h-full flex-col justify-between space-y-5 transition-enterprise hover:border-brand/30"
              >
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-brand-tint text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-heading-sm text-foreground">
                        {group.category}
                      </h3>
                      <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                        {group.items.length} tools
                      </span>
                    </div>
                    <p className="text-body-sm text-muted-foreground">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <ul
                  aria-label={`${group.category} technologies`}
                  className="flex flex-wrap gap-2 border-t border-border/70 pt-4"
                >
                  {group.items.map((tech) => (
                    <li key={tech}>
                      <Badge
                        variant="tech"
                        className="px-2.5 py-1 text-foreground"
                      >
                        {tech}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </Panel>
            </RevealOnScroll>
          );
        })}
      </div>
    </Section>
  );
}
