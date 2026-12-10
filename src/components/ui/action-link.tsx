import Link, { type LinkProps } from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const actionLinkVariants = cva(
  "group inline-flex items-center gap-1.5 font-medium transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xs",
  {
    variants: {
      variant: {
        brand: "text-brand-deep hover:text-foreground",
        primary: "text-foreground hover:text-brand-deep",
        muted: "text-muted-foreground hover:text-foreground",
        inverted:
          "text-surface-dark-foreground hover:text-brand focus-visible:ring-offset-surface-dark",
        inline:
          "text-brand-deep underline decoration-brand-deep/35 underline-offset-4 hover:decoration-brand-deep",
      },
      size: {
        sm: "text-xs",
        default: "text-sm",
        lg: "text-base",
      },
    },
    defaultVariants: {
      variant: "brand",
      size: "default",
    },
  },
);

export interface ActionLinkProps
  extends LinkProps,
    VariantProps<typeof actionLinkVariants> {
  readonly children: ReactNode;
  readonly className?: string;
  readonly withArrow?: boolean;
  readonly external?: boolean;
}

export function ActionLink({
  href,
  children,
  variant,
  size,
  withArrow = false,
  external = false,
  className,
  ...props
}: ActionLinkProps) {
  const icon = external ? (
    <ArrowUpRight
      aria-hidden="true"
      className="size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    />
  ) : withArrow ? (
    <ArrowRight
      aria-hidden="true"
      className="size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
    />
  ) : null;

  if (external && typeof href === "string") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(actionLinkVariants({ variant, size, className }))}
      >
        <span>{children}</span>
        {icon}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={cn(actionLinkVariants({ variant, size, className }))}
      {...props}
    >
      <span>{children}</span>
      {icon}
    </Link>
  );
}

export { actionLinkVariants };
