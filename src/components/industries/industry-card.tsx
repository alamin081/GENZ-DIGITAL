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
      className="group flex flex-col justify-between"
    >
      <div>
        <CardHeader className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-brand-tint text-brand transition-enterprise group-hover:border-brand/30 group-hover:bg-brand group-hover:text-brand-foreground">
              <IndustryIcon name={industry.icon} className="size-5" />
            </span>
            <Badge variant="tech">
              {industry.solutions.items.length} Core Solutions
            </Badge>
          </div>

          <CardTitle>
            <Link
              href={industry.canonicalPath}
              className="transition-enterprise hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {industry.name}
            </Link>
          </CardTitle>

          <CardDescription>{industry.cardSummary}</CardDescription>
        </CardHeader>

        <CardContent className="pb-5">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Key Solution Focus
          </p>
          <ul className="space-y-1.5">
            {industry.solutionHighlights.map((highlight) => (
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
