import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge, BrandLogo, Button, Section } from "@/components/ui";
import { homepageContent } from "@/content/homepage";

export function HeroSection() {
  const { hero } = homepageContent;

  return (
    <Section
      surface="dark"
      spacing="spacious"
      pattern="grid-radial"
      bordered="bottom"
      aria-labelledby="hero-heading"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="space-y-6 lg:col-span-7">
          <Badge variant="dark-tech">{hero.eyebrow}</Badge>

          <h1
            id="hero-heading"
            className="text-display-2xl text-surface-dark-foreground"
          >
            {hero.headline}
          </h1>

          <p className="text-body-lg max-w-2xl text-surface-dark-muted">
            {hero.description}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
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
            className="grid gap-2.5 border-t border-surface-dark-border pt-6 sm:grid-cols-2"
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

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-surface-dark-border bg-surface-dark-elevated shadow-enterprise-lg">
            <div className="h-1 w-full bg-gradient-to-r from-brand via-accent-cyan-bright to-accent-emerald-bright" />
            <div className="relative aspect-video w-full overflow-hidden bg-surface-dark">
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 44vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/70 via-transparent to-transparent"
              />
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-surface-dark-border px-5 py-4">
              <BrandLogo variant="dark" layout="mark" size="sm" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-surface-dark-foreground">
                  Six Specialized Engineering Divisions
                </p>
                <p className="font-mono text-[11px] text-surface-dark-muted">
                  Software &bull; AI &bull; Data Centers &bull; Security &bull; IoT
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
