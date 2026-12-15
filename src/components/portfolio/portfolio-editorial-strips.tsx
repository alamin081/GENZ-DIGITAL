"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/types";

export interface PhilosophySlide {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly description: string;
  readonly href: string;
  readonly detailImage: { readonly src: string; readonly alt: string };
  readonly mainImage: { readonly src: string; readonly alt: string };
}

export interface PortfolioPhilosophyShowcaseProps {
  readonly slides: readonly PhilosophySlide[];
}

export function PortfolioPhilosophyShowcase({
  slides,
}: PortfolioPhilosophyShowcaseProps) {
  const [index, setIndex] = useState(0);

  if (slides.length === 0) {
    return null;
  }

  const total = slides.length;
  const active = slides[index] ?? slides[0]!;
  const progressWidth = 100 / total;
  const progressLeft = index * progressWidth;

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-8">
      {/* Left Editorial Philosophy + Slide Details + Prev/Next */}
      <div className="flex flex-col justify-between gap-10 lg:col-span-5">
        <h2
          id="portfolio-philosophy-heading"
          className="max-w-md text-xl font-normal leading-snug tracking-tight text-foreground sm:text-2xl"
        >
          GENZ DIGITAL&apos;s engineering philosophy. What comes next isn&apos;t
          more complexity. It&apos;s clearer. More intentional. Built to endure.
        </h2>

        <div className="grid gap-4 sm:grid-cols-12 sm:items-start">
          <div className="sm:col-span-5">
            <h3 className="text-base font-normal leading-snug text-foreground">
              <Link
                href={active.href}
                className="transition-enterprise hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {active.title}
              </Link>
            </h3>
            <p className="mt-1 font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
              {active.category} · Demo
            </p>
          </div>
          <div className="space-y-3 sm:col-span-7">
            <p className="text-xs leading-relaxed text-muted-foreground">
              {active.description}
            </p>
            <Link
              href={active.href}
              className="inline-flex items-center gap-1.5 border-b border-foreground/30 pb-0.5 text-xs font-medium text-foreground transition-enterprise hover:border-primary hover:text-primary"
            >
              <span>View Blueprint</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Hairline Progress Controls: Prev ———— Next */}
        <div className="flex items-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev - 1 + total) % total)}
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
                width: `${progressWidth}%`,
                left: `${progressLeft}%`,
              }}
            />
          </div>

          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % total)}
            className="cursor-pointer text-xs font-medium text-muted-foreground transition-enterprise hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Next
          </button>
        </div>
      </div>

      {/* Right Asymmetric Dual Image Pair (Small Inset + Tall Main Showcase) */}
      <div className="grid grid-cols-12 items-end gap-4 lg:col-span-7">
        <div className="col-span-4">
          <Link
            href={active.href}
            tabIndex={-1}
            aria-hidden="true"
            className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-surface-subtle"
          >
            <Image
              key={active.detailImage.src}
              src={active.detailImage.src}
              alt={active.detailImage.alt}
              fill
              sizes="(max-width: 1024px) 32vw, 18vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </Link>
        </div>

        <div className="col-span-8">
          <Link
            href={active.href}
            aria-label={`Inspect ${active.title}`}
            className="group relative block aspect-[4/3.6] w-full overflow-hidden rounded-[2px] bg-surface-subtle"
          >
            <Image
              key={active.mainImage.src}
              src={active.mainImage.src}
              alt={active.mainImage.alt}
              fill
              sizes="(max-width: 1024px) 66vw, 38vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

export interface PortfolioPopularStripProps {
  readonly projects: readonly PortfolioProject[];
}

export function PortfolioPopularStrip({
  projects,
}: PortfolioPopularStripProps) {
  const pageSize = 4;
  const totalPages = Math.max(1, Math.ceil(projects.length / pageSize));
  const [page, setPage] = useState(0);

  const visibleProjects = projects.slice(
    page * pageSize,
    page * pageSize + pageSize,
  );
  const progressWidth = 100 / totalPages;
  const progressLeft = page * progressWidth;

  return (
    <div>
      <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {visibleProjects.map((project) => (
          <article key={project.slug} className="group flex flex-col">
            <Link
              href={project.canonicalPath}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-[2px] bg-surface-subtle">
                <Image
                  src={project.thumbnail.src}
                  alt={project.thumbnail.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="mt-3 flex items-start justify-between gap-2.5">
                <h3 className="text-[13.5px] font-normal leading-snug text-foreground transition-enterprise group-hover:text-primary">
                  {project.title}
                </h3>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                />
              </div>
            </Link>
          </article>
        ))}
      </div>

      {/* Centered Hairline Prev ———— Next Bar */}
      {totalPages > 1 ? (
        <div className="mx-auto mt-10 flex max-w-xs items-center gap-4">
          <button
            type="button"
            onClick={() => setPage((prev) => (prev - 1 + totalPages) % totalPages)}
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
                width: `${progressWidth}%`,
                left: `${progressLeft}%`,
              }}
            />
          </div>

          <button
            type="button"
            onClick={() => setPage((prev) => (prev + 1) % totalPages)}
            className="cursor-pointer text-xs font-medium text-muted-foreground transition-enterprise hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Next
          </button>
        </div>
      ) : null}
    </div>
  );
}
