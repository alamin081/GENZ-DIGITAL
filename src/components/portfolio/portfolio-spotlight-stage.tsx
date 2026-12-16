"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { PortfolioProject } from "@/types";

export interface PortfolioSpotlightStageProps {
  readonly projects: readonly PortfolioProject[];
}

function getShortTitle(project: PortfolioProject): string {
  return project.title.split("—")[0]?.trim() ?? project.title;
}

export function PortfolioSpotlightStage({
  projects,
}: PortfolioSpotlightStageProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const node = gridRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const rafId = window.requestAnimationFrame(() => setIsRevealed(true));
      return () => window.cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.16,
        rootMargin: "0px 0px -60px 0px",
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (projects.length === 0) {
    return null;
  }

  return (
    <div
      ref={gridRef}
      data-revealed={isRevealed ? "true" : "false"}
      className="portfolio-spotlight-grid grid grid-cols-1 gap-6 md:grid-cols-3"
    >
      {projects.map((project, index) => {
        const shortTitle = getShortTitle(project);
        const side =
          index === 0 ? "left" : index === 2 ? "right" : "center";

        return (
          <article
            key={project.slug}
            data-side={side}
            className="portfolio-spotlight-card group relative flex min-h-[400px] flex-col overflow-hidden rounded-2xl bg-[#0B1630] text-white shadow-enterprise-md sm:min-h-[430px]"
          >
            <Image
              src={project.thumbnail.src}
              alt={project.thumbnail.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Clean Bottom Gradient Scrim at Rest (No Top Tags Obscuring Header) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060D1E]/80 via-[#081229]/15 to-transparent transition-opacity duration-300 group-hover:opacity-0 group-focus-within:opacity-0"
            />

            {/* Resting State: Clean Bottom Title Pill + Arrow */}
            <div className="relative mt-auto flex items-center justify-between gap-3 p-5 transition-opacity duration-300 group-hover:opacity-0 group-focus-within:opacity-0">
              <span className="inline-flex items-center gap-2 rounded-full bg-black/60 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-xs">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                <span>{shortTitle}</span>
              </span>

              <span
                aria-hidden="true"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-[#0F172A] shadow-xs"
              >
                <ArrowUpRight className="size-4" />
              </span>
            </div>

            {/* Hover / Focus-Within Details & Live Link Overlay (Bottom-Anchored with Generous Top Breathing Room) */}
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#060E20]/98 via-[#071228]/90 to-[#071228]/35 px-6 pt-16 pb-6 opacity-0 backdrop-blur-[2px] transition-all duration-300 ease-out group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
              <div className="translate-y-4 transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0">
                <p className="font-mono text-[10px] font-semibold tracking-wider text-emerald-300 uppercase">
                  Live Project · {project.clientSector}
                </p>

                <h3 className="mt-2 font-heading text-xl font-medium leading-snug tracking-tight text-white">
                  {project.title}
                </h3>

                <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-200/95 sm:text-[13px]">
                  {project.summary}
                </p>

                <ul
                  aria-label={`${shortTitle} technologies`}
                  className="mt-4 flex flex-wrap gap-1.5"
                >
                  {project.technologyTags.slice(0, 3).map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/95"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/15 pt-4">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white shadow-enterprise-sm transition-enterprise hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>Live Link</span>
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : null}

                  <Link
                    href={project.canonicalPath}
                    className="inline-flex items-center gap-1 rounded-full border border-white/30 px-4 py-2 text-xs font-medium text-white transition-enterprise hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
