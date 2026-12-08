import {
  Cctv,
  Code2,
  Cpu,
  Fingerprint,
  ScanEye,
  Server,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import {
  ActionLink,
  Badge,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Section,
  SectionHeader,
} from "@/components/ui";
import {
  homepageContent,
  type FeaturedSolutionItem,
} from "@/content/homepage";

const solutionIconMap: Record<FeaturedSolutionItem["icon"], LucideIcon> = {
  "code-2": Code2,
  workflow: Workflow,
  server: Server,
  cctv: Cctv,
  "scan-eye": ScanEye,
  fingerprint: Fingerprint,
  cpu: Cpu,
  "shield-check": ShieldCheck,
};

export function FeaturedSolutionsSection() {
  return (
    <Section
      surface="canvas"
      spacing="default"
      bordered="bottom"
      aria-labelledby="featured-solutions-heading"
    >
      <SectionHeader
        eyebrow="Featured Solutions"
        title="Targeted Engineering Solutions for Critical Operations"
        description="Deploy focused digital or physical systems independently, or combine multiple capabilities into a unified enterprise architecture."
        titleId="featured-solutions-heading"
        className="mb-12"
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {homepageContent.featuredSolutions.map((solution) => {
          const Icon = solutionIconMap[solution.icon];

          return (
            <Card
              key={solution.id}
              variant="interactive"
              className="flex flex-col justify-between"
            >
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-brand-tint text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                </div>
                <Badge variant="tech" className="w-fit">
                  {solution.focus}
                </Badge>
                <CardTitle className="text-base">{solution.title}</CardTitle>
                <CardDescription>{solution.summary}</CardDescription>
              </CardHeader>
              <CardFooter className="pt-0">
                <ActionLink href={solution.href} withArrow size="sm">
                  View solution scope
                </ActionLink>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
