import Image from "next/image";
import Link from "next/link";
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
  RevealOnScroll,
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
        eyebrow="Project Showcase — Reference Demonstrations"
        title="Architectural Blueprints Across Enterprise Environments"
        description="Reference demonstration architectures illustrating how GENZ DIGITAL structures multi-domain engagements across software, AI, infrastructure, security, and IoT."
        titleId="featured-projects-heading"
        action={
          <ActionLink href="/portfolio" withArrow>
            View full portfolio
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
          These entries are clearly labeled reference architectures illustrating
          GENZ DIGITAL&apos;s engineering methodology. Authorized client
          projects will be published here once approved for public disclosure.
        </p>
      </Panel>

      <div className="grid gap-6 lg:grid-cols-3">
        {homepageContent.demoProjects.map((project, index) => (
          <RevealOnScroll key={project.slug} delayMs={index * 70}>
            <Card
              variant="interactive"
              className="group flex h-full flex-col overflow-hidden"
            >
              <Link
                href={project.href}
                tabIndex={-1}
                aria-hidden="true"
                className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-dark"
              >
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/75 via-surface-dark/15 to-transparent"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <Badge variant="warning">Sample Demonstration</Badge>
                </div>
                <div className="absolute bottom-3 left-3">
                  <Badge variant="dark-tech">{project.sector}</Badge>
                </div>
              </Link>

              <CardHeader className="space-y-2.5 pb-4">
                <CardTitle className="leading-snug">
                  <Link
                    href={project.href}
                    className="transition-enterprise hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {project.title}
                  </Link>
                </CardTitle>
                <CardDescription className="line-clamp-3">
                  {project.summary}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1 space-y-4">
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

              <CardFooter className="border-t border-border/70 pt-4">
                <ActionLink href={project.href} withArrow size="sm">
                  View demonstration architecture
                </ActionLink>
              </CardFooter>
            </Card>
          </RevealOnScroll>
        ))}
      </div>
    </Section>
  );
}
