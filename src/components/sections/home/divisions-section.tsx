import Image from "next/image";
import { Check } from "lucide-react";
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
import { divisionVisualAssets } from "@/content/homepage";

const DIVISION_LETTERS = ["A", "B", "C", "D", "E", "F"] as const;

export function DivisionsSection() {
  return (
    <Section
      id="core-divisions"
      surface="subtle"
      spacing="default"
      bordered="bottom"
      aria-labelledby="core-divisions-heading"
    >
      <SectionHeader
        eyebrow="Six Core Business Divisions"
        title="Multidisciplinary Engineering Built for Enterprise Scale"
        description="Each division operates with dedicated domain specialists while adhering to shared architectural, security, and documentation standards."
        titleId="core-divisions-heading"
        action={
          <ActionLink href="/services" withArrow>
            Explore all services
          </ActionLink>
        }
        className="mb-12"
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {servicesConfig.map((service, index) => {
          const visual = divisionVisualAssets[service.slug];
          const letter = DIVISION_LETTERS[index] ?? String(index + 1);

          return (
            <Card
              key={service.slug}
              variant="interactive"
              className="group flex flex-col overflow-hidden"
            >
              <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-surface-dark">
                <Image
                  src={visual.src}
                  alt={visual.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/65 via-surface-dark/10 to-transparent"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <Badge variant="dark-tech">Division {letter}</Badge>
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="inline-flex size-9 items-center justify-center rounded-md border border-white/15 bg-surface-dark/80 text-accent-cyan-bright backdrop-blur-xs">
                    <ServiceIcon name={service.icon} className="size-4" />
                  </span>
                </div>
              </div>

              <CardHeader className="pb-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="tech">{service.category}</Badge>
                </div>
                <CardTitle className="pt-1">{service.title}</CardTitle>
                <CardDescription>{service.summary}</CardDescription>
              </CardHeader>

              <CardContent className="flex-1 pb-5">
                <p className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  Key Capabilities
                </p>
                <ul className="space-y-1.5">
                  {service.subServices.map((sub) => (
                    <li
                      key={sub.slug}
                      className="flex items-start gap-2 text-xs text-foreground/85"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 size-3.5 shrink-0 text-accent-emerald"
                      />
                      <span>{sub.title}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="border-t border-border/70 pt-4">
                <ActionLink
                  href={`/services/${service.slug}`}
                  withArrow
                  size="sm"
                >
                  Explore {service.shortTitle}
                </ActionLink>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
