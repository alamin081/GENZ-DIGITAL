import { CheckCircle2, Info } from "lucide-react";
import {
  ActionLink,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Panel,
  Section,
  SectionHeader,
} from "@/components/ui";
import { homepageContent } from "@/content/homepage";

export function FeaturedProjectsSection() {
  return (
    <Section
      surface="canvas"
      spacing="default"
      bordered="bottom"
      aria-labelledby="featured-projects-heading"
    >
      <SectionHeader
        eyebrow="Featured Projects — Reference Demonstrations"
        title="Architectural Blueprints Across Enterprise Environments"
        description="The following sample projects are reference demonstrations illustrating how GENZ DIGITAL structures multi-domain engagements across software, AI, infrastructure, and security."
        titleId="featured-projects-heading"
        action={
          <ActionLink href="/portfolio" withArrow>
            View portfolio roadmap
          </ActionLink>
        }
        className="mb-8"
      />

      <Panel
        variant="subtle"
        className="mb-10 flex items-start gap-3 p-4 sm:px-5 sm:py-4"
      >
        <Info
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0 text-brand"
        />
        <p className="text-xs leading-relaxed text-muted-foreground">
          <strong className="font-semibold text-foreground">
            Demonstration Notice:
          </strong>{" "}
          These entries are sample architectural demonstrations prepared to
          illustrate GENZ DIGITAL&apos;s engineering methodology. Authorized
          client projects and case studies will be published as they are
          approved for public release.
        </p>
      </Panel>

      <div className="grid gap-6 lg:grid-cols-3">
        {homepageContent.demoProjects.map((project) => (
          <Card
            key={project.slug}
            variant="interactive"
            className="flex flex-col justify-between"
          >
            <div>
              <CardHeader className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="warning">Sample Demonstration</Badge>
                  <Badge variant="tech">{project.sector}</Badge>
                </div>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.summary}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <ul className="space-y-2 border-t border-border/80 pt-4">
                  {project.architectureHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-xs leading-relaxed text-foreground/85"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 size-3.5 shrink-0 text-accent-emerald"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.divisions.map((division) => (
                    <Badge key={division} variant="outline">
                      {division}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </div>

            <CardFooter className="border-t border-border/70 pt-4">
              <ActionLink href={project.href} withArrow size="sm">
                Explore portfolio section
              </ActionLink>
            </CardFooter>
          </Card>
        ))}
      </div>
    </Section>
  );
}
