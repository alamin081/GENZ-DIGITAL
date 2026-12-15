import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { BlogIndexBrowser, BlogNewsletterForm } from "@/components/blog";
import { JsonLd } from "@/components/seo";
import { Button, Container } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { blogCategories } from "@/content/blog/categories";
import { getAllBlogPosts } from "@/lib/blog";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/structured-data";
import { getAbsoluteUrl } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title:
    "Engineering Blog & Insights — Software, AI, Infrastructure, Security & IoT",
  description:
    "Original, practical engineering articles from GENZ DIGITAL covering enterprise software, AI automation, computer vision, video analytics, data centers, networking, CCTV, access control, IoT, and IT consultancy.",
  path: "/blog",
  keywords: [
    "GENZ DIGITAL blog",
    "software engineering insights Bangladesh",
    "AI automation and computer vision articles",
    "data center and IT infrastructure guides",
    "CCTV access control and IT consultancy blog",
  ],
});

export default function BlogPage() {
  const posts = getAllBlogPosts();

  const structuredData = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
    ]),
    {
      "@context": "https://schema.org" as const,
      "@type": "Blog",
      name: `${siteConfig.name} Engineering Blog & Insights`,
      description:
        "Original, practical technical guides and architectural perspectives from GENZ DIGITAL's multidisciplinary engineering teams.",
      url: getAbsoluteUrl("/blog"),
      inLanguage: siteConfig.language,
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      blogPost: posts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        url: getAbsoluteUrl(post.canonicalPath),
        datePublished: post.publishedAt,
        dateModified: post.updatedAt ?? post.publishedAt,
        articleSection: post.category,
      })),
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* 1. Light Architectural Editorial Hero (Ref 1 Bento Hero + Ref 2 Breadcrumb Pill) */}
      <section
        aria-labelledby="blog-hero-heading"
        className="blog-hero-backdrop relative overflow-x-clip border-b border-border py-14 md:py-20 lg:py-24"
      >
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full border border-amber-200/80 bg-[#FEF5E7] px-3.5 py-1 text-xs font-semibold text-[#9A5B04]">
                  Our Blogs
                </span>

                <nav
                  aria-label="Breadcrumb"
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1 text-xs font-medium text-primary-foreground shadow-enterprise-xs"
                >
                  <Link
                    href="/"
                    className="transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                  >
                    Home
                  </Link>
                  <ChevronRight
                    className="size-3 opacity-80"
                    aria-hidden="true"
                  />
                  <span aria-current="page" className="font-semibold">
                    Blog
                  </span>
                </nav>
              </div>

              <h1
                id="blog-hero-heading"
                className="mt-5 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[46px] lg:leading-[1.12]"
              >
                Get updated with latest engineering news and insights
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-[17px]">
                Original architecture notes, deployment guides, and practical
                technical perspectives from GENZ DIGITAL&apos;s engineers across
                software, applied AI, infrastructure, physical security, and
                IoT.
              </p>

              <BlogNewsletterForm />
            </div>

            {/* Right Sculpted 2x2 Quarter-Arch Bento Collage (Signature of Ref 1) */}
            <div className="lg:col-span-6">
              <div className="mx-auto grid max-w-lg grid-cols-2 items-start gap-4 sm:gap-5 lg:ml-auto lg:mr-0">
                {/* Collage Column 1 */}
                <div className="space-y-4 sm:space-y-5">
                  <div className="flex min-h-[196px] flex-col justify-end rounded-tl-2xl rounded-tr-[68px] rounded-b-2xl border border-brand-border/70 bg-gradient-to-br from-[#DCEEFF] via-[#EAF4FF] to-[#D1E6FF] p-6 shadow-enterprise-sm sm:min-h-[228px] sm:p-7">
                    <p className="font-heading text-4xl font-bold tracking-tight text-[#0F2547] tabular-nums sm:text-5xl">
                      38
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-[#16366B]">
                      Specialized Services
                    </p>
                    <p className="mt-0.5 text-xs text-[#1668B8]">
                      Across 6 Core Divisions
                    </p>
                  </div>

                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-2xl rounded-br-2xl rounded-bl-[60px] border border-border/80 bg-surface-subtle shadow-enterprise-md">
                    <Image
                      src="/images/homepage/hero-infrastructure-real.webp"
                      alt="Structured enterprise Cat6A cabling and numbered server rack patch panel engineered by GENZ DIGITAL"
                      fill
                      priority
                      sizes="(max-width: 640px) 46vw, (max-width: 1024px) 240px, 260px"
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Collage Column 2 (Subtly Staggered) */}
                <div className="space-y-4 pt-6 sm:space-y-5 sm:pt-10">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-tl-[60px] rounded-tr-2xl rounded-b-2xl border border-border/80 bg-surface-subtle shadow-enterprise-md">
                    <Image
                      src="/images/homepage/hero-software-real.webp"
                      alt="Enterprise software codebase and system architecture engineering workstation"
                      fill
                      priority
                      sizes="(max-width: 640px) 46vw, (max-width: 1024px) 240px, 260px"
                      className="object-cover"
                    />
                  </div>

                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-tl-2xl rounded-tr-[64px] rounded-b-2xl border border-border/80 bg-surface-subtle shadow-enterprise-md">
                    <Image
                      src="/images/team/md-al-amin-founder-ceo.jpg"
                      alt="MD AL AMIN — Founder and CEO of GENZ DIGITAL"
                      fill
                      priority
                      sizes="(max-width: 640px) 46vw, (max-width: 1024px) 240px, 260px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Deep Midnight-Navy "Resources and insights" Editorial Band */}
      <section
        id="articles-directory"
        aria-labelledby="blog-resources-heading"
        className="blog-editorial-dark relative overflow-x-clip py-16 text-white md:py-24"
      >
        <Container className="relative">
          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="blog-resources-heading"
                className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
              >
                Resources and insights
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                The latest engineering guides, system architecture notes, and
                practical field perspectives.
              </p>
            </div>
            <p className="font-mono text-xs text-slate-400">
              {posts.length} Published{" "}
              {posts.length === 1 ? "Guide" : "Guides"} •{" "}
              {blogCategories.length} Engineering Topics
            </p>
          </div>

          <BlogIndexBrowser categories={blogCategories} posts={posts} />

          {/* Crawlable Topic Archives Directory Strip (Preserves 100% SSR SEO Category Links) */}
          <div
            id="blog-topic-archives"
            className="mt-16 border-t border-white/10 pt-10"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] font-medium tracking-widest text-accent-cyan-bright uppercase">
                  Topic Archives
                </p>
                <h3 className="mt-1 text-lg font-semibold text-white">
                  Browse Dedicated Engineering Category Pages
                </h3>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-cyan-bright transition-enterprise hover:underline"
              >
                <span>Explore Related Services</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-wrap gap-2">
              {blogCategories.map((category) => {
                const count = posts.filter(
                  (post) =>
                    post.categorySlug === category.slug ||
                    post.secondaryCategories.includes(category.slug),
                ).length;

                return (
                  <Link
                    key={category.slug}
                    href={`/blog/category/${category.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-enterprise hover:border-brand hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>{category.label}</span>
                    <span className="font-mono text-[10px] opacity-75">
                      {count}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Light Architectural Bento Consultation CTA (Exact Ref 1 Bottom Band) */}
      <section
        aria-labelledby="blog-cta-heading"
        className="blog-cta-backdrop relative overflow-x-clip border-t border-border py-16 md:py-24"
      >
        {/* Subtle Geometric Corner Accent Motif (Ref 1 Echo in GENZ Palette) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 180"
          className="pointer-events-none absolute top-0 left-0 hidden h-40 w-40 opacity-80 lg:block"
        >
          <path d="M0 0 H76 A76 76 0 0 1 0 76 Z" fill="#DDF3EA" />
          <path d="M76 0 H152 A76 76 0 0 1 76 76 Z" fill="#DCEEFF" />
          <circle cx="114" cy="114" r="36" fill="#E3ECFF" />
        </svg>

        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Consultation Copy */}
            <div className="lg:col-span-5">
              <h2
                id="blog-cta-heading"
                className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:leading-[1.15]"
              >
                Accelerate Your Software &amp; Infrastructure Potential with Us
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Have a concrete architecture, AI workflow, data center, or
                security integration question? Speak directly with GENZ
                DIGITAL&apos;s engineers for vendor-neutral guidance tailored to
                your organization.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button
                  asChild
                  size="lg"
                  className="rounded-lg bg-primary px-6 text-primary-foreground shadow-enterprise-sm hover:bg-brand-cobalt-hover"
                >
                  <Link href="/contact">
                    Book a Free Consultation
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-lg">
                  <Link href="/portfolio">Explore Engineering Portfolio</Link>
                </Button>
              </div>
            </div>

            {/* Right Asymmetric 5-Tile Sculpted Bento Collage (Ref 1 Bottom Collage) */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                {/* Left + Center Subgrid (8 cols) */}
                <div className="grid grid-cols-2 gap-4 sm:col-span-8">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-tl-[52px] rounded-tr-xl rounded-b-xl border border-border/80 bg-surface-subtle shadow-enterprise-sm">
                    <Image
                      src="/images/homepage/hero-iot-real.webp"
                      alt="Industrial IoT embedded circuit board and smart automation engineering"
                      fill
                      sizes="(max-width: 640px) 46vw, 240px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-col justify-end rounded-tl-xl rounded-tr-[52px] rounded-b-xl border border-brand-border/70 bg-gradient-to-br from-[#DCEEFF] via-[#EAF4FF] to-[#D1E6FF] p-5 shadow-enterprise-sm">
                    <p className="text-xs font-semibold text-[#1668B8]">
                      Engineering Scope
                    </p>
                    <p className="mt-1 font-heading text-3xl font-bold tracking-tight text-[#0F2547] tabular-nums sm:text-4xl">
                      06
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#16366B]">
                      Core Divisions
                    </p>
                  </div>

                  <div className="relative col-span-2 aspect-[16/9] w-full overflow-hidden rounded-tl-xl rounded-tr-[56px] rounded-b-xl border border-border/80 bg-surface-subtle shadow-enterprise-md">
                    <Image
                      src="/images/homepage/division-datacenter.webp"
                      alt="High-availability enterprise data center server racks and fiber infrastructure"
                      fill
                      sizes="(max-width: 640px) 92vw, 480px"
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Right Vertical Stack (4 cols) */}
                <div className="grid grid-cols-2 gap-4 sm:col-span-4 sm:flex sm:flex-col">
                  <div className="relative aspect-[4/5] w-full flex-1 overflow-hidden rounded-tl-xl rounded-tr-[52px] rounded-b-xl border border-border/80 bg-surface-subtle shadow-enterprise-md sm:aspect-auto sm:min-h-[190px]">
                    <Image
                      src="/images/team/md-husne-jaman-shahed-co-founder.webp"
                      alt="MD Husne Jaman Shahed — Co-Founder of GENZ DIGITAL"
                      fill
                      sizes="(max-width: 640px) 46vw, 240px"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-xl rounded-br-xl rounded-bl-[48px] border border-border/80 bg-surface-subtle shadow-enterprise-sm">
                    <Image
                      src="/images/homepage/division-ai.webp"
                      alt="Applied AI and intelligent workflow automation visual architecture"
                      fill
                      sizes="(max-width: 640px) 46vw, 240px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
