import { Card, CardDescription, CardHeader, CardTitle, Section, SectionHeader } from "@/components/ui";
import { homepageContent } from "@/content/homepage";

export function WhyChooseSection() {
  return (
    <Section
      surface="dark"
      spacing="default"
      pattern="grid"
      bordered="bottom"
      aria-labelledby="why-choose-heading"
    >
      <SectionHeader
        eyebrow="Why Choose GENZ DIGITAL"
        title="Engineered for Reliability, Accountability, and Scale"
        description="We focus on practical engineering rigor across software, AI, infrastructure, and physical security — without inflating scope or disconnecting delivery teams."
        inverted
        titleId="why-choose-heading"
        className="mb-12"
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {homepageContent.whyChoose.map((item) => (
          <Card key={item.number} variant="dark-interactive">
            <CardHeader className="space-y-3">
              <span className="font-mono text-xs font-semibold tracking-wider text-accent-cyan-bright">
                {item.number}
              </span>
              <CardTitle className="text-surface-dark-foreground">
                {item.title}
              </CardTitle>
              <CardDescription className="text-surface-dark-muted">
                {item.description}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </Section>
  );
}
