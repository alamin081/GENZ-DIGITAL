"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PortfolioProject } from "@/types";

export interface PortfolioProjectShowcaseProps {
  readonly projects: readonly PortfolioProject[];
}

const LAYER_PALETTES = [
  "bg-[#2563EB] text-white",
  "bg-[#0EA5E9] text-white",
  "bg-[#0F766E] text-white",
  "bg-[#4F46E5] text-white",
  "bg-[#1D4ED8] text-white",
  "bg-[#0369A1] text-white",
] as const;

const MOBILE_CARD_PALETTES = [
  "bg-[#F59E0B] text-[#111827]",
  "bg-[#0EA5E9] text-white",
  "bg-[#4F46E5] text-white",
] as const;

export function PortfolioProjectShowcase({
  projects,
}: PortfolioProjectShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (projects.length === 0) {
    return null;
  }

  const total = projects.length;
  const activeProject = projects[activeIndex] ?? projects[0]!;
  const layers = activeProject.solutionDescription.architectureLayers;
  const objectives = activeProject.objectives.slice(0, 3);
  const mobileDeliverables = activeProject.keyDeliverables.slice(0, 3);

  function handlePrev() {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % total);
  }

  return (
    <div>
      {/* Active Project Subheader (Mirrors "Feature Map · Web platform..." in video 00:01) */}
      <div className="mb-8 flex flex-wrap items-baseline gap-x-5 gap-y-2">
        <h3 className="font-heading text-xl font-medium tracking-tight text-foreground sm:text-2xl">
          {activeProject.title}
        </h3>
        <p className="text-body-sm text-muted-foreground">
          {activeProject.categoryLabel} · {activeProject.demonstrationLabel}
        </p>
      </div>

      {/* Tablet Dashboard Frame + Overlapping Floating Mobile Phone Frame (Exact 00:01–00:02) */}
      <div className="relative mx-auto max-w-5xl pb-6 lg:pr-24">
        {/* Primary Tablet Frame */}
        <div className="overflow-hidden rounded-[28px] border border-slate-200/90 bg-white p-4 shadow-[0_28px_70px_-18px_rgba(15,37,71,0.14)] sm:p-6 md:p-8">
          <div className="flex gap-4 sm:gap-6">
            {/* Minimal Left Sidebar Rail */}
            <div
              aria-hidden="true"
              className="hidden w-10 shrink-0 flex-col items-center gap-3 border-r border-slate-100 pr-3 pt-1 sm:flex"
            >
              <span className="size-6 rounded-lg bg-[#1D63D8]" />
              <span className="mt-4 size-5 rounded-md bg-slate-100" />
              <span className="size-5 rounded-md bg-slate-100" />
              <span className="size-5 rounded-md bg-slate-100" />
              <span className="size-5 rounded-md bg-slate-100" />
            </div>

            {/* Tablet Canvas */}
            <div className="min-w-0 flex-1">
              {/* Top Workspace Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="relative size-10 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-surface-subtle">
                    <Image
                      key={activeProject.slug}
                      src={activeProject.thumbnail.src}
                      alt={activeProject.thumbnail.alt}
                      fill
                      priority
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-heading text-base font-medium text-foreground">
                      {activeProject.categoryLabel} Blueprint
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span className="inline-block size-2 rounded-full bg-emerald-500" />
                      <span className="truncate">
                        {activeProject.clientSector} · Reference Demo
                      </span>
                    </p>
                  </div>
                </div>

                {/* Compact Project Selector Dots */}
                <div className="flex items-center gap-1.5">
                  {projects.map((proj, idx) => (
                    <button
                      key={proj.slug}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Inspect ${proj.title}`}
                      aria-pressed={idx === activeIndex}
                      className={cn(
                        "h-2 cursor-pointer rounded-full transition-all duration-200",
                        idx === activeIndex
                          ? "w-6 bg-[#1D63D8]"
                          : "w-2 bg-slate-200 hover:bg-slate-300",
                      )}
                    />
                  ))}
                </div>
              </div>

              {/* Row 1: Vibrant Architecture Layer Cards (Exact 00:01–00:02 Tile Grid) */}
              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {layers.map((layer, idx) => {
                  const palette =
                    LAYER_PALETTES[(activeIndex + idx) % LAYER_PALETTES.length]!;
                  return (
                    <Link
                      key={layer.layer}
                      href={activeProject.canonicalPath}
                      className={cn(
                        "group flex min-h-[124px] flex-col justify-between rounded-xl p-4 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        palette,
                      )}
                    >
                      <div>
                        <p className="text-[11px] font-medium opacity-80">
                          {layer.layer}
                        </p>
                        <p className="mt-1 font-heading text-sm font-medium leading-snug">
                          {layer.title}
                        </p>
                      </div>
                      <p className="mt-3 line-clamp-2 text-[11px] leading-relaxed opacity-90">
                        {layer.detail}
                      </p>
                    </Link>
                  );
                })}
              </div>

              {/* Row 2: Objectives & Visual Preview Cards */}
              <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {/* Real Project Visual Preview Tile */}
                <Link
                  href={activeProject.canonicalPath}
                  className="group relative min-h-[118px] overflow-hidden rounded-xl border border-slate-200 bg-surface-dark"
                >
                  <Image
                    key={`${activeProject.slug}-preview`}
                    src={activeProject.thumbnail.src}
                    alt={activeProject.thumbnail.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 260px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081229]/75 via-[#081229]/15 to-transparent"
                  />
                  <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 text-[11px] font-medium text-white">
                    <span>Reference Visual</span>
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </span>
                </Link>

                {/* Two Highlighted Objective Tiles */}
                {objectives.slice(0, 2).map((objective, idx) => {
                  const palette =
                    LAYER_PALETTES[
                      (activeIndex + idx + 3) % LAYER_PALETTES.length
                    ]!;
                  return (
                    <Link
                      key={objective}
                      href={activeProject.canonicalPath}
                      className={cn(
                        "group flex min-h-[118px] flex-col justify-between rounded-xl p-4 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        palette,
                      )}
                    >
                      <p className="text-[11px] font-medium opacity-80">
                        Objective 0{idx + 1}
                      </p>
                      <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed font-medium">
                        {objective}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Overlapping Floating Mobile Companion Frame on Right (Exact 00:01–00:02!) */}
        <div className="mt-6 rounded-[30px] border border-slate-200/90 bg-white p-4 shadow-[0_32px_70px_-16px_rgba(15,37,71,0.22)] lg:absolute lg:right-0 lg:bottom-0 lg:mt-0 lg:w-[272px] lg:p-5">
          <div
            aria-hidden="true"
            className="mx-auto mb-3.5 h-1.5 w-12 rounded-full bg-slate-200"
          />

          <div className="flex items-center justify-between">
            <p className="font-heading text-sm font-medium text-foreground">
              Key Deliverables
            </p>
            <span className="font-mono text-[10px] text-muted-foreground">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
          </div>
          <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
            {activeProject.technologyTags.slice(0, 3).join(" · ")}
          </p>

          <div className="mt-3.5 space-y-2.5">
            {mobileDeliverables.map((deliverable, idx) => {
              const palette =
                MOBILE_CARD_PALETTES[idx % MOBILE_CARD_PALETTES.length]!;
              return (
                <Link
                  key={deliverable}
                  href={activeProject.canonicalPath}
                  className={cn(
                    "group block rounded-xl p-3.5 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    palette,
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[11px] font-semibold opacity-85">
                      Deliverable 0{idx + 1}
                    </p>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 shrink-0 opacity-85"
                    />
                  </div>
                  <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium leading-snug">
                    <CheckCircle2
                      className="mt-0.5 size-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="line-clamp-2">{deliverable}</span>
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Interactive Control Row (Exact 00:02 Signature: [←] [Next Project]  Active Project / Inspect Blueprint) */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-5 sm:gap-7">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous portfolio blueprint"
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-white text-muted-foreground shadow-enterprise-xs transition-enterprise hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#1D63D8] px-7 text-sm font-medium text-white shadow-enterprise-md transition-enterprise hover:bg-[#1652B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:translate-y-px"
          >
            <span>Next Project</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>

        <Link
          href={activeProject.canonicalPath}
          className="group flex max-w-xs flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="truncate font-heading text-sm font-medium text-foreground transition-enterprise group-hover:text-primary">
            {activeProject.title}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-enterprise group-hover:text-primary">
            <span>Inspect Reference Blueprint</span>
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </div>
  );
}
