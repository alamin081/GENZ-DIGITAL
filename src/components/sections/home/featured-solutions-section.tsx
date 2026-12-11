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
  ServiceIcon,
} from "@/components/ui";
import { coreSolutionsConfig } from "@/config/solutions";

export function FeaturedSolutionsSection() {
  return (
    <Section
      surface="canvas"
      spacing="default"
      bordered="bottom"
      aria-labelledby="featured-solutions-heading"
    >
      <SectionHeader
        eyebrow="Six Core Solutions"
        title="Targeted Engineering Solutions for Critical Operations"
        description="Deploy focused digital or physical systems independently, or combine multiple capabilities across our six core solutions into one unified architecture."
        titleId="featured-solutions-heading"
        className="mb-12"
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {coreSolutionsConfig.map((solution) => (
          <Card
            key={solution.id}
            variant="interactive"
            className="flex flex-col justify-between"
          >
            <CardHeader className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-brand-tint text-brand">
                  <ServiceIcon name={solution.icon} className="size-5" />
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  {solution.number}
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
        ))}
      </div>
    </Section>
  );
}
