"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface RevealOnScrollProps {
  readonly children: ReactNode;
  readonly className?: string;
  /** Optional stagger delay in milliseconds (kept subtle, e.g. 0-180ms). */
  readonly delayMs?: number;
}

/**
 * Lightweight IntersectionObserver scroll-reveal boundary.
 *
 * SSR & No-JS Safe:
 * - Renders fully visible (`data-reveal-state="visible"`) in initial SSR HTML so
 *   crawlers, slow connections, and JS-disabled browsers never see hidden content.
 * - After hydration, only elements currently positioned below the viewport opt
 *   into a gentle GPU-composited entrance transition (`opacity` + `translate3d`).
 * - Respects `prefers-reduced-motion: reduce` and disconnects immediately once revealed.
 */
export function RevealOnScroll({
  children,
  className,
  delayMs = 0,
}: RevealOnScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"visible" | "pending">("visible");

  useEffect(() => {
    const element = containerRef.current;
    if (!element) {
      return;
    }

    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const rect = element.getBoundingClientRect();
    const isBelowFold = rect.top > window.innerHeight * 0.96;

    if (!isBelowFold) {
      return;
    }

    let revealed = false;

    const reveal = () => {
      if (revealed) {
        return;
      }
      revealed = true;
      setState("visible");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            reveal();
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -24px 0px",
      },
    );

    const rafId = window.requestAnimationFrame(() => {
      if (!revealed) {
        setState("pending");
        observer.observe(element);
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-reveal-state={state}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={cn("genz-reveal", className)}
    >
      {children}
    </div>
  );
}
