"use client";

import { useState } from "react";
import { Filter, Layers } from "lucide-react";
import { Badge, Panel } from "@/components/ui";
import { cn } from "@/lib/utils";
import type {
  PortfolioCategory,
  PortfolioCategorySlug,
  PortfolioProject,
} from "@/types";
import { ProjectCard } from "./project-card";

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
    <div className="space-y-8">
      {/* Category Filter Toolbar */}
      <div
        role="region"
        aria-label="Filter portfolio demonstrations by engineering category"
        className="space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <Filter className="size-3.5 text-brand" aria-hidden="true" />
            <span>Filter by Category ({categories.length} Categories)</span>
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            Showing{" "}
            <strong className="font-semibold text-foreground">
              {filteredProjects.length}
            </strong>{" "}
            of {projects.length} demonstration{" "}
            {projects.length === 1 ? "project" : "projects"}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              activeCategory === "all"
                ? "border-brand bg-brand text-brand-foreground shadow-enterprise-xs"
                : "border-border bg-card text-foreground hover:border-brand/40 hover:bg-brand-tint/60",
            )}
          >
            <span>All Categories</span>
            <span
              className={cn(
                "rounded-sm px-1.5 py-0.5 font-mono text-[10px]",
                activeCategory === "all"
                  ? "bg-white/20 text-brand-foreground"
                  : "bg-surface-subtle text-muted-foreground",
              )}
            >
              {projects.length}
            </span>
          </button>

          {categories.map((category) => {
            const count = projects.filter(
              (project) => project.category === category.slug,
            ).length;
            const isActive = activeCategory === category.slug;

            return (
              <button
                key={category.slug}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category.slug)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "border-brand bg-brand text-brand-foreground shadow-enterprise-xs"
                    : "border-border bg-card text-foreground hover:border-brand/40 hover:bg-brand-tint/60",
                )}
              >
                <span>{category.label}</span>
                <span
                  className={cn(
                    "rounded-sm px-1.5 py-0.5 font-mono text-[10px]",
                    isActive
                      ? "bg-white/20 text-brand-foreground"
                      : "bg-surface-subtle text-muted-foreground",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {selectedCategoryObj ? (
          <Panel
            variant="accent"
            className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5 sm:py-4"
          >
            <div className="flex items-start gap-2.5">
              <Layers
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-brand"
              />
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {selectedCategoryObj.label}
                </p>
                <p className="text-xs text-muted-foreground">
                  {selectedCategoryObj.description}
                </p>
              </div>
            </div>
            <Badge variant="warning">Demonstration Architecture</Badge>
          </Panel>
        ) : null}
      </div>

      {/* Responsive Project Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
