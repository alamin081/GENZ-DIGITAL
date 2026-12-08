import * as React from "react";
import { cn } from "@/lib/utils";

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  readonly orientation?: "horizontal" | "vertical";
  readonly decorative?: boolean;
  readonly tone?: "default" | "subtle" | "dark";
}

export function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  tone = "default",
  ...props
}: SeparatorProps) {
  return (
    <div
      role={decorative ? "none" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      data-slot="separator"
      className={cn(
        "shrink-0",
        tone === "default" && "bg-border",
        tone === "subtle" && "bg-border/60",
        tone === "dark" && "bg-surface-dark-border",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        className,
      )}
      {...props}
    />
  );
}
