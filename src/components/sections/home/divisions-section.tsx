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
  RevealOnScroll,
  Section,
  SectionHeader,
  ServiceIcon,
} from "@/components/ui";
import { coreSolutionsConfig } from "@/config/solutions";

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
        eyebrow="Six Core Solutions"
        title="Integrated Technology & Engineering Solutions"
        description="Deploy any specialized solution independently or unite multiple disciplines under one disciplined architecture."
        titleId="core-divisions-heading"
        action={
          <ActionLink href="/services" withArrow>
            Explore all 32 capabilities
          </ActionLink>
        }
        className="mb-12"
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {coreSolutionsConfig.map((solution, index) => (
          <RevealOnScroll key={solution.id} delayMs={(index % 3) * 70}>
            <Card
              variant="interactive"
              className="group flex h-full flex-col overflow-hidden"
            >
              <Link
                href={solution.href}
                tabIndex={-1}
                aria-hidden="true"
                className="relative block aspect-video w-full overflow-hidden border-b border-border bg-surface-dark"
              >
                <Image
                  src={solution.image.src}
                  alt={solution.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/75 via-surface-dark/15 to-transparent"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="dark-tech">Solution {solution.number}</Badge>
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="inline-flex size-9 items-center justify-center rounded-lg border border-[#19C875]/35 bg-[#111A16]/85 text-[#19C875] backdrop-blur-xs transition-enterprise group-hover:border-[#19C875] group-hover:bg-[#542C38] group-hover:text-[#F9F7F2]">
                    <ServiceIcon name={solution.icon} className="size-4" />
                  </span>
                </div>
              </Link>

              <CardHeader className="space-y-2.5 pb-4">
                <Badge variant="tech" className="w-fit">
                  {solution.focus}
                </Badge>
                <CardTitle className="leading-snug">
                  <Link
                    href={solution.href}
                    className="transition-enterprise hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {solution.title}
                  </Link>
                </CardTitle>
                <CardDescription className="line-clamp-2">
                  {solution.summary}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1 pb-5">
                <ul
                  aria-label={`${solution.shortTitle} core areas`}
                  className="flex flex-wrap gap-1.5"
                >
                  {solution.highlights.map((tag) => (
                    <li key={tag}>
                      <span className="inline-flex rounded-sm border border-border/80 bg-surface-subtle px-2.5 py-1 font-mono text-[11px] text-foreground/80">
                        {tag}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="border-t border-border/70 pt-4">
                <Link
                  href={solution.href}
                  className="group/cta inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-enterprise hover:text-brand-cobalt-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Explore {solution.shortTitle}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-150 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                  />
                </Link>
              </CardFooter>
            </Card>
          </RevealOnScroll>
        ))}
      </div>
    </Section>
  );
}
