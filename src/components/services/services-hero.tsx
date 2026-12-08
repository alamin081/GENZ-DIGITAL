import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Badge, Button, Section, ServiceIcon } from "@/components/ui";
import {
  getAllDivisionsCatalog,
  servicesPageContent,
} from "@/content/services";

export function ServicesHero() {
  const { hero } = servicesPageContent;
  const divisions = getAllDivisionsCatalog();

  return (
    <Section
      surface="dark"
      spacing="spacious"
      pattern="grid-radial"
      bordered="bottom"
      aria-labelledby="services-hero-heading"
    >
      <div className="space-y-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-xs text-surface-dark-muted">
            <li>
              <Link
                href="/"
                className="transition-enterprise hover:text-surface-dark-foreground"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" />
            </li>
            <li
              aria-current="page"
              className="font-medium text-surface-dark-foreground"
            >
              Services
            </li>
          </ol>
        </nav>

        <div className="max-w-4xl space-y-5">
          <Badge variant="dark-tech">{hero.eyebrow}</Badge>
          <h1
            id="services-hero-heading"
            className="text-display-2xl text-surface-dark-foreground"
          >
            {hero.title}
          </h1>
          <p className="text-body-lg max-w-3xl text-surface-dark-muted">
            {hero.description}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Button asChild variant="brand" size="xl">
              <Link href={hero.primaryCta.href}>
                {hero.primaryCta.label}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline-dark" size="xl">
              <Link href={hero.secondaryCta.href}>
                {hero.secondaryCta.label}
              </Link>
            </Button>
          </div>
        </div>

        {/* Crawlable Division Jump Navigation */}
        <nav
          aria-label="Service divisions directory"
          className="border-t border-surface-dark-border pt-7"
        >
          <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-surface-dark-muted">
            Jump Directly to a Business Division
          </p>
          <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {divisions.map((division) => (
              <li key={division.slug}>
                <Link
                  href={`#${division.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-lg border border-surface-dark-border bg-surface-dark-elevated/80 px-4 py-3 text-sm transition-enterprise hover:border-accent-cyan-bright/50 hover:bg-surface-dark-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <ServiceIcon
                      name={division.icon}
                      className="size-4 shrink-0 text-accent-cyan-bright"
                    />
                    <span className="truncate font-medium text-surface-dark-foreground">
                      {division.divisionNumber}. {division.title}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-surface-dark-muted">
                    {division.services.length}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </Section>
  );
}
