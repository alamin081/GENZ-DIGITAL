import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  readonly eyebrow?: string;
  readonly title: string;
  readonly description?: string;
  readonly align?: "left" | "center";
  readonly inverted?: boolean;
  readonly headingAs?: "h1" | "h2" | "h3";
  readonly action?: ReactNode;
  readonly className?: string;
  readonly titleId?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  inverted = false,
  headingAs: Heading = "h2",
  action,
  className,
  titleId,
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        isCentered
          ? "mx-auto max-w-3xl items-center text-center"
          : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("space-y-3", isCentered ? "max-w-3xl" : "max-w-2xl")}>
        {eyebrow ? (
          <p
            className={cn(
              "text-eyebrow",
              inverted ? "text-accent-cyan-bright" : "text-brand",
            )}
          >
            {eyebrow}
          </p>
        ) : null}

        <Heading
          id={titleId}
          className={cn(
            Heading === "h1" ? "text-display-xl" : "text-heading-lg",
            "text-balance",
            inverted ? "text-surface-dark-foreground" : "text-foreground",
          )}
        >
          {title}
        </Heading>

        {description ? (
          <p
            className={cn(
              "text-body-lg text-pretty",
              inverted ? "text-surface-dark-muted" : "text-muted-foreground",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
