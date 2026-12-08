import { Badge, Panel, Section, SectionHeader } from "@/components/ui";
import { homepageContent } from "@/content/homepage";

export function TechnologyStackSection() {
  return (
    <Section
      surface="subtle"
      spacing="default"
      bordered="bottom"
      aria-labelledby="technology-expertise-heading"
    >
      <SectionHeader
        eyebrow="Technology Expertise"
        title="Proven Platforms Across Code, AI, Infrastructure & Edge Hardware"
        description="We standardize on mature, widely supported languages, frameworks, protocols, and enterprise hardware ecosystems designed for long-term maintainability."
        titleId="technology-expertise-heading"
        className="mb-12"
      />

      <div className="grid gap-6 md:grid-cols-2">
        {homepageContent.technologyExpertise.map((group) => (
          <Panel key={group.category} variant="default" className="space-y-5">
            <div className="space-y-1">
              <h3 className="text-heading-sm text-foreground">
                {group.category}
              </h3>
              <p className="text-body-sm text-muted-foreground">
                {group.subtitle}
              </p>
            </div>

            <ul
              aria-label={`${group.category} technologies`}
              className="flex flex-wrap gap-2"
            >
              {group.items.map((tech) => (
                <li key={tech}>
                  <Badge variant="tech" className="px-2.5 py-1 text-foreground">
                    {tech}
                  </Badge>
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </Section>
  );
}
