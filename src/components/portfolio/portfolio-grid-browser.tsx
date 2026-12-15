"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  PortfolioCategory,
  PortfolioCategorySlug,
  PortfolioProject,
} from "@/types";

export interface PortfolioGridBrowserProps {
  readonly categories: readonly PortfolioCategory[];
  readonly projects: readonly PortfolioProject[];
}

export function PortfolioGridBrowser({
  categories,
  projects,
}: PortfolioGridBrowserProps) {
  const [activeCategory, setActiveCategory] = useState<
    "all" | PortfolioCategorySlug
  >("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const selectedCategoryObj =
    activeCategory === "all"
      ? undefined
      : categories.find((cat) => cat.slug === activeCategory);

  return (
    <div>
      {/* Centered Minimal Hairline Category Filter Tabs (Exact Reference Style) */}
      <div
        role="region"
        aria-label="Filter portfolio demonstrations by engineering category"
        className="flex flex-wrap items-center justify-center gap-2"
      >
        <button
          type="button"
          aria-pressed={activeCategory === "all"}
          onClick={() => setActiveCategory("all")}
          className={cn(
            "cursor-pointer rounded-[3px] border px-4 py-1.5 text-xs font-medium transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            activeCategory === "all"
              ? "border-[#0F2547] bg-[#0F2547] text-white"
              : "border-border bg-white text-muted-foreground hover:border-[#0F2547]/40 hover:text-foreground",
          )}
        >
          All
        </button>

        {categories.map((category) => {
          const isActive = activeCategory === category.slug;
          return (
            <button
              key={category.slug}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category.slug)}
              className={cn(
                "cursor-pointer rounded-[3px] border px-4 py-1.5 text-xs font-medium transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isActive
                  ? "border-[#0F2547] bg-[#0F2547] text-white"
                  : "border-border bg-white text-muted-foreground hover:border-[#0F2547]/40 hover:text-foreground",
              )}
            >
              {category.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Subtle Selected Category Context Caption */}
      {selectedCategoryObj ? (
        <p className="mx-auto mt-5 max-w-2xl text-center text-xs leading-relaxed text-muted-foreground">
          <strong className="font-medium text-foreground">
            {selectedCategoryObj.label}:
          </strong>{" "}
          {selectedCategoryObj.description}
        </p>
      ) : null}

      {/* 4-Column Architectural Gallery Grid */}
      <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {filteredProjects.map((project) => (
          <article key={project.slug} className="group flex flex-col">
            <Link
              href={project.canonicalPath}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="relative aspect-[4/3.8] w-full overflow-hidden rounded-[2px] bg-surface-subtle">
                <Image
                  src={project.thumbnail.src}
                  alt={project.thumbnail.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute top-2.5 left-2.5 rounded-[2px] bg-white/90 px-2 py-0.5 font-mono text-[9.5px] font-medium tracking-wider text-[#0F2547] uppercase backdrop-blur-xs">
                  Demo
                </span>
              </div>

              <div className="mt-3 flex items-start justify-between gap-3 pt-0.5">
                <div className="min-w-0">
                  <h3 className="text-[14px] font-normal leading-snug text-foreground transition-enterprise group-hover:text-primary">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {project.categoryLabel}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                />
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
