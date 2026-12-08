import Image from "next/image";
import Link from "next/link";
import {
  ActionLink,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import type { PortfolioProject } from "@/types";

export interface ProjectCardProps {
  readonly project: PortfolioProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const visibleTags = project.technologyTags.slice(0, 4);
  const remainingCount = project.technologyTags.length - visibleTags.length;

  return (
    <Card
      variant="interactive"
      className="group flex h-full flex-col overflow-hidden"
    >
      <Link
        href={project.canonicalPath}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={project.thumbnail.src}
          alt={project.thumbnail.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/75 via-surface-dark/15 to-transparent"
        />
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          <Badge variant="warning">{project.demonstrationLabel}</Badge>
        </div>
        <div className="absolute bottom-3 left-3">
          <Badge variant="dark-tech">{project.categoryLabel}</Badge>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <CardHeader className="space-y-2.5 pb-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {project.representativeEnvironment}
            </p>
            <CardTitle className="leading-snug">
              <Link
                href={project.canonicalPath}
                className="transition-enterprise hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {project.title}
              </Link>
            </CardTitle>
            <CardDescription>{project.summary}</CardDescription>
          </CardHeader>

          <CardContent className="pb-5">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Technology Stack
            </p>
            <ul
              aria-label={`${project.title} technologies`}
              className="flex flex-wrap gap-1.5"
            >
              {visibleTags.map((tag) => (
                <li key={tag}>
                  <Badge variant="tech" className="text-[10px]">
                    {tag}
                  </Badge>
                </li>
              ))}
              {remainingCount > 0 ? (
                <li>
                  <Badge variant="outline" className="text-[10px]">
                    +{remainingCount} more
                  </Badge>
                </li>
              ) : null}
            </ul>
          </CardContent>
        </div>

        <CardFooter className="border-t border-border/70 pt-4">
          <ActionLink href={project.canonicalPath} withArrow size="sm">
            Inspect Architecture Demo
          </ActionLink>
        </CardFooter>
      </div>
    </Card>
  );
}
