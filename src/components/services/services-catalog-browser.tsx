"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronDown } from "lucide-react";
import { DivisionPremiumIcon } from "@/components/sections/home/division-premium-icon";
import { cn } from "@/lib/utils";
import type { ServiceDivisionCatalog, ServiceSlug } from "@/types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface ServicesCatalogBrowserProps {
  readonly divisions: readonly ServiceDivisionCatalog[];
}

const INITIAL_VISIBLE_SERVICES = 3;

export function ServicesCatalogBrowser({
  divisions,
}: ServicesCatalogBrowserProps) {
  const catalogRef = useRef<HTMLDivElement>(null);
  const [activeDivision, setActiveDivision] = useState<"all" | ServiceSlug>(
    "all",
  );
  const [expandedDivisions, setExpandedDivisions] = useState<
    Readonly<Record<string, boolean>>
  >({});
  const [highlightedService, setHighlightedService] = useState<string | null>(
    null,
  );

  useEffect(() => {
    let scrollTimer: number | undefined;
    let highlightTimer: number | undefined;

    const focusHashTarget = () => {
      const rawHash = window.location.hash.replace(/^#/, "");
      if (!rawHash) return;

      if (rawHash.startsWith("service-")) {
        const targetSlug = rawHash.slice("service-".length);
        const ownerDivision = divisions.find((div) =>
          div.services.some((svc) => svc.slug === targetSlug),
        );
        if (!ownerDivision) return;

        setActiveDivision("all");
        setExpandedDivisions((prev) =>
          prev[ownerDivision.slug]
            ? prev
            : { ...prev, [ownerDivision.slug]: true },
        );
        setHighlightedService(targetSlug);

        window.clearTimeout(scrollTimer);
        window.clearTimeout(highlightTimer);

        scrollTimer = window.setTimeout(() => {
          const el = document.getElementById(rawHash);
          el?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 80);

        highlightTimer = window.setTimeout(() => {
          setHighlightedService((current) =>
            current === targetSlug ? null : current,
          );
        }, 2600);
        return;
      }

      const matchingDivision = divisions.find((div) => div.slug === rawHash);
      if (matchingDivision) {
        setActiveDivision("all");
        window.clearTimeout(scrollTimer);
        scrollTimer = window.setTimeout(() => {
          const el = document.getElementById(rawHash);
          el?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      }
    };

    focusHashTarget();
    window.addEventListener("hashchange", focusHashTarget);

    return () => {
      window.removeEventListener("hashchange", focusHashTarget);
      window.clearTimeout(scrollTimer);
      window.clearTimeout(highlightTimer);
    };
  }, [divisions]);

  const toggleDivisionExpand = (slug: ServiceSlug) => {
    setExpandedDivisions((prev) => ({
      ...prev,
      [slug]: !prev[slug],
    }));
  };

  // Refresh downstream ScrollTrigger positions whenever a division expands/collapses
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [expandedDivisions]);

  // Dynamic GSAP ScrollTrigger choreography for the interactive division banners & service cards
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const bindBatch = (
          elements: HTMLElement[],
          from: gsap.TweenVars,
          to: gsap.TweenVars,
          start = "top 91%",
        ) => {
          if (elements.length === 0) return;

          gsap.set(elements, { ...from, force3D: true });

          ScrollTrigger.batch(elements, {
            start,
            onEnter: (batch) => {
              gsap.to(batch, {
                ...to,
                stagger: 0,
                force3D: true,
                overwrite: true,
                clearProps: "transform,clipPath",
              });
            },
            onEnterBack: (batch) => {
              gsap.to(batch, {
                ...to,
                duration: 0.52,
                stagger: 0,
                force3D: true,
                overwrite: true,
                clearProps: "transform,clipPath",
              });
            },
            onLeaveBack: (batch) => {
              gsap.to(batch, {
                ...from,
                duration: 0.35,
                stagger: 0,
                ease: "power2.in",
                force3D: true,
                overwrite: true,
              });
            },
          });
        };

        // Filter tab bar — crisp scale-settle
        bindBatch(
          gsap.utils.toArray<HTMLElement>('[data-gsap="svc-tabs"]'),
          { scale: 0.95, y: 24, opacity: 0 },
          { scale: 1, y: 0, opacity: 1, duration: 0.72, ease: "expo.out" },
          "top 92%",
        );

        // Division banners — left text glides in from left, right media unveils with curtain clip-path + un-zoom
        bindBatch(
          gsap.utils.toArray<HTMLElement>('[data-gsap="svc-banner-copy"]'),
          { x: -34, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.74, ease: "power3.out" },
          "top 90%",
        );

        bindBatch(
          gsap.utils.toArray<HTMLElement>('[data-gsap="svc-banner-media"]'),
          {
            clipPath: "inset(12% 0% 12% 0% round 12px)",
            scale: 0.96,
            opacity: 0,
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 8px)",
            scale: 1,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
          },
          "top 90%",
        );

        bindBatch(
          gsap.utils.toArray<HTMLElement>('[data-gsap="svc-banner-img"]'),
          { scale: 1.12 },
          { scale: 1, duration: 1.0, ease: "power2.out" },
          "top 90%",
        );

        // 3-Column Service Cards — synchronous bottom-up row reveal (all cards in a row rise together)
        bindBatch(
          gsap.utils.toArray<HTMLElement>('[data-gsap="svc-card"]'),
          { y: 58, scale: 0.97, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.72, ease: "power3.out" },
          "top 92%",
        );

        // See All toggle buttons — soft rise
        bindBatch(
          gsap.utils.toArray<HTMLElement>('[data-gsap="svc-toggle"]'),
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: "power2.out" },
          "top 94%",
        );

        ScrollTrigger.refresh();
      });

      return () => mm.revert();
    },
    { scope: catalogRef, dependencies: [activeDivision] },
  );

  const totalServices = divisions.reduce(
    (sum, div) => sum + div.services.length,
    0,
  );

  const visibleDivisions =
    activeDivision === "all"
      ? divisions
      : divisions.filter((div) => div.slug === activeDivision);

  return (
    <div ref={catalogRef} className="space-y-12">
      {/* Home-Style Centered Tab Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter services by engineering division"
        data-gsap="svc-tabs"
        className="tech-tabs-card mx-auto max-w-5xl"
      >
        <div className="tech-tabs-bar flex-nowrap justify-start overflow-x-auto sm:flex-wrap sm:justify-center">
          <button
            type="button"
            role="tab"
            aria-selected={activeDivision === "all"}
            onClick={() => setActiveDivision("all")}
            className={cn(
              "shrink-0 cursor-pointer whitespace-nowrap px-4 py-3.5 text-xs font-medium transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-5 sm:text-sm",
              activeDivision === "all"
                ? "border-b-2 border-brand bg-brand-tint/60 text-brand-deep"
                : "text-muted-foreground hover:bg-surface-subtle hover:text-foreground",
            )}
          >
            All Divisions ({totalServices})
          </button>

          {divisions.map((division) => {
            const isActive = activeDivision === division.slug;
            return (
              <button
                key={division.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveDivision(division.slug)}
                className={cn(
                  "shrink-0 cursor-pointer whitespace-nowrap px-4 py-3.5 text-xs font-medium transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-5 sm:text-sm",
                  isActive
                    ? "border-b-2 border-brand bg-brand-tint/60 text-brand-deep"
                    : "text-muted-foreground hover:bg-surface-subtle hover:text-foreground",
                )}
              >
                {division.shortTitle} ({division.services.length})
              </button>
            );
          })}
        </div>
      </div>

      {/* Divisions & Compact Editorial Service Cards */}
      <div className="space-y-16">
        {visibleDivisions.map((division) => {
          const isExpanded = Boolean(expandedDivisions[division.slug]);
          const hasMore = division.services.length > INITIAL_VISIBLE_SERVICES;
          const remainingCount =
            division.services.length - INITIAL_VISIBLE_SERVICES;
          const displayedServices = isExpanded
            ? division.services
            : division.services.slice(0, INITIAL_VISIBLE_SERVICES);

          return (
            <div
              key={division.slug}
              id={division.slug}
              className="scroll-mt-32 space-y-8"
            >
              {/* Division Banner Header */}
              <div className="grid items-center gap-6 overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-enterprise-xs lg:grid-cols-12 lg:gap-8 lg:p-8">
                <div
                  data-gsap="svc-banner-copy"
                  className="space-y-4 lg:col-span-7"
                >
                  <div className="flex items-center gap-3">
                    <DivisionPremiumIcon
                      slug={division.slug}
                      className="size-11 shrink-0"
                    />
                    <div>
                      <p className="font-mono text-xs font-medium tracking-wider text-brand-deep uppercase">
                        Division {division.divisionNumber} ·{" "}
                        {division.services.length} Specialized Services
                      </p>
                      <h3 className="text-capability-title mt-0.5 text-foreground">
                        {division.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-capability-desc text-muted-foreground">
                    {division.overview}
                  </p>
                </div>

                <div data-gsap="svc-banner-media" className="lg:col-span-5">
                  <div className="capability-photo-card group relative block aspect-[16/10] w-full overflow-hidden border border-border bg-surface-subtle shadow-enterprise-xs">
                    <Image
                      src={division.visual.src}
                      alt={division.visual.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 440px"
                      data-gsap="svc-banner-img"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>

              {/* 3-Column Compact Editorial Service Cards (Top 3 by Default) */}
              <div
                id={`${division.slug}-services-grid`}
                className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                {displayedServices.map((service, index) => (
                  <article
                    key={service.slug}
                    id={`service-${service.slug}`}
                    data-gsap={
                      index < INITIAL_VISIBLE_SERVICES ? "svc-card" : undefined
                    }
                    data-highlighted={
                      highlightedService === service.slug ? "true" : undefined
                    }
                    className={cn(
                      "service-catalog-card group/card scroll-mt-32",
                      index >= INITIAL_VISIBLE_SERVICES && "animate-fade-up",
                    )}
                  >
                    <div className="service-catalog-media">
                      <Image
                        src={service.visual.src}
                        alt={service.visual.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                      <span className="service-catalog-pill">
                        {service.focusTag}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h4 className="font-heading text-[1.1875rem] font-medium leading-snug tracking-[-0.018em] text-[#0f2547] transition-colors duration-200 group-hover/card:text-brand-deep">
                        {service.title}
                      </h4>

                      <p className="mt-2.5 text-[0.895rem] leading-[1.65] text-slate-600">
                        {service.shortSummary}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              {/* Inline See All / Show Less Toggle */}
              {hasMore ? (
                <div data-gsap="svc-toggle" className="flex justify-center pt-1">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`${division.slug}-services-grid`}
                    onClick={() => toggleDivisionExpand(division.slug)}
                    className="services-see-all-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <span>
                      {isExpanded
                        ? "Show Less"
                        : `See All ${division.services.length} Solutions (+${remainingCount} more)`}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "size-4 transition-transform duration-200",
                        isExpanded && "rotate-180",
                      )}
                    />
                  </button>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
