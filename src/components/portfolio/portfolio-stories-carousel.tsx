"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import type { PortfolioProject } from "@/types";

export interface PortfolioStoriesCarouselProps {
  readonly projects: readonly PortfolioProject[];
  readonly categoryCount: number;
}

export function PortfolioStoriesCarousel({
  projects,
  categoryCount,
}: PortfolioStoriesCarouselProps) {
  const [startIndex, setStartIndex] = useState(0);
  const total = projects.length;

  if (total === 0) {
    return null;
  }

  const visibleCount = Math.min(3, total);
  const visibleProjects: PortfolioProject[] = [];
  for (let i = 0; i < visibleCount; i += 1) {
    const item = projects[(startIndex + i) % total];
    if (item) {
      visibleProjects.push(item);
    }
  }

  function handlePrev() {
    setStartIndex((prev) => (prev - 1 + total) % total);
  }

  function handleNext() {
    setStartIndex((prev) => (prev + 1) % total);
  }

  return (
    <div>
      {/* 3-Column Crisp White Editorial Cards (Exact 00:08–00:09 Card Rhythm) */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {visibleProjects.map((project) => (
          <article
            key={project.slug}
            className="flex h-full flex-col justify-between rounded-xl border border-slate-100 bg-white p-7 shadow-[0_14px_38px_-16px_rgba(15,37,71,0.08)] transition-enterprise hover:-translate-y-1 hover:shadow-[0_20px_44px_-16px_rgba(15,37,71,0.13)] sm:p-8"
          >
            <div>
              {/* Circular Project Thumbnail Medallion (Mirrors circular top-left avatar in 00:08) */}
              <div className="flex items-center justify-between gap-3">
                <div className="relative size-12 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-surface-subtle">
                  <Image
                    src={project.thumbnail.src}
                    alt={project.thumbnail.alt}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <span className="rounded-full border border-border bg-surface-subtle px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                  Reference Demo
                </span>
              </div>

              <p className="mt-6 text-body-md leading-relaxed text-foreground/90">
                {project.summary}
              </p>

              {/* Key Technology Pills */}
              <ul
                aria-label={`${project.title} technologies`}
                className="mt-5 flex flex-wrap gap-1.5"
              >
                {project.technologyTags.slice(0, 3).map((tag) => (
                  <li
                    key={tag}
                    className="inline-flex items-center rounded-full border border-border bg-surface-subtle px-2.5 py-0.5 text-[11px] font-medium text-foreground/80"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Project Attribution Row (Mirrors bold name + subtitle in 00:08) */}
            <div className="mt-8 flex items-end justify-between gap-3 border-t border-slate-100 pt-5">
              <div className="min-w-0">
                <h3 className="font-heading text-base font-semibold leading-snug text-foreground">
                  <Link
                    href={project.canonicalPath}
                    className="transition-enterprise hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {project.categoryLabel} · {project.clientSector}
                </p>
              </div>

              <Link
                href={project.canonicalPath}
                aria-label={`Inspect ${project.title}`}
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-enterprise hover:border-primary hover:bg-primary hover:text-white"
              >
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom Summary Strip + Circular ← → Controls (Exact 00:08–00:09 Footer Row) */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-foreground">
          <span className="inline-flex items-center gap-2 font-medium">
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-[#1D63D8]/10 text-[#1D63D8]">
              <Layers className="size-3.5" aria-hidden="true" />
            </span>
            <span>
              {total} Reference Demonstrations · {categoryCount} Categories
            </span>
          </span>
          <span className="text-muted-foreground">
            Clearly Labeled Architecture Blueprints · Zero Fabricated Claims
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Show previous reference blueprints"
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-transparent text-muted-foreground transition-enterprise hover:border-border hover:bg-white hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Show next reference blueprints"
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full bg-white text-foreground shadow-enterprise-sm transition-enterprise hover:bg-[#1D63D8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
