"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PortfolioProject } from "@/types";

function FlowerCheckIcon() {
  const gradientId = useId();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="mt-0.5 size-5 shrink-0"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="3"
          y1="2"
          x2="21"
          y2="22"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#4CA6F8" />
          <stop offset="100%" stopColor="#1B66D6" />
        </linearGradient>
      </defs>
      <path
        d="M19.76 15.21 Q20.27 20.27 15.21 19.76 Q12 23.7 8.79 19.76 Q3.73 20.27 4.24 15.21 Q0.3 12 4.24 8.79 Q3.73 3.73 8.79 4.24 Q12 0.3 15.21 4.24 Q20.27 3.73 19.76 8.79 Q23.7 12 19.76 15.21 Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M8.5 12.25 10.85 14.6 15.65 9.6"
        stroke="#FFFFFF"
        strokeWidth="2.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export interface PortfolioSpotlightStageProps {
  readonly projects: readonly PortfolioProject[];
}

function getShortTitle(project: PortfolioProject): string {
  return project.title.split("—")[0]?.trim() ?? project.title;
}

interface ProjectRowCardProps {
  readonly project: PortfolioProject;
  readonly index: number;
}

const subscribeNoop = () => () => {};
const getIntersectionObserverSupport = () =>
  typeof IntersectionObserver !== "undefined";
const getServerIntersectionObserverSupport = () => true;

function ProjectRowCard({ project, index }: ProjectRowCardProps) {
  const rowRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const supportsIntersectionObserver = useSyncExternalStore(
    subscribeNoop,
    getIntersectionObserverSupport,
    getServerIntersectionObserverSupport,
  );

  useEffect(() => {
    const node = rowRef.current;
    if (!node || !supportsIntersectionObserver) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -50px 0px",
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [supportsIntersectionObserver]);

  const isRevealed = isVisible || !supportsIntersectionObserver;
  const shortTitle = getShortTitle(project);
  const isReversed = index % 2 === 1;
  const side = isReversed ? "right" : "left";
  const numberLabel = String(index + 1).padStart(2, "0");

  return (
    <article
      ref={rowRef}
      data-side={side}
      data-revealed={isRevealed ? "true" : "false"}
      className="portfolio-row-card group overflow-hidden rounded-[24px] border border-white/80 bg-white p-5 shadow-[0_18px_46px_-22px_rgba(15,37,71,0.18)] transition-[border-color,box-shadow] duration-300 hover:border-brand/50 hover:shadow-[0_26px_60px_-24px_rgba(15,37,71,0.24)] sm:p-7 lg:p-9"
    >
      <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
        {/* Visual Preview Column */}
        <div
          className={cn(
            "lg:col-span-6",
            isReversed && "lg:order-2",
          )}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_14px_32px_-16px_rgba(15,37,71,0.22)]">
            <Image
              src={project.thumbnail.src}
              alt={project.thumbnail.alt}
              fill
              priority={index === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </div>

        {/* Full Readable Project Content Column */}
        <div
          className={cn(
            "flex flex-col lg:col-span-6",
            isReversed && "lg:order-1",
          )}
        >
          {/* Editorial Top Kicker Row */}
          <div className="flex items-center gap-3 border-b border-slate-200/80 pb-3.5">
            <span className="font-mono text-xs font-semibold tracking-wider text-brand-deep">
              {numberLabel}
            </span>
            <span aria-hidden="true" className="h-3.5 w-px bg-slate-300" />
            <span className="text-[11px] font-semibold tracking-[0.13em] text-slate-500 uppercase">
              {project.clientSector}
            </span>
          </div>

          {/* Title */}
          <h3 className="mt-5 font-heading text-2xl font-medium leading-snug tracking-[-0.02em] text-[#0F2547] sm:text-[1.75rem]">
            {project.title}
          </h3>

          {/* Clear Summary Paragraph */}
          <p className="mt-3 text-[0.965rem] leading-[1.7] text-slate-600">
            {project.summary}
          </p>

          {/* Key Highlights with Premium Flower Rosette Check Icon */}
          {project.keyDeliverables.length > 0 ? (
            <ul
              aria-label={`${shortTitle} key highlights`}
              className="mt-5 space-y-2.5 pt-1"
            >
              {project.keyDeliverables.slice(0, 3).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[0.9rem] leading-relaxed text-[#1E293B]"
                >
                  <FlowerCheckIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {/* Refined Flat Tech Stack Labels */}
          <ul
            aria-label={`${shortTitle} technologies`}
            className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-4"
          >
            {project.technologyTags.slice(0, 5).map((tag) => (
              <li
                key={tag}
                className="rounded-md bg-slate-100/90 px-2.5 py-1 text-[11.5px] font-medium text-slate-700"
              >
                {tag}
              </li>
            ))}
          </ul>

          {/* Action Button */}
          {project.liveUrl ? (
            <div className="mt-6 pt-1">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-sm font-medium text-white shadow-enterprise-xs transition-enterprise hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <span>Visit Live Site</span>
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function PortfolioSpotlightStage({
  projects,
}: PortfolioSpotlightStageProps) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <div className="space-y-8 lg:space-y-10">
      {projects.map((project, index) => (
        <ProjectRowCard
          key={project.slug}
          project={project}
          index={index}
        />
      ))}
    </div>
  );
}
