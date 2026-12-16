import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  ActionLink,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Section,
  SectionHeader,
  ServiceIcon,
} from "@/components/ui";
import { servicesConfig } from "@/config/services";
import { aboutPageContent } from "@/content/about";
import { divisionVisualAssets } from "@/content/homepage";
import { getAllIndividualServices } from "@/content/services";

const DIVISION_NUMBERS = ["01", "02", "03", "04", "05", "06"] as const;

export function AboutDivisions() {
  const { divisionsIntro } = aboutPageContent;

  return (
    <Section
      surface="subtle"
      spacing="default"
      bordered="bottom"
      aria-labelledby="about-divisions-heading"
    >
      <SectionHeader
        eyebrow={divisionsIntro.eyebrow}
        title={divisionsIntro.title}
        description={divisionsIntro.description}
        titleId="about-divisions-heading"
        action={
          <ActionLink href="/services" withArrow>
            Explore all {getAllIndividualServices().length} services
          </ActionLink>
        }
        className="mb-12"
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {servicesConfig.map((division, index) => {
          const visual = divisionVisualAssets[division.slug];
          const code = DIVISION_NUMBERS[index] ?? `0${index + 1}`;

          return (
            <Card
              key={division.slug}
              variant="interactive"
              className="group flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-surface-dark">
                <Image
                  src={visual.src}
                  alt={visual.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/70 via-surface-dark/15 to-transparent"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="dark-tech">Division {code}</Badge>
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="inline-flex size-9 items-center justify-center rounded-md border border-white/15 bg-surface-dark/80 text-accent-cyan-bright backdrop-blur-xs">
                    <ServiceIcon name={division.icon} className="size-4" />
                  </span>
                </div>
              </div>

              <CardHeader className="pb-4">
                <div>
                  <Badge variant="tech">{division.category}</Badge>
                </div>
                <CardTitle className="pt-1">
                  <Link
                    href={`/services/${division.slug}`}
                    className="transition-enterprise hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {division.title}
                  </Link>
                </CardTitle>
                <CardDescription>{division.summary}</CardDescription>
              </CardHeader>

              <CardContent className="flex-1 pb-5">
                <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Core Service Areas
                </p>
                <ul className="space-y-1.5">
                  {division.subServices.map((sub) => (
                    <li key={sub.slug}>
                      <Link
                        href={sub.href}
                        className="group/link inline-flex items-center gap-1.5 text-xs text-foreground/85 transition-enterprise hover:text-brand"
                      >
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3.5 shrink-0 text-muted-foreground transition-enterprise group-hover/link:text-brand"
                        />
                        <span>{sub.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="border-t border-border/70 pt-4">
                <ActionLink
                  href={`/services/${division.slug}`}
                  withArrow
                  size="sm"
                >
                  Explore {division.shortTitle}
                </ActionLink>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
