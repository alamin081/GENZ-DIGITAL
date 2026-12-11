"use client";

import { useEffect, useRef, useState } from "react";
import {
  CalendarCheck2,
  FolderKanban,
  Smile,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui";

interface CounterMetricItem {
  readonly id: string;
  readonly target: number;
  readonly suffix: string;
  readonly label: string;
  readonly icon: LucideIcon;
}

const COUNTER_METRICS: readonly CounterMetricItem[] = [
  {
    id: "happy-clients",
    target: 2000,
    suffix: "+",
    label: "Happy Clients",
    icon: Smile,
  },
  {
    id: "years-in-business",
    target: 10,
    suffix: "+",
    label: "Years in Business",
    icon: CalendarCheck2,
  },
  {
    id: "projects",
    target: 1500,
    suffix: "+",
    label: "Projects",
    icon: FolderKanban,
  },
  {
    id: "team-members",
    target: 125,
    suffix: "+",
    label: "Team Members",
    icon: UsersRound,
  },
] as const;

const ANIMATION_DURATION_MS = 1400;

export function MetricsCounterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [counts, setCounts] = useState<readonly number[]>(() =>
    COUNTER_METRICS.map((item) => item.target),
  );
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || hasAnimatedRef.current) return;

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
        // Smooth easeOutCubic deceleration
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

    observer.observe(section);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Company delivery milestones"
      className="border-b border-border bg-background py-16 sm:py-20"
    >
      <Container>
        {/* Top Centered Primary Accent Divider */}
        <div aria-hidden="true" className="mb-10 flex justify-center sm:mb-12">
          <span className="h-1 w-14 rounded-full bg-brand-deep" />
        </div>

        {/* 4-Column Framed Counter Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COUNTER_METRICS.map((metric, index) => {
            const Icon = metric.icon;
            const value = counts[index] ?? metric.target;

            return (
              <div key={metric.id} className="metric-frame">
                <div className="metric-inner">
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="size-8 text-brand-deep"
                  />

                  <p className="mt-4 font-heading text-4xl font-bold tracking-tight text-brand-deep tabular-nums sm:text-[42px]">
                    {value}
                    {metric.suffix}
                  </p>

                  <p className="mt-2 text-xs font-semibold tracking-[0.08em] text-brand-deep uppercase">
                    {metric.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
