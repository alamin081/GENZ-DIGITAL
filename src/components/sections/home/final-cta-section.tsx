import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge, Button, Container, Section } from "@/components/ui";
import { homepageContent } from "@/content/homepage";
import { HeroArchitectureBackdrop } from "./hero-architecture-backdrop";

export function FinalCtaSection() {
  const { finalCta } = homepageContent;

  return (
    <Section
      surface="dark"
      spacing="none"
      pattern="radial"
      contained={false}
      aria-labelledby="final-cta-heading"
    >
      <HeroArchitectureBackdrop />

      <Container size="narrow" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-[#82977E]/30 bg-[#16221D]/85 p-8 text-center shadow-enterprise-lg backdrop-blur-md sm:p-12">
          <Badge variant="dark-tech">{finalCta.eyebrow}</Badge>

          <h2
            id="final-cta-heading"
            className="text-display-xl text-balance text-[#F9F7F2]"
          >
            {finalCta.title}
          </h2>

          <p className="text-body-lg mx-auto max-w-2xl text-pretty text-[#C6CDC3]">
            {finalCta.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link
              href={finalCta.primaryCta.href}
              className="genz-btn-burgundy group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19C875] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111A16]"
            >
              <span>{finalCta.primaryCta.label}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-150 group-hover:translate-x-1"
              />
            </Link>
            <Button
              asChild
              variant="outline-dark"
              size="xl"
              className="rounded-full border-[#82977E]/45 hover:border-[#19C875]"
            >
              <Link href={finalCta.secondaryCta.href}>
                {finalCta.secondaryCta.label}
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
