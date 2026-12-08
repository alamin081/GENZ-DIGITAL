"use client";

import { useState } from "react";
import { Filter, Layers } from "lucide-react";
import { Badge, Panel } from "@/components/ui";
import { cn } from "@/lib/utils";
import type {
  CaseStudyDetail,
  CaseStudyProjectType,
  CaseStudyProjectTypeSlug,
} from "@/types";
import { CaseStudyCard } from "./case-study-card";

export interface CaseStudyBrowserProps {
  readonly projectTypes: readonly CaseStudyProjectType[];
  readonly studies: readonly CaseStudyDetail[];
}

export function CaseStudyBrowser({
  projectTypes,
  studies,
}: CaseStudyBrowserProps) {
  const [activeType, setActiveType] = useState<
    "all" | CaseStudyProjectTypeSlug
  >("all");

  const filteredStudies =
    activeType === "all"
      ? studies
      : studies.filter((study) => study.projectType === activeType);

  const selectedTypeObj =
    activeType === "all"
      ? undefined
      : projectTypes.find((item) => item.slug === activeType);

  return (
    <div className="space-y-8">
      <div
        role="region"
        aria-label="Filter case studies by project type"
        className="space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <Filter className="size-3.5 text-brand" aria-hidden="true" />
            <span>Filter by Project Type ({projectTypes.length} Types)</span>
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            Showing{" "}
            <strong className="font-semibold text-foreground">
              {filteredStudies.length}
            </strong>{" "}
            of {studies.length} technical case{" "}
            {studies.length === 1 ? "study" : "studies"}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={activeType === "all"}
            onClick={() => setActiveType("all")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              activeType === "all"
                ? "border-brand bg-brand text-brand-foreground shadow-enterprise-xs"
                : "border-border bg-card text-foreground hover:border-brand/40 hover:bg-brand-tint/60",
            )}
          >
            <span>All Project Types</span>
            <span
              className={cn(
                "rounded-sm px-1.5 py-0.5 font-mono text-[10px]",
                activeType === "all"
                  ? "bg-white/20 text-brand-foreground"
                  : "bg-surface-subtle text-muted-foreground",
              )}
            >
              {studies.length}
            </span>
          </button>

          {projectTypes.map((projectType) => {
            const count = studies.filter(
              (study) => study.projectType === projectType.slug,
            ).length;
            const isActive = activeType === projectType.slug;

            return (
              <button
                key={projectType.slug}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveType(projectType.slug)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "border-brand bg-brand text-brand-foreground shadow-enterprise-xs"
                    : "border-border bg-card text-foreground hover:border-brand/40 hover:bg-brand-tint/60",
                )}
              >
                <span>{projectType.label}</span>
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

        {selectedTypeObj ? (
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
                  {selectedTypeObj.label}
                </p>
                <p className="text-xs text-muted-foreground">
                  {selectedTypeObj.description}
                </p>
              </div>
            </div>
            <Badge variant="warning">Hypothetical Demonstration</Badge>
          </Panel>
        ) : null}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredStudies.map((study) => (
          <CaseStudyCard key={study.slug} study={study} />
        ))}
      </div>
    </div>
  );
}
