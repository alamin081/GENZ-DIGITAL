import {
  Headphones,
  Layers,
  ShieldCheck,
  Sliders,
  Target,
  TrendingUp,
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

const WHY_ICONS: readonly LucideIcon[] = [
  Layers,
  Sliders,
  TrendingUp,
  ShieldCheck,
  Target,
  Headphones,
];

export function WhyChooseSection() {
  return (
    <Section
      surface="dark"
      spacing="default"
      pattern="grid"
      bordered="bottom"
      aria-labelledby="why-choose-heading"
    >
      <SectionHeader
        eyebrow="Why Choose GENZ DIGITAL"
        title="Engineered for Reliability, Accountability, and Scale"
        description="Practical engineering rigor across software, AI, infrastructure, physical security, and IoT — without inflated scope or fragmented vendors."
        inverted
        titleId="why-choose-heading"
        className="mb-12"
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {homepageContent.whyChoose.map((item, index) => {
          const Icon = WHY_ICONS[index] ?? Layers;
          return (
            <RevealOnScroll key={item.number} delayMs={(index % 3) * 60}>
              <Card variant="dark-interactive" className="h-full">
                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl border border-[#82977E]/30 bg-[#111A16] text-[#19C875]">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold tracking-wider text-[#19C875]">
                      {item.number}
                    </span>
                  </div>
                  <CardTitle className="text-surface-dark-foreground">
                    {item.title}
                  </CardTitle>
                  <CardDescription className="text-surface-dark-muted">
                    {item.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </RevealOnScroll>
          );
        })}
      </div>
    </Section>
  );
}
