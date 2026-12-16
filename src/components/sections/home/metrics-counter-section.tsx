"use client";

import { useEffect, useRef, useState } from "react";
import { companyDeliveryMetrics } from "@/config/metrics";

const COUNTER_METRICS = companyDeliveryMetrics;

const ANIMATION_DURATION_MS = 1200;

export function MetricsCounterSection() {
  const barRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState<readonly number[]>(() =>
    COUNTER_METRICS.map((item) => item.target),
  );
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar || hasAnimatedRef.current) return;

    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let rafId = 0;

    const runCountUp = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / ANIMATION_DURATION_MS);
        const eased = 1 - Math.pow(1 - progress, 3);

        setCounts(
          COUNTER_METRICS.map((item) => Math.round(item.target * eased)),
        );

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };

      setCounts(COUNTER_METRICS.map(() => 0));
      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            runCountUp();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(bar);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-label="Company delivery milestones"
      className="metric-dock-bar mt-16 sm:mt-20 lg:mt-24"
    >
      {COUNTER_METRICS.map((metric, index) => {
        const value = counts[index] ?? metric.target;

        return (
          <div key={metric.id} className="metric-dock-cell">
            <p className="metric-dock-value">
              {value}
              {metric.suffix}
            </p>
            <p className="metric-dock-label">{metric.label}</p>
          </div>
        );
      })}
    </div>
  );
}
