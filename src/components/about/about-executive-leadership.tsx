import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Globe,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Users,
} from "lucide-react";
import { Badge, BrandLogo, Button, Section } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { companyPhotographyContent } from "@/content/company-photography";

export function AboutExecutiveLeadership() {
  const { executive } = companyPhotographyContent;

  return (
    <Section
      surface="dark"
      spacing="default"
      pattern="grid-radial"
      bordered="bottom"
      aria-labelledby="about-executive-heading"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Left Column: Authentic Executive Portrait Command Frame */}
        <div className="min-w-0 lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-surface-dark-border/90 bg-surface-dark-elevated/95 shadow-enterprise-lg ring-1 ring-white/[0.05]">
            <div className="h-[2px] w-full bg-gradient-to-r from-brand via-accent-cyan-bright to-accent-emerald-bright" />

            <div className="flex items-center justify-between gap-3 border-b border-surface-dark-border/80 bg-surface-dark/55 px-4 py-2.5">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-accent-emerald-bright"
                />
                <span className="truncate font-mono text-[10px] tracking-[0.12em] text-surface-dark-muted uppercase">
                  Executive Profile // {executive.company}
                </span>
              </div>
              <span className="shrink-0 font-mono text-[10px] font-medium tracking-[0.12em] text-accent-cyan-bright uppercase">
                Verified Photo
              </span>
            </div>

            <div className="relative aspect-square w-full overflow-hidden bg-surface-dark">
              {executive.photo ? (
                <Image
                  src={executive.photo.src}
                  alt={executive.photo.alt}
                  fill
                  quality={85}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 75vw, 440px"
                  className={`object-cover ${executive.photo.objectPosition ?? "object-top"}`}
                />
              ) : (
                <div className="bg-grid-dark flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                  <span className="inline-flex size-20 items-center justify-center rounded-full border border-surface-dark-border bg-surface-dark-elevated font-heading text-2xl font-bold text-surface-dark-foreground">
                    MA
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-surface-dark-muted">
                    Executive Portrait Pending
                  </span>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/55 via-transparent to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 size-3 border-t border-l border-white/30"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 size-3 border-t border-r border-white/30"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 size-3 border-b border-l border-white/30"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-3 size-3 border-r border-b border-white/30"
              />
            </div>

            <div className="flex items-center gap-3.5 border-t border-surface-dark-border/80 px-5 py-4">
              <BrandLogo variant="dark" layout="mark" size="sm" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-surface-dark-foreground">
                  {executive.name}
                </p>
                <p className="truncate font-mono text-[11px] text-accent-cyan-bright">
                  {executive.designation}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Executive Identity, Direction & Direct Contact */}
        <div className="min-w-0 space-y-6 lg:col-span-7">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="dark-tech">Executive Leadership</Badge>
              <Badge variant="dark">Founder &amp; CEO</Badge>
            </div>

            <h2
              id="about-executive-heading"
              className="text-display-xl text-balance text-surface-dark-foreground"
            >
              {executive.name}
            </h2>

            <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent-cyan-bright sm:text-sm">
              {executive.designation} &bull; {executive.company}
            </p>

            {executive.currentIndustryRole ? (
              <p className="inline-flex items-center gap-2 text-xs font-medium text-surface-dark-muted sm:text-sm">
                <Briefcase
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-accent-emerald-bright"
                />
                <span>{executive.currentIndustryRole}</span>
              </p>
            ) : null}
          </div>

          {executive.biography ? (
            <div className="space-y-4">
              <p className="text-body-md text-pretty leading-relaxed text-surface-dark-muted">
                {executive.biography}
              </p>

              {executive.expertise.length > 0 ? (
                <div className="space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent-cyan-bright">
                    Core Focus Areas
                  </p>
                  <ul
                    aria-label="Founder core strengths"
                    className="flex flex-wrap gap-2"
                  >
                    {executive.expertise.map((skill) => (
                      <li
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-md border border-surface-dark-border/90 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-surface-dark-foreground"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="size-3.5 shrink-0 text-accent-emerald-bright"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="flex items-start gap-2.5 rounded-lg border border-surface-dark-border/80 bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-surface-dark-muted">
              <Info
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-accent-cyan-bright"
              />
              <span>
                Executive biography and detailed technical credentials for{" "}
                <strong className="font-medium text-surface-dark-foreground">
                  {executive.name}
                </strong>{" "}
                will be published here once supplied — no unverified details are
                shown.
              </span>
            </div>
          )}

          <div className="space-y-3 rounded-xl border border-surface-dark-border/85 bg-surface-dark-elevated/70 p-5 sm:p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent-cyan-bright">
              Leadership Direction &amp; Mission
            </p>
            <p className="text-body-md text-pretty text-surface-dark-foreground/95">
              &ldquo;{executive.missionStatement}&rdquo;
            </p>
            <p className="text-body-sm text-surface-dark-muted">
              {executive.visionStatement}
            </p>
          </div>

          <dl className="grid gap-3 border-y border-surface-dark-border/80 py-4 sm:grid-cols-3">
            <div className="space-y-1">
              <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-surface-dark-muted">
                <MapPin
                  aria-hidden="true"
                  className="size-3.5 text-accent-cyan-bright"
                />
                Operating Base
              </dt>
              <dd className="text-xs font-medium text-surface-dark-foreground">
                {siteConfig.address.streetAddress}
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-surface-dark-muted">
                <Users
                  aria-hidden="true"
                  className="size-3.5 text-accent-emerald-bright"
                />
                Team Structure
              </dt>
              <dd className="text-xs font-medium text-surface-dark-foreground">
                {siteConfig.companyProfile.teamSize} Team Members
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-surface-dark-muted">
                <Globe
                  aria-hidden="true"
                  className="size-3.5 text-accent-cyan-bright"
                />
                Official Domain
              </dt>
              <dd className="text-xs font-medium text-surface-dark-foreground">
                genzdigital.me
              </dd>
            </div>
          </dl>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              asChild
              variant="brand"
              size="lg"
              className="w-full sm:w-auto"
            >
              <Link href="/contact">
                Schedule a Consultation
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline-dark"
              size="lg"
              className="w-full sm:w-auto"
            >
              <a href={executive.contactEmailHref}>
                <Mail className="size-4" aria-hidden="true" />
                {executive.contactEmail}
              </a>
            </Button>

            <Button
              asChild
              variant="outline-dark"
              size="lg"
              className="w-full sm:w-auto"
            >
              <a
                href={executive.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle
                  className="size-4 text-accent-emerald-bright"
                  aria-hidden="true"
                />
                WhatsApp
                <ExternalLink className="size-3.5 opacity-70" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
