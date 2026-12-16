import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { PortfolioSpotlightStage } from "@/components/portfolio";
import { JsonLd } from "@/components/seo";
import { Container } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { getAllProjects, portfolioHubContent } from "@/content/projects";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/structured-data";
import { getAbsoluteUrl } from "@/lib/utils";
import type { PortfolioProject } from "@/types";

export const metadata: Metadata = createPageMetadata({
  title: portfolioHubContent.seo.title,
  description: portfolioHubContent.seo.description,
  path: "/portfolio",
  keywords: portfolioHubContent.seo.keywords,
});

const PORTFOLIO_HERO_COLLAGE = [
  {
    src: "/images/portfolio/mimmart-grocery.jpg",
    alt: "MinMart online grocery e-commerce storefront",
    className: "about-collage-card about-collage-left",
  },
  {
    src: "/images/portfolio/kishwour-live.png",
    alt: "Kishwour live B2B export web platform for handmade Bangladeshi products",
    className: "about-collage-card about-collage-center",
  },
  {
    src: "/images/portfolio/us-export-house-live.png",
    alt: "US Export House live bilingual fashion e-commerce platform",
    className: "about-collage-card about-collage-right",
  },
] as const;

export default function PortfolioPage() {
  const projects = getAllProjects();

  const spotlightOrder = [
    "minmart-grocery-ecommerce-platform",
    "kishwour-handmade-products-export-platform",
    "us-export-house-bilingual-fashion-ecommerce",
  ] as const;
  const liveProjects = spotlightOrder
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is PortfolioProject => Boolean(p));
  const liveCount = liveProjects.length;

  const structuredData = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Portfolio", path: "/portfolio" },
    ]),
    {
      "@context": "https://schema.org" as const,
      "@type": "CollectionPage",
      name: "GENZ DIGITAL Engineering Portfolio — Live Projects & Reference Architectures",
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
          name: project.isDemonstration
            ? `${project.title} (Demonstration Project)`
            : project.title,
          description: project.summary,
          url: getAbsoluteUrl(project.canonicalPath),
        })),
      },
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* 1. Signature Blue Hero Matching About & Services Pages (.about-blue-hero + .about-collage) */}
      <section
        aria-labelledby="portfolio-hero-heading"
        className="about-blue-hero"
      >
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold tracking-[0.16em] text-white/80 uppercase">
              Our Portfolio
            </p>

            <h1
              id="portfolio-hero-heading"
              className="about-hero-display mt-4 text-balance"
            >
              Real digital platforms and systems built to drive results
            </h1>

            <p className="text-capability-desc mx-auto mt-5 max-w-2xl text-white/88">
              Explore live deployed e-commerce and B2B platforms alongside
              reference software, AI, infrastructure, and security architectures
              engineered by GENZ DIGITAL.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#projects-showcase"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-[#0F2547] shadow-enterprise-md transition-enterprise hover:bg-brand-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand"
              >
                <span>Explore Live Projects</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>

              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/65 px-7 text-sm font-medium text-white transition-enterprise hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand"
              >
                Start a Project
              </Link>
            </div>
          </div>

          {/* Signature 3-Photo Overlapping Collage Showcasing Live Projects */}
          <div className="about-collage">
            {PORTFOLIO_HERO_COLLAGE.map((photo, index) => (
              <div key={photo.src} className={photo.className}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  priority={index === 1}
                  sizes="(max-width: 768px) 92vw, 34vw"
                  className="object-cover object-top"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 2. "Projects that drive results" (Right After Hero on Soft Light Azure-Porcelain Canvas) */}
      <section
        id="projects-showcase"
        aria-labelledby="portfolio-projects-heading"
        className="bg-gradient-to-b from-[#F4F8FF] to-[#EEF5FF] py-16 md:py-24"
      >
        <Container>
          <div className="rounded-[28px] border border-[#DCE8F8] bg-white p-6 text-[#0F2547] shadow-[0_18px_50px_-18px_rgba(15,37,71,0.1)] sm:p-10 lg:p-12">
            {/* Top Header Row inside Light Container */}
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <h2
                id="portfolio-projects-heading"
                className="font-heading text-3xl font-normal leading-[1.06] tracking-[-0.03em] text-[#0F2547] sm:text-4xl lg:text-[48px]"
              >
                <span className="pl-6 text-[#1D63D8] sm:pl-10">Projects</span>{" "}
                that
                <br />
                drive results
              </h2>

              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#DCE8F8] bg-[#F4F8FF] px-4 py-1.5 text-xs font-medium text-[#1668B8]">
                <ArrowDown className="size-3" aria-hidden="true" />
                <span>{liveCount} Live Projects</span>
              </span>
            </div>

            <PortfolioSpotlightStage projects={liveProjects} />
          </div>
        </Container>
      </section>
    </>
  );
}
