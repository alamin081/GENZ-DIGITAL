import Image from "next/image";
import { cn } from "@/lib/utils";

export const BRAND_LOGO_ASSETS = {
  full: {
    src: "/images/brand/genz-digital-logo.png",
    width: 1017,
    height: 217,
    alt: "GENZ DIGITAL",
  },
  mark: {
    src: "/images/brand/genz-digital-mark.png",
    width: 1024,
    height: 1024,
    alt: "GENZ DIGITAL brand mark",
  },
} as const;

export interface BrandLogoProps {
  /** "light" renders natively on light surfaces; "dark" mounts the unchanged full-color logo on a crisp porcelain plate for contrast on dark backgrounds. */
  readonly variant?: "light" | "dark";
  /** "full" displays the official horizontal logo; "mark" displays the official square brand emblem. */
  readonly layout?: "full" | "mark";
  readonly size?: "sm" | "default" | "lg";
  readonly priority?: boolean;
  readonly className?: string;
}

const fullSizeClasses = {
  sm: "h-7 sm:h-8 w-auto",
  default: "h-8 sm:h-9 w-auto",
  lg: "h-10 sm:h-12 w-auto",
} as const;

const markSizeClasses = {
  sm: "size-8",
  default: "size-10",
  lg: "size-14",
} as const;

const platePaddingClasses = {
  sm: "px-2.5 py-1.5",
  default: "px-3.5 py-2",
  lg: "px-4 py-2.5",
} as const;

export function BrandLogo({
  variant = "light",
  layout = "full",
  size = "default",
  priority = false,
  className,
}: BrandLogoProps) {
  const asset = BRAND_LOGO_ASSETS[layout];
  const imageClass =
    layout === "full" ? fullSizeClasses[size] : markSizeClasses[size];

  const imageElement = (
    <Image
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      loading={priority ? "eager" : "lazy"}
      sizes={
        layout === "full"
          ? "(max-width: 640px) 150px, 225px"
          : "(max-width: 640px) 40px, 64px"
      }
      className={cn("block shrink-0 object-contain select-none", imageClass)}
    />
  );

  if (variant === "dark") {
    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center rounded-lg bg-white shadow-enterprise-xs ring-1 ring-white/15",
          platePaddingClasses[size],
          className,
        )}
      >
        {imageElement}
      </span>
    );
  }

  return (
    <span className={cn("inline-flex shrink-0 items-center", className)}>
      {imageElement}
    </span>
  );
}
