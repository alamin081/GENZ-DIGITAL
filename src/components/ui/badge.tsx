import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-enterprise",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        brand: "border-brand-border bg-brand text-brand-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline: "border-border text-foreground bg-card",
        tech: "rounded-sm border-border bg-surface-subtle font-mono text-[11px] uppercase tracking-wider text-muted-foreground",
        success:
          "border-status-success/25 bg-status-success-subtle text-status-success",
        warning:
          "border-status-warning/25 bg-status-warning-subtle text-status-warning",
        info: "border-status-info/25 bg-status-info-subtle text-status-info",
        dark: "border-surface-dark-border bg-white/6 text-surface-dark-foreground",
        "dark-tech":
          "rounded-sm border-surface-dark-border bg-white/5 font-mono text-[11px] uppercase tracking-wider text-accent-cyan-bright",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { badgeVariants };
