import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import {
  PortfolioProcessShowcase,
  PortfolioProjectShowcase,
  PortfolioStoriesCarousel,
} from "@/components/portfolio";
import { JsonLd } from "@/components/seo";
import { Container } from "@/components/ui";
import { siteConfig } from "@/config/site";
import {
  getAllProjects,
  portfolioCategories,
  portfolioHubContent,
} from "@/content/projects";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/structured-data";
import { getAbsoluteUrl } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: portfolioHubContent.seo.title,
  description: portfolioHubContent.seo.description,
  path: "/portfolio",
  keywords: portfolioHubContent.seo.keywords,
});

const HERO_TECH_ICONS = [
  { name: "React", src: "/images/tech/react.svg" },
  { name: "Python", src: "/images/tech/python.svg" },
  { name: "Node.js", src: "/images/tech/nodejs.svg" },
  { name: "Go", src: "/images/tech/go.svg" },
  { name: "PyTorch", src: "/images/tech/pytorch.svg" },
  { name: "OpenCV", src: "/images/tech/opencv.svg" },
  { name: "Docker", src: "/images/tech/docker.svg" },
  { name: "GraphQL", src: "/images/tech/graphql.svg" },
  { name: "Tailwind CSS", src: "/images/tech/tailwindcss.svg" },
] as const;

export default function PortfolioPage() {
  const projects = getAllProjects();

  const structuredData = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Portfolio", path: "/portfolio" },
    ]),
    {
      "@context": "https://schema.org" as const,
      "@type": "CollectionPage",
      name: "GENZ DIGITAL Engineering Portfolio — Reference Demonstrations",
      description: portfolioHubContent.seo.description,
      url: getAbsoluteUrl("/portfolio"),
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${project.title} (Demonstration Project)`,
          description: project.summary,
          url: getAbsoluteUrl(project.canonicalPath),
        })),
      },
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* 1. Full-Bleed Electric Royal-Blue Hero + Bottom Tech Strip (Video 00:00 & 00:14) */}
      <section
        aria-labelledby="portfolio-hero-heading"
        className="relative overflow-x-clip bg-gradient-to-br from-[#1A58C8] via-[#1D63D8] to-[#164FB5] pt-12 pb-14 text-white md:pt-20 md:pb-16 lg:pt-24"
      >
        <Container>
          {/* Minimal Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex items-center gap-1.5 text-xs text-white/75"
          >
            <Link
              href="/"
              className="transition-opacity hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              Home
            </Link>
            <ChevronRight className="size-3.5 opacity-65" aria-hidden="true" />
            <span aria-current="page" className="font-medium text-white">
              Portfolio
            </span>
          </nav>

          {/* Main Display Title — Exact Homepage Typography (.text-hero-title & .text-hero-subtitle) */}
          <div className="max-w-4xl">
            <h1
              id="portfolio-hero-heading"
              className="text-hero-title text-balance text-white"
            >
              Full-Stack Engineering Portfolio Built for Custom Solutions
            </h1>

            <p className="text-hero-subtitle mt-6 max-w-2xl text-pretty text-white/85">
              Clearly labeled reference architecture demonstrations across
              custom software, applied AI, computer vision, data centers,
              intelligent surveillance, access control, and IoT automation.
            </p>
          </div>

          {/* Bottom Technology Stack Strip (Exact 00:00 Signature) */}
          <div className="mt-16 flex flex-col gap-6 border-t border-white/15 pt-8 md:mt-20 md:flex-row md:items-center md:justify-between">
            <p className="shrink-0 text-xs leading-snug text-white/75">
              We build with
              <br className="hidden md:inline" /> proven technologies
            </p>

            <ul
              aria-label="Core portfolio technologies"
              className="flex flex-wrap items-center gap-6 sm:gap-8 md:justify-end"
            >
              {HERO_TECH_ICONS.map((tech) => (
                <li
                  key={tech.name}
                  className="flex items-center gap-2 opacity-85 transition-opacity hover:opacity-100"
                  title={tech.name}
                >
                  <Image
                    src={tech.src}
                    alt={tech.name}
                    width={26}
                    height={26}
                    priority
                    className="size-6 object-contain brightness-0 invert sm:size-7"
                  />
                  <span className="sr-only">{tech.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 2. Pure White Interactive Project Showcase: Tablet + Floating Phone (Video 00:01–00:02) */}
      <section
        id="portfolio-catalog"
        aria-labelledby="portfolio-showcase-heading"
        className="bg-white py-20 md:py-28"
      >
        <Container>
          <div className="mx-auto max-w-5xl">
            <div className="mb-12 max-w-2xl">
              <h2
                id="portfolio-showcase-heading"
                className="text-section-display text-balance text-foreground"
              >
                We architect systems in
                <br />
                which teams believe
              </h2>
              <p className="text-capability-desc mt-5 text-muted-foreground">
                Every blueprint below is a clearly labeled GENZ DIGITAL
                reference demonstration — illustrating real architecture layers,
                security boundaries, and deliverables with zero fabricated
                client claims.
              </p>
            </div>

            <PortfolioProjectShowcase projects={projects} />
          </div>
        </Container>
      </section>

      {/* 3. Soft Ice-Tint "Process is key to our constant quality" Interactive Section (Video 00:03–00:05) */}
      <section
        aria-labelledby="portfolio-process-heading"
        className="bg-[#F7FAFC] py-20 md:py-28"
      >
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="portfolio-process-heading"
              className="text-section-display text-balance text-foreground"
            >
              Process is key to our
              <br />
              constant quality
            </h2>
            <p className="text-capability-desc mt-5 text-muted-foreground">
              We always focus on verifiable business goals. Explore each stage
              to see how every reference architecture moves from discovery to
              production handover.
            </p>
          </div>

          <PortfolioProcessShowcase />
        </Container>
      </section>

      {/* 4. Pure White Engineering Rigor Split Header + 4-Column Asymmetric Photo Mosaic (Video 00:06–00:07) */}
      <section
        aria-labelledby="portfolio-values-heading"
        className="bg-white py-20 md:py-28"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <h2
                id="portfolio-values-heading"
                className="text-section-display text-balance text-foreground"
              >
                We choose engineering
                <br />
                experience instead of
                <br />
                generic templates
              </h2>
            </div>

            <div className="lg:col-span-5 lg:col-start-8 lg:pt-2">
              <p className="text-capability-desc max-w-md text-foreground">
                Honesty and transparency are key values of GENZ DIGITAL.
              </p>

              {/* Verified Founder Attribution (Mirrors 00:06) */}
              <div className="mt-6 flex items-center gap-3.5">
                <div className="relative size-11 shrink-0 overflow-hidden rounded-full border border-border bg-surface-subtle">
                  <Image
                    src="/images/team/md-al-amin-founder-ceo.jpg"
                    alt={`${siteConfig.companyProfile.founderName} — ${siteConfig.companyProfile.founderDesignation}`}
                    fill
                    sizes="44px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="font-heading text-sm font-semibold text-foreground">
                    {siteConfig.companyProfile.founderName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {siteConfig.companyProfile.founderDesignation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Asymmetric Photo Mosaic (Exact 00:06–00:07 Visual Rhythm) */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {/* Col 1: Tall Feature Portrait */}
            <div className="relative h-[320px] overflow-hidden rounded-lg bg-surface-subtle lg:col-span-3 lg:h-[360px]">
              <Image
                src="/images/homepage/hero-software-real.webp"
                alt="Enterprise software architecture and TypeScript engineering workstation"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>

            {/* Col 2: Stacked 2 Landscape Frames */}
            <div className="flex flex-col gap-4 lg:col-span-3">
              <div className="relative h-[200px] overflow-hidden rounded-lg bg-surface-subtle lg:h-[212px]">
                <Image
                  src="/images/homepage/hero-infrastructure-real.webp"
                  alt="Structured enterprise Cat6A cabling and numbered patch panel"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative h-[132px] overflow-hidden rounded-lg bg-surface-subtle">
                <Image
                  src="/images/services/security-control-room.jpg"
                  alt="Surveillance command center and video analytics operations console"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Col 3: Wide Central Focal Visual */}
            <div className="relative h-[320px] overflow-hidden rounded-lg bg-surface-subtle lg:col-span-4 lg:h-[360px]">
              <Image
                src="/images/homepage/division-datacenter.webp"
                alt="High-availability enterprise data center server racks and optical fiber layout"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 34vw"
                className="object-cover"
              />
            </div>

            {/* Col 4: Stacked 2 Right-Edge Accent Frames */}
            <div className="grid grid-cols-2 gap-4 sm:col-span-2 lg:col-span-2 lg:flex lg:flex-col">
              <div className="relative h-[168px] overflow-hidden rounded-lg bg-surface-subtle lg:h-[172px]">
                <Image
                  src="/images/homepage/hero-iot-real.webp"
                  alt="Industrial IoT edge gateway and embedded sensor telemetry assembly"
                  fill
                  sizes="(max-width: 640px) 50vw, 18vw"
                  className="object-cover"
                />
              </div>
              <div className="relative h-[168px] overflow-hidden rounded-lg bg-surface-subtle lg:h-[172px]">
                <Image
                  src="/images/team/md-husne-jaman-shahed-co-founder.webp"
                  alt="MD Husne Jaman Shahed — Co-Founder of GENZ DIGITAL"
                  fill
                  sizes="(max-width: 640px) 50vw, 18vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Soft Cool-Tint 3-Column Reference Blueprints Carousel + Complete SSR Index (Video 00:08–00:09) */}
      <section
        aria-labelledby="portfolio-blueprints-heading"
        className="bg-[#F7F9FC] py-20 md:py-28"
      >
        <Container>
          <div className="mb-12 max-w-2xl">
            <h2
              id="portfolio-blueprints-heading"
              className="text-section-display text-balance text-foreground"
            >
              Reference Blueprints
              <br />
              Built to Scale
            </h2>
          </div>

          <PortfolioStoriesCarousel
            projects={projects}
            categoryCount={portfolioCategories.length}
          />

          {/* Compact Complete SSR Directory of All 10 Reference Demonstrations */}
          <div className="mt-16 border-t border-border pt-12">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-eyebrow text-brand-deep">
                  Complete Architecture Index
                </p>
                <h3 className="text-capability-title mt-2 text-foreground">
                  All {projects.length} Reference Demonstrations Across{" "}
                  {portfolioCategories.length} Domains
                </h3>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-deep transition-enterprise hover:underline"
              >
                <span>Explore Related Services</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {projects.map((project, index) => (
                <Link
                  key={project.slug}
                  href={project.canonicalPath}
                  className="group flex flex-col justify-between rounded-xl border border-border bg-white p-5 shadow-enterprise-xs transition-enterprise hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-enterprise-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-medium tracking-wider text-brand-deep uppercase">
                        {String(index + 1).padStart(2, "0")} ·{" "}
                        {project.categoryLabel}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      />
                    </div>
                    <h4 className="mt-2.5 font-heading text-sm font-medium leading-snug text-foreground transition-enterprise group-hover:text-primary">
                      {project.title}
                    </h4>
                  </div>

                  <p className="mt-4 font-mono text-[10px] text-muted-foreground">
                    {project.demonstrationLabel}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Bold Electric Royal-Blue "Excited to get started?" Closing CTA Band (Video 00:09–00:10) */}
      <section
        aria-labelledby="portfolio-cta-heading"
        className="bg-gradient-to-br from-[#1A58C8] via-[#1D63D8] to-[#164FB5] py-16 text-white md:py-24"
      >
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2
                id="portfolio-cta-heading"
                className="text-section-display text-white"
              >
                Excited to
                <br />
                get started?
              </h2>
              <p className="text-capability-desc mt-4 text-white/85">
                Share your software roadmap, AI workflow goals, or facility
                infrastructure requirements with GENZ DIGITAL&apos;s engineers.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/70 px-8 text-sm font-medium text-white transition-enterprise hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1D63D8]"
              >
                Get Free Consultation
              </Link>
              <Link
                href="/contact#inquiry-form"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#7CE8BE] px-8 text-sm font-semibold text-[#064E3B] shadow-enterprise-md transition-enterprise hover:bg-[#95F0CC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1D63D8]"
              >
                Schedule a Meeting
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
