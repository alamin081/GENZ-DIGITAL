import { Badge, Panel, Section } from "@/components/ui";
import { servicesPageContent } from "@/content/services";

export function ServicesIntro() {
  const { introduction } = servicesPageContent;

  return (
    <Section
      surface="canvas"
      spacing="default"
      bordered="bottom"
      aria-labelledby="services-intro-heading"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="space-y-3 lg:col-span-5">
          <p className="text-eyebrow text-brand">{introduction.eyebrow}</p>
          <h2
            id="services-intro-heading"
            className="text-heading-lg text-foreground"
          >
            {introduction.title}
          </h2>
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
        {introduction.models.map((model) => (
          <Panel key={model.code} variant="subtle" className="space-y-3">
            <Badge variant="tech">{model.code}</Badge>
            <h3 className="text-heading-sm text-foreground">{model.title}</h3>
            <p className="text-body-sm text-muted-foreground">
              {model.description}
            </p>
          </Panel>
        ))}
      </div>
    </Section>
  );
}
