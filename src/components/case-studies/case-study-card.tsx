import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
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
import type { CaseStudyDetail } from "@/types";

export interface CaseStudyCardProps {
  readonly study: CaseStudyDetail;
}

export function CaseStudyCard({ study }: CaseStudyCardProps) {
  const isDemo = study.publicationStatus === "hypothetical-demonstration";

  return (
    <Card
      variant="interactive"
      className="group flex h-full flex-col overflow-hidden"
    >
      <Link
        href={study.canonicalPath}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Image
          src={study.heroImage.src}
          alt={study.heroImage.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/80 via-surface-dark/20 to-transparent"
        />
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          <Badge variant={isDemo ? "warning" : "success"}>
            {study.statusBadgeLabel}
          </Badge>
        </div>
        <div className="absolute bottom-3 left-3">
          <Badge variant="dark-tech">{study.projectTypeLabel}</Badge>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <CardHeader className="space-y-2.5 pb-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {study.industry}
            </p>
            <CardTitle className="leading-snug">
              <Link
                href={study.canonicalPath}
                className="transition-enterprise hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {study.title}
              </Link>
            </CardTitle>
            <CardDescription>{study.summary}</CardDescription>
          </CardHeader>

          <CardContent className="pb-5">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Architecture Scope
            </p>
            <ul className="space-y-1.5">
              {study.overview.scopeSummary.slice(0, 3).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-foreground/85"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 size-3.5 shrink-0 text-accent-emerald"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </div>

        <CardFooter className="border-t border-border/70 pt-4">
          <ActionLink href={study.canonicalPath} withArrow size="sm">
            Read Technical Case Study
          </ActionLink>
        </CardFooter>
      </div>
    </Card>
  );
}
