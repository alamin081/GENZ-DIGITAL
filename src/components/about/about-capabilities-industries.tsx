import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { IndustryIcon } from "@/components/industries";
import {
  ActionLink,
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Panel,
  Section,
  SectionHeader,
} from "@/components/ui";
import { aboutPageContent } from "@/content/about";
import { getAllIndustries } from "@/content/industries";

export function AboutCapabilitiesIndustriesCta() {
  const { capabilities, industries: industriesHeader, cta } = aboutPageContent;
  const industries = getAllIndustries();

  return (
    <>
      {/* 10. Our Technology Capabilities */}
      <Section
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="about-capabilities-heading"
      >
        <SectionHeader
          eyebrow={capabilities.eyebrow}
          title={capabilities.title}
          description={capabilities.description}
          titleId="about-capabilities-heading"
          action={
            <ActionLink href="/services" withArrow>
              View full service catalog
            </ActionLink>
          }
          className="mb-12"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.domains.map((domain) => (
            <Panel
              key={domain.id}
              variant="default"
              className="flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <h3 className="text-heading-sm text-foreground">
                    {domain.title}
                  </h3>
                  <p className="text-body-sm text-muted-foreground">
                    {domain.subtitle}
                  </p>
                </div>

                <ul
                  aria-label={`${domain.title} capabilities`}
                  className="flex flex-wrap gap-2"
                >
                  {domain.items.map((item) => (
                    <li key={item}>
                      <Badge
                        variant="tech"
                        className="px-2.5 py-1 text-foreground"
                      >
                        {item}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-border/70 pt-4">
                <ActionLink href={domain.href} withArrow size="sm">
                  {domain.linkLabel}
                </ActionLink>
              </div>
            </Panel>
          ))}
        </div>
      </Section>

      {/* 11. Industries We Support */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="about-industries-heading"
      >
        <SectionHeader
          eyebrow={industriesHeader.eyebrow}
          title={industriesHeader.title}
          description={industriesHeader.description}
          titleId="about-industries-heading"
          action={
            <ActionLink href="/industries" withArrow>
              Explore all 8 industries
            </ActionLink>
          }
          className="mb-12"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry) => (
            <Link
              key={industry.slug}
              href={industry.canonicalPath}
              className="group block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Card variant="interactive" className="h-full">
                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-brand-tint text-brand transition-enterprise group-hover:border-brand/30 group-hover:bg-brand group-hover:text-brand-foreground">
                      <IndustryIcon name={industry.icon} className="size-5" />
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition-enterprise group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                    />
                  </div>
                  <CardTitle className="text-base transition-enterprise group-hover:text-brand">
                    {industry.name}
                  </CardTitle>
                  <CardDescription className="line-clamp-3">
                    {industry.cardSummary}
                  </CardDescription>
                  <div className="pt-1">
                    <Badge variant="tech">
                      {industry.solutions.items.length} Mapped Pillars
                    </Badge>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      {/* 12. Contact CTA */}
      <Section
        surface="dark"
        pattern="grid-radial"
        spacing="default"
        aria-labelledby="about-cta-heading"
      >
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex justify-center">
            <Badge variant="dark-tech">{cta.eyebrow}</Badge>
          </div>
          <h2
            id="about-cta-heading"
            className="text-balance text-2xl font-semibold tracking-tight text-surface-dark-foreground sm:text-3xl lg:text-4xl"
          >
            {cta.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-surface-dark-muted sm:text-lg">
            {cta.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href={cta.primaryHref}>
                {cta.primaryLabel}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-surface-dark-border bg-transparent text-surface-dark-foreground hover:bg-white/10 hover:text-surface-dark-foreground"
            >
              <Link href={cta.secondaryHref}>{cta.secondaryLabel}</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-surface-dark-border bg-transparent text-surface-dark-foreground hover:bg-white/10 hover:text-surface-dark-foreground"
            >
              <Link href={cta.tertiaryHref}>{cta.tertiaryLabel}</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
