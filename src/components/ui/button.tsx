import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-enterprise cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-enterprise-xs hover:bg-primary/92 active:translate-y-px",
        brand:
          "bg-brand text-brand-foreground shadow-enterprise-xs hover:bg-brand-cobalt-hover active:translate-y-px",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        outline:
          "border border-border-strong bg-card text-foreground shadow-enterprise-xs hover:border-foreground/30 hover:bg-surface-subtle",
        ghost: "text-foreground hover:bg-secondary/80",
        dark: "bg-surface-dark-foreground text-surface-dark shadow-enterprise-xs hover:bg-white/90 focus-visible:ring-offset-surface-dark",
        "outline-dark":
          "border border-surface-dark-border bg-transparent text-surface-dark-foreground hover:border-white/35 hover:bg-white/6 focus-visible:ring-offset-surface-dark",
        destructive:
          "bg-destructive text-destructive-foreground shadow-enterprise-xs hover:bg-destructive/90",
        link: "h-auto p-0 text-brand underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 rounded-md px-3.5 text-xs",
        default: "h-10 px-4 py-2",
        lg: "h-11 rounded-md px-6 text-sm",
        xl: "h-12 rounded-md px-7 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  readonly asChild?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { buttonVariants };
