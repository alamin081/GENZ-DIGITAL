import Link from "next/link";
import { Button, Section } from "@/components/ui";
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
        {/* Left Sticky Column — Locks Early Below Header (top-32) & Balanced Content */}
        <div
          data-gsap="excellence-left"
          className="space-y-6 lg:sticky lg:top-32 lg:col-span-5"
        >
          <h2
            id="why-choose-heading"
            className="text-section-display text-balance text-foreground"
          >
            Engineering-Driven{" "}
            <span className="text-brand">Delivery</span> Excellence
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
            <div
              key={item.number}
              data-gsap="excellence-item"
              className="py-9 first:pt-0 last:pb-0"
            >
              <div className="flex items-baseline gap-4">
                <span
                  data-gsap="excellence-num"
                  className="text-excellence-num text-brand tabular-nums"
                >
                  {item.number}
                </span>
                <span className="text-base font-medium tracking-wide text-foreground/80 sm:text-lg">
                  {EXCELLENCE_TAGS[index] ?? "Engineering Standard"}
                </span>
              </div>

              <h3 className="text-capability-title mt-4 text-foreground">
                {item.title}
              </h3>

              <p className="text-capability-desc mt-3 max-w-2xl text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
