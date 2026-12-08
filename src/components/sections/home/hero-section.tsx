import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BrandLogo, Button, Container, Section } from "@/components/ui";
import { homepageContent } from "@/content/homepage";
import { HeroArchitectureBackdrop } from "./hero-architecture-backdrop";

const HERO_DIVISIONS = [
  { label: "Software", dotClass: "bg-brand" },
  { label: "Applied AI", dotClass: "bg-accent-cyan-bright" },
  { label: "Data Centers", dotClass: "bg-brand" },
  { label: "Surveillance", dotClass: "bg-accent-emerald-bright" },
  { label: "IoT & BMS", dotClass: "bg-accent-cyan-bright" },
  { label: "Cybersecurity", dotClass: "bg-accent-emerald-bright" },
] as const;

export function HeroSection() {
  const { hero } = homepageContent;

  return (
    <Section
      surface="dark"
      spacing="none"
      pattern="radial"
      bordered="bottom"
      contained={false}
      aria-labelledby="hero-heading"
    >
      <HeroArchitectureBackdrop />

      <Container className="relative py-10 sm:py-14 lg:py-16 xl:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-12">
          <div className="min-w-0 space-y-5 sm:space-y-6 lg:col-span-7">
            <div className="inline-flex max-w-full items-center gap-2 rounded-sm border border-surface-dark-border/90 bg-surface-dark-elevated/75 px-3 py-1.5 backdrop-blur-xs">
              <span
                aria-hidden="true"
                className="animate-pulse-subtle size-1.5 shrink-0 rounded-full bg-accent-emerald-bright"
              />
              <span className="font-mono text-[10px] leading-snug font-medium tracking-[0.1em] text-accent-cyan-bright uppercase sm:text-[11px] sm:tracking-[0.12em]">
                {hero.eyebrow}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="text-display-xl text-balance text-surface-dark-foreground"
            >
              {hero.headline}
            </h1>

            <p className="text-body-lg max-w-2xl text-pretty text-surface-dark-muted">
              {hero.description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button asChild variant="brand" size="xl">
                <Link href={hero.primaryCta.href}>
                  {hero.primaryCta.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline-dark" size="xl">
                <Link href={hero.secondaryCta.href}>
                  {hero.secondaryCta.label}
                </Link>
              </Button>
            </div>

            <ul
              aria-label="Core engineering scope"
              className="grid gap-2.5 border-t border-surface-dark-border/80 pt-5 sm:grid-cols-2"
            >
              {hero.scopeHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-surface-dark-muted"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="size-4 shrink-0 text-accent-emerald-bright"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-surface-dark-border/90 bg-surface-dark-elevated/95 shadow-enterprise-lg ring-1 ring-white/[0.04]">
              <div className="h-[2px] w-full bg-gradient-to-r from-brand via-accent-cyan-bright to-accent-emerald-bright" />

              {/* Restrained Systems Architecture Command Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-surface-dark-border/80 bg-surface-dark/55 px-4 py-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-accent-cyan-bright"
                  />
                  <span className="truncate font-mono text-[10px] tracking-[0.12em] text-surface-dark-muted uppercase">
                    System Architecture
                    <span className="hidden sm:inline">{" // Unified Stack"}</span>
                  </span>
                </div>
                <span className="shrink-0 font-mono text-[10px] font-medium tracking-[0.12em] text-accent-cyan-bright uppercase">
                  6 Divisions
                </span>
              </div>

              {/* Primary Visual Frame (LCP-optimized) */}
              <div className="relative aspect-video w-full overflow-hidden bg-surface-dark">
                <Image
                  src={hero.image.src}
                  alt={hero.image.alt}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  quality={75}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 90vw, 560px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/70 via-surface-dark/10 to-transparent"
                />
                {/* Subtle precision corner ticks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 size-3 border-t border-l border-white/25"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 size-3 border-t border-r border-white/25"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 size-3 border-b border-l border-white/25"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 size-3 border-r border-b border-white/25"
                />
              </div>

              {/* Structured Division Scope Footer */}
              <div className="space-y-3.5 border-t border-surface-dark-border/80 p-4 sm:p-5">
                <div className="flex items-center gap-3.5">
                  <BrandLogo variant="dark" layout="mark" size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-surface-dark-foreground">
                      Six Specialized Engineering Divisions
                    </p>
                    <p className="font-mono text-[11px] text-surface-dark-muted">
                      Bangladesh On-Site &bull; International Remote Delivery
                    </p>
                  </div>
                </div>

                <ul
                  aria-label="Engineering divisions summary"
                  className="grid grid-cols-2 gap-1.5 sm:grid-cols-3"
                >
                  {HERO_DIVISIONS.map((division) => (
                    <li
                      key={division.label}
                      className="flex items-center gap-2 rounded-md border border-surface-dark-border/70 bg-surface-dark/55 px-2.5 py-1.5 font-mono text-[11px] text-surface-dark-muted"
                    >
                      <span
                        aria-hidden="true"
                        className={`size-1.5 shrink-0 rounded-full ${division.dotClass}`}
                      />
                      <span className="truncate">{division.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
