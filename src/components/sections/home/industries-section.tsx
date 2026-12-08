import Link from "next/link";
import {
  ArrowUpRight,
  Building,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import {
  ActionLink,
  Badge,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Section,
  SectionHeader,
} from "@/components/ui";
import { homepageContent, type IndustryItem } from "@/content/homepage";

const industryIconMap: Record<IndustryItem["icon"], LucideIcon> = {
  "building-2": Building2,
  factory: Factory,
  "graduation-cap": GraduationCap,
  "heart-pulse": HeartPulse,
  "shopping-bag": ShoppingBag,
  landmark: Landmark,
  building: Building,
  layers: Layers,
};

export function IndustriesSection() {
  return (
    <Section
      surface="canvas"
      spacing="default"
      bordered="bottom"
      aria-labelledby="industries-heading"
    >
      <SectionHeader
        eyebrow="Industries We Serve"
        title="Domain-Aware Engineering Across Eight Key Sectors"
        description="Operational requirements differ sharply between a bank vault, a manufacturing floor, and a hospital campus. We tailor architecture to sector realities."
        titleId="industries-heading"
        action={
          <ActionLink href="/industries" withArrow>
            Explore industries
          </ActionLink>
        }
        className="mb-12"
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {homepageContent.industries.map((industry) => {
          const Icon = industryIconMap[industry.icon];

          return (
            <Link
              key={industry.title}
              href={industry.href}
              className="group block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Card variant="interactive" className="h-full">
                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-surface-subtle text-primary transition-enterprise group-hover:border-brand/30 group-hover:bg-brand group-hover:text-brand-foreground">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition-enterprise group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                    />
                  </div>
                  <CardTitle className="text-base transition-enterprise group-hover:text-brand">
                    {industry.title}
                  </CardTitle>
                  <CardDescription>{industry.summary}</CardDescription>
                  <div className="pt-1">
                    <Badge variant="tech">{industry.focusAreas}</Badge>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
