import { ActionLink, Panel, Section } from "@/components/ui";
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
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="space-y-4 lg:col-span-5">
          <p className="text-eyebrow text-brand">{introduction.eyebrow}</p>
          <h2
            id="company-intro-heading"
            className="text-heading-lg text-foreground"
          >
            {introduction.title}
          </h2>
          <div className="pt-2">
            <ActionLink href="/about" withArrow>
              Learn about GENZ DIGITAL
            </ActionLink>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-7">
          {introduction.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-body-lg text-muted-foreground"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {introduction.pillars.map((pillar, index) => (
          <Panel key={pillar.title} variant="subtle" className="space-y-3">
            <span className="font-mono text-xs font-semibold text-brand">
              0{index + 1}
            </span>
            <h3 className="text-heading-sm text-foreground">{pillar.title}</h3>
            <p className="text-body-sm text-muted-foreground">
              {pillar.description}
            </p>
          </Panel>
        ))}
      </div>
    </Section>
  );
}
