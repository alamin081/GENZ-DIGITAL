"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/types";

export interface PortfolioFeaturedCarouselProps {
  readonly projects: readonly PortfolioProject[];
}

export function PortfolioFeaturedCarousel({
  projects,
}: PortfolioFeaturedCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (projects.length === 0) {
    return null;
  }

  const total = projects.length;
  const activeProject = projects[activeIndex] ?? projects[0]!;
  const nextIndex = (activeIndex + 1) % total;
  const nextProject = projects[nextIndex] ?? activeProject;

  const progressWidthPercent = 100 / total;
  const progressOffsetPercent = activeIndex * progressWidthPercent;

  function handlePrev() {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % total);
  }

  return (
    <div className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-12 lg:items-stretch lg:gap-7">
      {/* Left Column: Active Project Title (top) & Summary (bottom) */}
      <div className="flex flex-col justify-between gap-6 lg:col-span-3">
        <div>
          <p className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
            {activeProject.categoryLabel} · Demo
          </p>
          <h2 className="mt-2 text-2xl font-normal leading-snug tracking-tight text-foreground sm:text-[26px]">
            <Link
              href={activeProject.canonicalPath}
              className="transition-enterprise hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {activeProject.title}
            </Link>
          </h2>
        </div>

        <div className="space-y-4">
          <p className="text-[13px] leading-relaxed text-muted-foreground">
            {activeProject.summary}
          </p>
          <Link
            href={activeProject.canonicalPath}
            className="inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-xs font-medium text-foreground transition-enterprise hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>Inspect Architecture</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Center Column: Primary Gallery Spotlight Image */}
      <div className="lg:col-span-5">
        <Link
          href={activeProject.canonicalPath}
          aria-label={`View ${activeProject.title}`}
          className="group relative block aspect-[16/11] w-full overflow-hidden rounded-[2px] bg-surface-subtle lg:h-full lg:min-h-[340px]"
        >
          <Image
            key={activeProject.slug}
            src={activeProject.thumbnail.src}
            alt={activeProject.thumbnail.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-3 left-3 rounded-[2px] bg-white/92 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-foreground uppercase shadow-xs backdrop-blur-xs">
            {activeProject.demonstrationLabel}
          </span>
        </Link>
      </div>

      {/* Right Column: Secondary Next Preview + Title + Minimal Prev/Next Progress Line */}
      <div className="flex flex-col justify-between gap-6 lg:col-span-4">
        <div>
          <button
            type="button"
            onClick={handleNext}
            aria-label={`Preview next architecture: ${nextProject.title}`}
            className="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[2px] bg-surface-subtle text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Image
              key={nextProject.slug}
              src={nextProject.thumbnail.src}
              alt={nextProject.thumbnail.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 32vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </button>

          <p className="mt-3.5 text-lg font-normal leading-snug tracking-tight text-foreground">
            <button
              type="button"
              onClick={handleNext}
              className="cursor-pointer text-left transition-enterprise hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {nextProject.title}
            </button>
          </p>
        </div>

        {/* Hairline Progress Controls: Prev ———— Next */}
        <div className="flex items-center gap-4 pt-2">
          <button
            type="button"
            onClick={handlePrev}
            className="cursor-pointer text-xs font-medium text-muted-foreground transition-enterprise hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Prev
          </button>

          <div
            aria-hidden="true"
            className="relative h-px flex-1 overflow-hidden bg-border"
          >
            <div
              className="absolute top-0 bottom-0 bg-foreground transition-all duration-300 ease-out"
              style={{
                width: `${progressWidthPercent}%`,
                left: `${progressOffsetPercent}%`,
              }}
            />
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="cursor-pointer text-xs font-medium text-muted-foreground transition-enterprise hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
