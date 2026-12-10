import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, ChevronRight, Clock } from "lucide-react";
import { BlogIndexBrowser, formatArticleDate } from "@/components/blog";
import { JsonLd } from "@/components/seo";
import {
  ActionLink,
  Badge,
  Button,
  Panel,
  Section,
  SectionHeader,
} from "@/components/ui";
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
  const featuredPost = posts.find((post) => post.featured) ?? posts[0];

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

      {/* 1. Blog Hero + Featured Article */}
      <Section
        surface="dark"
        pattern="grid-radial"
        spacing="default"
        bordered="bottom"
        aria-labelledby="blog-hero-heading"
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
            Blog
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <Badge variant="dark-tech">
                Engineering Blog &amp; Technical Insights
              </Badge>
              <Badge variant="dark">MDX Editorial</Badge>
            </div>

            <h1
              id="blog-hero-heading"
              className="text-balance text-3xl font-semibold tracking-tight text-surface-dark-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]"
            >
              Practical Architecture Guides Written for Real Operational
              Challenges.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-surface-dark-muted sm:text-lg">
              Original technical notes from GENZ DIGITAL&apos;s engineers across
              software, applied AI, video analytics, data centers, networking,
              physical security, IoT, and IT consultancy — focused on solving
              real customer problems rather than buzzwords.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <a href="#articles-directory">
                  Browse Articles
                  <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-surface-dark-border bg-transparent text-surface-dark-foreground hover:bg-white/10 hover:text-surface-dark-foreground"
              >
                <a href="#blog-categories">Explore 12 Categories</a>
              </Button>
            </div>
          </div>

          {/* Featured Editorial Spotlight */}
          {featuredPost ? (
            <div className="lg:col-span-6">
              <article className="overflow-hidden rounded-lg border border-surface-dark-border bg-surface-dark-elevated shadow-enterprise-lg">
                <Link
                  href={featuredPost.canonicalPath}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="relative block aspect-[16/9] w-full overflow-hidden border-b border-surface-dark-border"
                >
                  <Image
                    src={featuredPost.featuredImage.src}
                    alt={featuredPost.featuredImage.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/80 via-surface-dark/20 to-transparent"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <Badge variant="dark-tech">Featured Briefing</Badge>
                    <Badge variant="dark">{featuredPost.category}</Badge>
                  </div>
                </Link>

                <div className="space-y-3 p-6">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-surface-dark-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="size-3.5" aria-hidden="true" />
                      <time dateTime={featuredPost.publishedAt}>
                        {formatArticleDate(featuredPost.publishedAt)}
                      </time>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {featuredPost.readingTimeMinutes} min read
                    </span>
                  </div>

                  <h2 className="text-xl font-semibold leading-snug text-surface-dark-foreground">
                    <Link
                      href={featuredPost.canonicalPath}
                      className="transition-enterprise hover:text-accent-cyan-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {featuredPost.title}
                    </Link>
                  </h2>

                  <p className="text-sm leading-relaxed text-surface-dark-muted">
                    {featuredPost.excerpt}
                  </p>

                  <div className="pt-2">
                    <Link
                      href={featuredPost.canonicalPath}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-cyan-bright transition-enterprise hover:underline"
                    >
                      <span>Read Featured Guide</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          ) : null}
        </div>
      </Section>

      {/* 2. Search & Category Filterable Articles Directory */}
      <Section
        id="articles-directory"
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="blog-articles-heading"
      >
        <SectionHeader
          eyebrow="Published Technical Articles"
          title="Search & Filter Engineering Guides"
          description="Every article addresses concrete deployment, architecture, or governance problems faced by growing businesses and industrial facilities."
          titleId="blog-articles-heading"
          className="mb-10"
        />

        <BlogIndexBrowser categories={blogCategories} posts={posts} />
      </Section>

      {/* 3. All 12 Crawlable Blog Category Pages */}
      <Section
        id="blog-categories"
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="blog-categories-heading"
      >
        <SectionHeader
          eyebrow="Editorial Topics"
          title="Browse All Twelve Engineering Categories"
          description="Dedicated topic archives organized across GENZ DIGITAL's core software, AI, infrastructure, security, IoT, and advisory domains."
          titleId="blog-categories-heading"
          className="mb-10"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {blogCategories.map((category) => {
            const matchingCount = posts.filter(
              (post) =>
                post.categorySlug === category.slug ||
                post.secondaryCategories.includes(category.slug),
            ).length;

            return (
              <Panel
                key={category.slug}
                variant="default"
                className="flex flex-col justify-between space-y-3 p-5"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-foreground">
                      <Link
                        href={`/blog/category/${category.slug}`}
                        className="transition-enterprise hover:text-brand"
                      >
                        {category.label}
                      </Link>
                    </h3>
                    <Badge variant="tech">
                      {matchingCount}{" "}
                      {matchingCount === 1 ? "Guide" : "Guides"}
                    </Badge>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {category.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-3">
                  <ActionLink
                    href={`/blog/category/${category.slug}`}
                    withArrow
                    size="sm"
                  >
                    View Topic
                  </ActionLink>
                  <Link
                    href={category.primaryServiceHref}
                    className="text-xs font-medium text-muted-foreground transition-enterprise hover:text-brand"
                  >
                    Related Service
                  </Link>
                </div>
              </Panel>
            );
          })}
        </div>
      </Section>

      {/* 4. Consultation CTA */}
      <Section
        surface="dark"
        pattern="grid-radial"
        spacing="default"
        aria-labelledby="blog-cta-heading"
      >
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex justify-center">
            <Badge variant="dark-tech">Engineering Consultation</Badge>
          </div>
          <h2
            id="blog-cta-heading"
            className="text-balance text-2xl font-semibold tracking-tight text-surface-dark-foreground sm:text-3xl lg:text-4xl"
          >
            Have a Specific Architecture or Infrastructure Question?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-surface-dark-muted sm:text-lg">
            Connect directly with GENZ DIGITAL&apos;s engineers for practical,
            vendor-neutral advice tailored to your organization.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/contact">
                Get a Free Consultation
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-surface-dark-border bg-transparent text-surface-dark-foreground hover:bg-white/10 hover:text-surface-dark-foreground"
            >
              <Link href="/case-studies">Explore Case Studies</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
