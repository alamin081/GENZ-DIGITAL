import Link from "next/link";
import { ActionLink, Button, RevealOnScroll, Section } from "@/components/ui";
import { homepageContent } from "@/content/homepage";

const EXCELLENCE_TAGS = [
  "Integrated Engineering",
  "Tailored Blueprints",
  "Multi-Site Scale",
  "Security by Design",
  "Operational Impact",
  "Structured Support",
] as const;

export function WhyChooseSection() {
  const { introduction, whyChoose } = homepageContent;

  return (
    <Section
      surface="canvas"
      spacing="spacious"
      bordered="bottom"
      aria-labelledby="why-choose-heading"
    >
      {/* 2-Column Sticky Editorial Split */}
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        {/* Left Sticky Column — Locks Early Below Header (top-36) & Balanced Content */}
        <div className="space-y-6 lg:sticky lg:top-36 lg:col-span-5">
          <h2
            id="why-choose-heading"
            className="text-section-display text-balance text-foreground"
          >
            Engineering-Driven Delivery Excellence
          </h2>

          <p className="text-capability-desc text-muted-foreground">
            {introduction.paragraphs[0]}
          </p>

          <div className="pt-2">
            <Button
              asChild
              variant="brand"
              size="xl"
              className="nav-type h-12 rounded-full px-8 text-white"
            >
              <Link href="/contact">Let&apos;s Talk</Link>
            </Button>
          </div>
        </div>

        {/* Right Numbered Editorial List with Larger Counting & Readable Typography */}
        <div className="divide-y divide-border lg:col-span-7">
          {whyChoose.map((item, index) => (
            <RevealOnScroll
              key={item.number}
              delayMs={(index % 3) * 50}
              className="py-9 first:pt-0 last:pb-0"
            >
              <div className="flex items-baseline gap-4">
                <span className="text-excellence-num text-brand/60 tabular-nums">
                  {item.number}
                </span>
                <span className="text-base font-normal tracking-wide text-foreground/75 sm:text-lg">
                  {EXCELLENCE_TAGS[index] ?? "Engineering Standard"}
                </span>
              </div>

              <h3 className="text-capability-title mt-4 text-foreground">
                {item.title}
              </h3>

              <p className="text-capability-desc mt-3 max-w-2xl text-muted-foreground">
                {item.description}
              </p>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {/* Bottom Horizontal Feature Callout Strip */}
      <RevealOnScroll className="mt-16 border-t border-border pt-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl border-l-2 border-brand-deep pl-5">
            <h3 className="text-capability-title text-foreground">
              Unified Software &amp; Physical Infrastructure Execution
            </h3>
            <p className="text-capability-desc mt-2.5 text-muted-foreground">
              {introduction.paragraphs[1]}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-6">
            <ActionLink href="/about" variant="primary" withArrow size="default">
              About GENZ DIGITAL
            </ActionLink>
            <ActionLink href="/services" variant="brand" withArrow size="default">
              Explore All Services
            </ActionLink>
          </div>
        </div>
      </RevealOnScroll>
    </Section>
  );
}
