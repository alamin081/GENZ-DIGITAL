import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge, Button, Section } from "@/components/ui";

export interface PagePlaceholderProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly routePath: string;
}

/**
 * Lightweight architectural placeholder used while establishing routes and
 * static generation. Replaced with full domain sections in subsequent steps.
 */
export function PagePlaceholder({
  eyebrow,
  title,
  description,
  routePath,
}: PagePlaceholderProps) {
  return (
    <Section surface="subtle" spacing="spacious" pattern="grid-radial">
      <div className="max-w-2xl space-y-5">
        <Badge variant="brand">{eyebrow}</Badge>
        <h1 className="text-display-xl text-foreground">{title}</h1>
        <p className="text-body-lg text-muted-foreground">{description}</p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Badge variant="tech">Route: {routePath}</Badge>
          <Badge variant="success">SSG Prerendered</Badge>
        </div>
        <div className="pt-3">
          <Button asChild variant="outline" size="sm">
            <Link href="/">
              <ArrowLeft aria-hidden="true" />
              Back to Overview
            </Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
