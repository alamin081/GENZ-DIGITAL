import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Container, type ContainerProps } from "./container";

const sectionVariants = cva("relative overflow-x-clip", {
  variants: {
    surface: {
      canvas: "bg-background text-foreground",
      subtle: "bg-surface-subtle text-foreground",
      "brand-tint": "bg-brand-tint text-foreground",
      dark: "bg-surface-dark text-surface-dark-foreground",
      "dark-elevated": "bg-surface-dark-elevated text-surface-dark-foreground",
    },
    spacing: {
      none: "py-0",
      compact: "py-12 md:py-16",
      default: "py-16 md:py-24",
      spacious: "py-20 md:py-28 lg:py-32",
    },
    bordered: {
      none: "",
      top: "border-t",
      bottom: "border-b",
      both: "border-y",
    },
  },
  defaultVariants: {
    surface: "canvas",
    spacing: "default",
    bordered: "none",
  },
});

export interface SectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sectionVariants> {
  readonly containerSize?: ContainerProps["size"];
  readonly pattern?: "none" | "grid" | "radial" | "grid-radial";
  readonly contained?: boolean;
}

export function Section({
  surface = "canvas",
  spacing = "default",
  bordered = "none",
  containerSize = "default",
  pattern = "none",
  contained = true,
  className,
  children,
  ...props
}: SectionProps) {
  const isDark = surface === "dark" || surface === "dark-elevated";
  const borderColorClass =
    bordered !== "none"
      ? isDark
        ? "border-surface-dark-border"
        : "border-border"
      : "";

  const patternOverlay =
    pattern === "none" ? null : (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0",
          (pattern === "grid" || pattern === "grid-radial") &&
            (isDark ? "bg-grid-dark" : "bg-grid-light"),
          (pattern === "radial" || pattern === "grid-radial") &&
            (isDark ? "bg-radial-brand-dark" : "bg-radial-brand-light"),
        )}
      />
    );

  return (
    <section
      data-slot="section"
      className={cn(
        sectionVariants({ surface, spacing, bordered }),
        borderColorClass,
        className,
      )}
      {...props}
    >
      {patternOverlay}
      {contained ? (
        <Container size={containerSize} className="relative">
          {children}
        </Container>
      ) : (
        <div className="relative">{children}</div>
      )}
    </section>
  );
}

export { sectionVariants };
