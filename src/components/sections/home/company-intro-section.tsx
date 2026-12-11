import Image from "next/image";
import { ActionLink, Panel, RevealOnScroll, Section } from "@/components/ui";
import { homepageContent } from "@/content/homepage";

export function CompanyIntroSection() {
  const { introduction } = homepageContent;

  return (
    <Section
      surface="canvas"
      spacing="default"
      bordered="bottom"
      aria-labelledby="company-intro-heading"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="space-y-5 lg:col-span-6">
          <p className="text-eyebrow text-brand">{introduction.eyebrow}</p>
          <h2
            id="company-intro-heading"
            className="text-heading-lg text-balance text-foreground"
          >
            {introduction.title}
          </h2>

          <div className="space-y-3.5">
            {introduction.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-body-md leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="grid grid-cols-2 gap-3 border-y border-border/80 py-5 sm:grid-cols-4">
            {introduction.verifiedStats.map((stat) => (
              <div key={stat.label} className="space-y-0.5">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {stat.label}
                </dt>
                <dd className="font-heading text-xl font-bold tracking-tight text-foreground">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div>
            <ActionLink href="/about" withArrow>
              Learn about GENZ DIGITAL
            </ActionLink>
          </div>
        </div>

        <RevealOnScroll className="lg:col-span-6" delayMs={80}>
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-enterprise-md">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-dark">
              <Image
                src={introduction.image.src}
                alt={introduction.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/55 via-transparent to-transparent"
              />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 rounded-lg border border-white/15 bg-surface-dark/80 px-4 py-2.5 backdrop-blur-xs">
                <span className="font-mono text-[11px] font-medium tracking-wider text-surface-dark-foreground uppercase">
                  Integrated Engineering Studio
                </span>
                <span className="font-mono text-[11px] text-accent-emerald-bright">
                  Software &bull; AI &bull; Infrastructure
                </span>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {introduction.pillars.map((pillar, index) => (
          <RevealOnScroll key={pillar.title} delayMs={index * 70}>
            <Panel
              variant="subtle"
              className="h-full space-y-2.5 transition-enterprise hover:border-brand/30"
            >
              <span className="font-mono text-xs font-semibold text-brand">
                0{index + 1}
              </span>
              <h3 className="text-heading-sm text-foreground">
                {pillar.title}
              </h3>
              <p className="text-body-sm text-muted-foreground">
                {pillar.description}
              </p>
            </Panel>
          </RevealOnScroll>
        ))}
      </div>
    </Section>
  );
}
