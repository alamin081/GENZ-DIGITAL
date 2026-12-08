import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const cardVariants = cva("rounded-lg border transition-enterprise", {
  variants: {
    variant: {
      default: "border-border bg-card text-card-foreground shadow-enterprise-xs",
      elevated: "border-border bg-card text-card-foreground shadow-enterprise-md",
      interactive:
        "border-border bg-card text-card-foreground shadow-enterprise-xs hover-lift hover:border-brand/35 hover:shadow-enterprise-md",
      subtle: "border-border/80 bg-surface-subtle text-foreground",
      dark: "border-surface-dark-border bg-surface-dark-elevated text-surface-dark-foreground",
      "dark-interactive":
        "border-surface-dark-border bg-surface-dark-elevated text-surface-dark-foreground hover-lift hover:border-accent-cyan-bright/40 hover:bg-surface-dark-elevated/90",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export function Card({ className, variant, ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      className={cn(cardVariants({ variant }), className)}
      {...props}
    />
  );
}

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card-header"
      className={cn("flex flex-col gap-2 p-6", className)}
      {...props}
    />
  );
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      data-slot="card-title"
      className={cn("text-heading-sm leading-snug", className)}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="card-description"
      className={cn("text-body-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card-content"
      className={cn("p-6 pt-0", className)}
      {...props}
    />
  );
}

export function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center p-6 pt-0", className)}
      {...props}
    />
  );
}

const panelVariants = cva("rounded-lg border p-6 sm:p-8", {
  variants: {
    variant: {
      default: "border-border bg-card shadow-enterprise-xs",
      subtle: "border-border bg-surface-subtle",
      accent: "border-brand/20 bg-brand-tint",
      dark: "border-surface-dark-border bg-surface-dark-elevated text-surface-dark-foreground",
    },
  },
  defaultVariants: {
    variant: "subtle",
  },
});

export interface PanelProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof panelVariants> {}

/**
 * Architectural panel for technical specs, SLA metrics, architecture callouts,
 * and structured enterprise summaries.
 */
export function Panel({ className, variant, ...props }: PanelProps) {
  return (
    <div
      data-slot="panel"
      className={cn(panelVariants({ variant }), className)}
      {...props}
    />
  );
}

export { cardVariants, panelVariants };
