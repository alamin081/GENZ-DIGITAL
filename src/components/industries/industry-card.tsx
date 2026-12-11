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
import type { IndustryDetailContent } from "@/types";
import { IndustryIcon } from "./industry-icon";

export interface IndustryCardProps {
  readonly industry: IndustryDetailContent;
}

export function IndustryCard({ industry }: IndustryCardProps) {
  return (
    <Card
      variant="interactive"
      className="group flex flex-col justify-between overflow-hidden"
    >
      <div>
        <Link
          href={industry.canonicalPath}
          tabIndex={-1}
          aria-hidden="true"
          className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-dark"
        >
          <Image
            src={industry.hero.visual.src}
            alt={industry.hero.visual.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/75 via-surface-dark/15 to-transparent"
          />
          <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2">
            <span className="inline-flex size-9 items-center justify-center rounded-md border border-white/15 bg-surface-dark/80 text-accent-cyan-bright backdrop-blur-xs transition-enterprise group-hover:bg-brand group-hover:text-white">
              <IndustryIcon name={industry.icon} className="size-4" />
            </span>
            <Badge variant="dark-tech">
              {industry.solutions.items.length} Solutions
            </Badge>
          </div>
        </Link>

        <CardHeader className="space-y-2.5 pb-4">
          <CardTitle>
            <Link
              href={industry.canonicalPath}
              className="transition-enterprise hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {industry.name}
            </Link>
          </CardTitle>

          <CardDescription className="line-clamp-3">
            {industry.cardSummary}
          </CardDescription>
        </CardHeader>

        <CardContent className="pb-5">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Key Solution Focus
          </p>
          <ul className="space-y-1.5">
            {industry.solutionHighlights.slice(0, 4).map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 text-xs text-foreground/85"
              >
                <Check
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0 text-accent-emerald"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </div>

      <CardFooter className="border-t border-border/70 pt-4">
        <ActionLink href={industry.canonicalPath} withArrow size="sm">
          Explore {industry.shortName} Solutions
        </ActionLink>
      </CardFooter>
    </Card>
  );
}
