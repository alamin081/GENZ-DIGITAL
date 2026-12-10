"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export const BRAND_LOGO_ASSETS = {
  full: {
    light: {
      src: "/images/brand/genz-digital-logo.webp",
      width: 1024,
      height: 177,
      alt: "GENZ DIGITAL",
    },
    dark: {
      src: "/images/brand/genz-digital-logo-dark.png",
      width: 1017,
      height: 217,
      alt: "GENZ DIGITAL",
    },
  },
  mark: {
    light: {
      src: "/images/brand/genz-digital-mark.png",
      width: 1024,
      height: 1024,
      alt: "GENZ DIGITAL brand icon",
    },
    dark: {
      src: "/images/brand/genz-digital-mark-dark.png",
      width: 1024,
      height: 1024,
      alt: "GENZ DIGITAL brand icon",
    },
    universal: {
      src: "/images/brand/genz-digital-mark-universal.png",
      width: 1024,
      height: 1024,
      alt: "GENZ DIGITAL universal brand icon",
    },
  },
} as const;

export type LogoSurfaceTone =
  | "light"
  | "dark"
  | "colored-dark"
  | "colored-light"
  | "colored-mixed";

type ResolvedAssetTone = "light" | "dark";

export interface BrandLogoProps {
  /**
   * Background-adaptive logo variant:
   * - "light": Original green/red/navy logo for white, porcelain, or light-gradient surfaces.
   * - "dark": Dark-mode logo (navy transformed to crisp white; original green & red preserved) for obsidian, black, navy, or dark-gradient surfaces.
   * - "universal": Light-surface padded universal icon (for layout="mark") ensuring clarity on green, grey, or busy backgrounds.
   * - "auto": Smart background-adaptive switching that inspects the rendered ancestor backdrop (light, dark, solid color, or gradient) and selects the optimal PNG variant & contrast profile.
   */
  readonly variant?: "light" | "dark" | "auto" | "universal";
  /** "full" displays the horizontal brand logo; "mark" displays the square brand icon. */
  readonly layout?: "full" | "mark";
  readonly size?: "sm" | "default" | "lg";
  readonly priority?: boolean;
  /** Enables the scoped GENZ DIGITAL logo visibility, glow, and light-sweep animations (default: true). */
  readonly animated?: boolean;
  readonly className?: string;
}

interface RgbaColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

interface BackdropAnalysis {
  surface: LogoSurfaceTone;
  recommendedAsset: ResolvedAssetTone;
  observedElement: HTMLElement | null;
}

const fullSizeClasses = {
  sm: "h-6 sm:h-7 w-auto",
  default: "h-6 min-[360px]:h-7 sm:h-8 lg:h-9 w-auto",
  lg: "h-9 sm:h-11 w-auto",
} as const;

const markSizeClasses = {
  sm: "size-8 sm:size-9",
  default: "size-10",
  lg: "size-14",
} as const;

let cachedCanvasCtx: CanvasRenderingContext2D | null | undefined;

function getColorResolverCtx(): CanvasRenderingContext2D | null {
  if (cachedCanvasCtx !== undefined) {
    return cachedCanvasCtx;
  }
  if (typeof document === "undefined") {
    return null;
  }
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  cachedCanvasCtx = canvas.getContext("2d", { willReadFrequently: true });
  return cachedCanvasCtx;
}

function parseCssColor(colorValue: string): RgbaColor | null {
  const trimmed = colorValue.trim();
  if (!trimmed || trimmed === "transparent" || trimmed === "none") {
    return null;
  }

  const ctx = getColorResolverCtx();
  if (!ctx) {
    return null;
  }

  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = "rgba(0, 0, 0, 0)";
  ctx.fillStyle = trimmed;
  ctx.fillRect(0, 0, 1, 1);
  const pixel = ctx.getImageData(0, 0, 1, 1).data;
  const r = pixel[0] ?? 0;
  const g = pixel[1] ?? 0;
  const b = pixel[2] ?? 0;
  const a = (pixel[3] ?? 0) / 255;

  if (a < 0.01) {
    return null;
  }

  return { r, g, b, a };
}

function srgbChannelToLinear(channel: number): number {
  const normalized = channel / 255;
  return normalized <= 0.03928
    ? normalized / 12.92
    : Math.pow((normalized + 0.055) / 1.055, 2.4);
}

function getRelativeLuminance({ r, g, b }: RgbaColor): number {
  return (
    0.2126 * srgbChannelToLinear(r) +
    0.7152 * srgbChannelToLinear(g) +
    0.0722 * srgbChannelToLinear(b)
  );
}

function getChroma({ r, g, b }: RgbaColor): number {
  return (Math.max(r, g, b) - Math.min(r, g, b)) / 255;
}

function getHueDegrees({ r, g, b }: RgbaColor): number | null {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  if (delta < 0.08) {
    return null;
  }

  let hue = 0;
  if (max === rn) {
    hue = ((gn - bn) / delta) % 6;
  } else if (max === gn) {
    hue = (bn - rn) / delta + 2;
  } else {
    hue = (rn - gn) / delta + 4;
  }

  const degrees = hue * 60;
  return degrees < 0 ? degrees + 360 : degrees;
}

function getCircularHueSpread(hues: readonly number[]): number {
  if (hues.length < 2) {
    return 0;
  }
  const sorted = [...hues].sort((a, b) => a - b);
  let maxGap = 0;
  for (let i = 0; i < sorted.length; i += 1) {
    const current = sorted[i]!;
    const next =
      i + 1 < sorted.length ? sorted[i + 1]! : sorted[0]! + 360;
    maxGap = Math.max(maxGap, next - current);
  }
  return Math.max(0, 360 - maxGap);
}

function extractGradientColorStops(backgroundImage: string): RgbaColor[] {
  const matches = backgroundImage.match(
    /(?:rgba?|hsla?|oklch|oklab|lab|lch|color)\([^)]*\)|#[0-9a-fA-F]{3,8}\b/g,
  );
  if (!matches) {
    return [];
  }

  const parsed: RgbaColor[] = [];
  for (const token of matches) {
    const color = parseCssColor(token);
    if (color && color.a >= 0.15) {
      parsed.push(color);
    }
  }
  return parsed;
}

function classifySolidColor(color: RgbaColor): {
  surface: LogoSurfaceTone;
  recommendedAsset: ResolvedAssetTone;
} {
  const luminance = getRelativeLuminance(color);
  const chroma = getChroma(color);

  if (chroma >= 0.2) {
    if (luminance < 0.38) {
      return { surface: "colored-dark", recommendedAsset: "dark" };
    }
    if (luminance >= 0.58) {
      return { surface: "colored-light", recommendedAsset: "light" };
    }
    return { surface: "colored-mixed", recommendedAsset: "dark" };
  }

  if (luminance < 0.28) {
    return { surface: "dark", recommendedAsset: "dark" };
  }
  if (luminance >= 0.62) {
    return { surface: "light", recommendedAsset: "light" };
  }
  return { surface: "colored-mixed", recommendedAsset: "dark" };
}

function classifyGradientStops(stops: readonly RgbaColor[]): {
  surface: LogoSurfaceTone;
  recommendedAsset: ResolvedAssetTone;
} {
  const luminances = stops.map(getRelativeLuminance);
  const avgLuminance =
    luminances.reduce((sum, value) => sum + value, 0) / luminances.length;
  const minLuminance = Math.min(...luminances);
  const maxLuminance = Math.max(...luminances);

  const chromaticHues = stops
    .map(getHueDegrees)
    .filter((hue): hue is number => hue !== null);
  const hueSpread = getCircularHueSpread(chromaticHues);

  if (hueSpread >= 90) {
    return {
      surface: "colored-mixed",
      recommendedAsset: avgLuminance >= 0.68 ? "light" : "dark",
    };
  }

  if (avgLuminance >= 0.62 && minLuminance >= 0.38) {
    return { surface: "colored-light", recommendedAsset: "light" };
  }

  if (avgLuminance < 0.36) {
    return { surface: "colored-dark", recommendedAsset: "dark" };
  }

  if (maxLuminance - minLuminance >= 0.35) {
    return { surface: "colored-mixed", recommendedAsset: "dark" };
  }

  return { surface: "colored-mixed", recommendedAsset: "dark" };
}

function detectBackdropSurface(element: HTMLElement): BackdropAnalysis {
  let node: HTMLElement | null = element.parentElement;

  while (node) {
    const computed = window.getComputedStyle(node);

    if (
      computed.backgroundImage &&
      computed.backgroundImage !== "none" &&
      computed.backgroundImage.includes("gradient(")
    ) {
      const stops = extractGradientColorStops(computed.backgroundImage);
      if (stops.length > 0) {
        const result = classifyGradientStops(stops);
        return {
          ...result,
          observedElement: node,
        };
      }
    }

    const bgColor = parseCssColor(computed.backgroundColor);
    if (bgColor && bgColor.a >= 0.15) {
      const result = classifySolidColor(bgColor);
      return {
        ...result,
        observedElement: node,
      };
    }

    node = node.parentElement;
  }

  const isDarkRoot = document.documentElement.classList.contains("dark");
  return {
    surface: isDarkRoot ? "dark" : "light",
    recommendedAsset: isDarkRoot ? "dark" : "light",
    observedElement: document.body,
  };
}

export function BrandLogo({
  variant = "light",
  layout = "full",
  size = "default",
  priority = false,
  animated = true,
  className,
}: BrandLogoProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  const defaultTone: ResolvedAssetTone = variant === "dark" ? "dark" : "light";
  const defaultSurface: LogoSurfaceTone =
    variant === "dark" ? "dark" : "light";

  const [detectedTone, setDetectedTone] =
    useState<ResolvedAssetTone>(defaultTone);
  const [detectedSurface, setDetectedSurface] =
    useState<LogoSurfaceTone>(defaultSurface);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    let observedBackdrop: HTMLElement | null = null;
    let rafId: number | null = null;

    const evaluateBackdrop = () => {
      const analysis = detectBackdropSurface(container);
      observedBackdrop = analysis.observedElement;

      if (variant === "auto") {
        setDetectedTone((prev) =>
          prev === analysis.recommendedAsset
            ? prev
            : analysis.recommendedAsset,
        );
        setDetectedSurface((prev) =>
          prev === analysis.surface ? prev : analysis.surface,
        );
        return;
      }

      const explicitTone: ResolvedAssetTone =
        variant === "dark" ? "dark" : "light";
      setDetectedTone(explicitTone);

      // Preserve explicit variant while upgrading surface contrast on chromatic/gradient backdrops
      const isChromaticOrMixed =
        analysis.surface === "colored-dark" ||
        analysis.surface === "colored-light" ||
        analysis.surface === "colored-mixed";

      const resolvedSurface: LogoSurfaceTone = isChromaticOrMixed
        ? analysis.surface
        : explicitTone;

      setDetectedSurface((prev) =>
        prev === resolvedSurface ? prev : resolvedSurface,
      );
    };

    const scheduleEvaluation = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      rafId = window.requestAnimationFrame(evaluateBackdrop);
    };

    evaluateBackdrop();

    const observer = new MutationObserver(scheduleEvaluation);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style", "data-theme"],
    });

    if (observedBackdrop && observedBackdrop !== document.documentElement) {
      observer.observe(observedBackdrop, {
        attributes: true,
        attributeFilter: ["class", "style"],
      });
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    mediaQuery.addEventListener("change", scheduleEvaluation);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      observer.disconnect();
      mediaQuery.removeEventListener("change", scheduleEvaluation);
    };
  }, [variant]);

  const imageClass =
    layout === "full" ? fullSizeClasses[size] : markSizeClasses[size];
  const sizes =
    layout === "full"
      ? "(max-width: 640px) 150px, 210px"
      : "(max-width: 640px) 40px, 64px";
  const loading = priority ? "eager" : "lazy";

  const asset =
    variant === "universal" && layout === "mark"
      ? BRAND_LOGO_ASSETS.mark.universal
      : detectedTone === "dark"
        ? BRAND_LOGO_ASSETS[layout].dark
        : BRAND_LOGO_ASSETS[layout].light;

  const maskStyle = {
    WebkitMaskImage: `url("${asset.src}")`,
    maskImage: `url("${asset.src}")`,
  };

  return (
    <span
      ref={containerRef}
      data-logo-surface={detectedSurface}
      data-logo-variant={
        variant === "universal" && layout === "mark"
          ? "universal"
          : detectedTone
      }
      className={cn(
        animated
          ? "genz-brand-logo"
          : "inline-flex shrink-0 items-center justify-center bg-transparent",
        className,
      )}
    >
      <Image
        src={asset.src}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        loading={loading}
        sizes={sizes}
        className={cn(
          animated
            ? "genz-brand-logo-img"
            : "block shrink-0 object-contain select-none",
          imageClass,
        )}
      />
      {animated ? (
        <span
          aria-hidden="true"
          className="genz-brand-logo-sweep"
          style={maskStyle}
        />
      ) : null}
    </span>
  );
}
