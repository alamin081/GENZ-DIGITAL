import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Badge, Button, Section } from "@/components/ui";
import { aboutPageContent } from "@/content/about";

export function AboutHero() {
  const { hero } = aboutPageContent;

  return (
    <Section
      surface="dark"
      pattern="grid-radial"
      spacing="default"
      bordered="bottom"
      aria-labelledby="about-hero-heading"
    >
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-surface-dark-muted"
      >
        <Link
          href="/"
          className="transition-enterprise hover:text-surface-dark-foreground"
        >
          Home
        </Link>
        <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
        <span className="text-surface-dark-foreground" aria-current="page">
          About
        </span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="mb-5">
            <Badge variant="dark-tech">{hero.eyebrow}</Badge>
          </div>

          <h1
            id="about-hero-heading"
            className="text-balance text-3xl font-semibold tracking-tight text-surface-dark-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]"
          >
            {hero.h1}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-surface-dark-muted sm:text-lg">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href={hero.primaryCta.href}>
                {hero.primaryCta.label}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-surface-dark-border bg-transparent text-surface-dark-foreground hover:bg-white/10 hover:text-surface-dark-foreground"
            >
              <Link href={hero.secondaryCta.href}>
                {hero.secondaryCta.label}
              </Link>
            </Button>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-surface-dark-border/80 pt-6 sm:grid-cols-4">
            {hero.structuralHighlights.map((item) => (
              <div key={item.label} className="space-y-1">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-surface-dark-muted">
                  {item.label}
                </dt>
                <dd className="text-lg font-semibold tracking-tight text-surface-dark-foreground">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <figure className="overflow-hidden rounded-lg border border-surface-dark-border bg-surface-dark-elevated shadow-enterprise-lg">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={hero.visual.src}
                alt={hero.visual.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/25 to-transparent"
              />
            </div>
            <figcaption className="border-t border-surface-dark-border px-5 py-4">
              <p className="text-sm font-semibold text-surface-dark-foreground">
                {hero.visual.captionTitle}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-accent-cyan-bright">
                {hero.visual.captionSubtitle}
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </Section>
  );
}
