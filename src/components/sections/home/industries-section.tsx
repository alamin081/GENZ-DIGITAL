import Image from "next/image";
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
  RevealOnScroll,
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
        description="Operational realities differ sharply across banking, healthcare, manufacturing, and smart buildings. We tailor every system to sector demands."
        titleId="industries-heading"
        action={
          <ActionLink href="/industries" withArrow>
            Explore industries
          </ActionLink>
        }
        className="mb-12"
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {homepageContent.industries.map((industry, index) => {
          const Icon = industryIconMap[industry.icon];

          return (
            <RevealOnScroll key={industry.title} delayMs={(index % 4) * 55}>
              <Link
                href={industry.href}
                className="group block h-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Card
                  variant="interactive"
                  className="flex h-full flex-col overflow-hidden"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-dark">
                    <Image
                      src={industry.image.src}
                      alt={industry.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/75 via-surface-dark/15 to-transparent"
                    />
                    <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2">
                      <span className="inline-flex size-8 items-center justify-center rounded-lg border border-[#19C875]/30 bg-[#111A16]/85 text-[#19C875] backdrop-blur-xs transition-enterprise group-hover:bg-[#542C38] group-hover:text-[#F9F7F2]">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="inline-flex size-7 items-center justify-center rounded-full border border-white/15 bg-[#111A16]/75 text-[#F9F7F2] transition-enterprise group-hover:border-[#19C875]/60 group-hover:text-[#19C875]">
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  <CardHeader className="flex-1 space-y-2.5 p-5">
                    <CardTitle className="text-base transition-enterprise group-hover:text-brand">
                      {industry.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-2 text-xs leading-relaxed">
                      {industry.summary}
                    </CardDescription>
                    <div className="pt-1">
                      <Badge variant="tech">{industry.focusAreas}</Badge>
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            </RevealOnScroll>
          );
        })}
      </div>
    </Section>
  );
}
