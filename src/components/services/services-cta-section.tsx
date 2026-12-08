import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge, Button, Section } from "@/components/ui";
import { servicesPageContent } from "@/content/services";

export function ServicesCtaSection() {
  const { finalCta } = servicesPageContent;

  return (
    <Section
      surface="dark"
      spacing="spacious"
      pattern="grid-radial"
      containerSize="narrow"
      aria-labelledby="services-cta-heading"
    >
      <div className="mx-auto max-w-3xl space-y-6 text-center">
        <Badge variant="dark-tech">{finalCta.eyebrow}</Badge>
        <h2
          id="services-cta-heading"
          className="text-display-xl text-surface-dark-foreground"
        >
          {finalCta.title}
        </h2>
        <p className="text-body-lg mx-auto max-w-2xl text-surface-dark-muted">
          {finalCta.description}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
          <Button asChild variant="brand" size="xl">
            <Link href={finalCta.primaryCta.href}>
              {finalCta.primaryCta.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="outline-dark" size="xl">
            <Link href={finalCta.secondaryCta.href}>
              {finalCta.secondaryCta.label}
            </Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
