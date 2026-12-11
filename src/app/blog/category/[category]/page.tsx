import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { ArticleCard } from "@/components/blog";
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
import {
  blogCategories,
  getAllBlogCategorySlugs,
  getBlogCategoryBySlug,
} from "@/content/blog/categories";
import { getBlogPostsByCategory } from "@/lib/blog";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/structured-data";
import { cn, getAbsoluteUrl } from "@/lib/utils";

interface BlogCategoryPageProps {
  readonly params: Promise<{
    readonly category: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllBlogCategorySlugs().map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: BlogCategoryPageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getBlogCategoryBySlug(slug);

  if (!category) {
    return createPageMetadata({
      title: "Category Not Found",
      description: "The requested blog category could not be found.",
      path: `/blog/category/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: `${category.label} Articles & Engineering Guides`,
    description: category.seoDescription,
    path: `/blog/category/${category.slug}`,
    keywords: [
      `${category.label} blog Bangladesh`,
      `${category.label} engineering guides`,
      `GENZ DIGITAL ${category.label}`,
    ],
  });
}

export default async function BlogCategoryPage({
  params,
}: BlogCategoryPageProps) {
  const { category: slug } = await params;
  const category = getBlogCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const { primary, crossDisciplinary } = getBlogPostsByCategory(category.slug);
  const combined = [...primary, ...crossDisciplinary];

  const structuredData = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: category.label, path: `/blog/category/${category.slug}` },
    ]),
    {
      "@context": "https://schema.org" as const,
      "@type": "CollectionPage",
      name: `${category.label} — GENZ DIGITAL Engineering Blog`,
      description: category.seoDescription,
      url: getAbsoluteUrl(`/blog/category/${category.slug}`),
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: combined.length,
        itemListElement: combined.map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: post.title,
          url: getAbsoluteUrl(post.canonicalPath),
        })),
      },
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* 1. Category Hero */}
      <Section
        surface="dark"
        pattern="grid-radial"
        spacing="default"
        bordered="bottom"
        aria-labelledby="category-hero-heading"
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
          <Link
            href="/blog"
            className="transition-enterprise hover:text-surface-dark-foreground"
          >
            Blog
          </Link>
          <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
          <span className="text-surface-dark-foreground" aria-current="page">
            {category.label}
          </span>
        </nav>

        <div className="max-w-3xl">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Badge variant="dark-tech">Blog Category</Badge>
            <Badge variant="dark">
              {combined.length}{" "}
              {combined.length === 1 ? "Relevant Guide" : "Relevant Guides"}
            </Badge>
          </div>

          <h1
            id="category-hero-heading"
            className="text-balance text-3xl font-semibold tracking-tight text-surface-dark-foreground sm:text-4xl lg:text-5xl"
          >
            {category.label} Insights &amp; Engineering Guides
          </h1>

          <p className="mt-4 text-base leading-relaxed text-surface-dark-muted sm:text-lg">
            {category.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href={category.primaryServiceHref}>
                Explore {category.primaryServiceLabel}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-surface-dark-border bg-transparent text-surface-dark-foreground hover:bg-white/10 hover:text-surface-dark-foreground"
            >
              <Link href="/blog">
                <ArrowLeft aria-hidden="true" />
                All Blog Articles
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      {/* 2. Matching Articles */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="category-articles-heading"
      >
        <SectionHeader
          eyebrow={category.label}
          title="Published Guides Covering This Domain"
          description="Includes dedicated articles filed directly under this topic along with cross-disciplinary engineering guides covering adjacent architecture layers."
          titleId="category-articles-heading"
          className="mb-10"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {primary.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
          {crossDisciplinary.map((post) => (
            <ArticleCard
              key={post.slug}
              post={post}
              secondaryLabel="Cross-Disciplinary"
            />
          ))}
        </div>
      </Section>

      {/* 3. All Category Navigation Strip */}
      <Section
        surface="subtle"
        spacing="compact"
        bordered="bottom"
        aria-labelledby="category-switcher-heading"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="category-switcher-heading"
              className="text-lg font-semibold text-foreground"
            >
              Explore All {blogCategories.length} Blog Categories
            </h2>
            <ActionLink href="/blog" withArrow size="sm">
              Back to Blog Home
            </ActionLink>
          </div>

          <div className="flex flex-wrap gap-2">
            {blogCategories.map((item) => {
              const isCurrent = item.slug === category.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/blog/category/${item.slug}`}
                  aria-current={isCurrent ? "page" : undefined}
                  className={cn(
                    "inline-flex items-center rounded-md border px-3 py-1.5 text-xs font-medium transition-enterprise",
                    isCurrent
                      ? "border-brand bg-brand text-brand-foreground"
                      : "border-border bg-card text-foreground hover:border-brand/40 hover:text-brand",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </Section>

      {/* 4. Service Connection + Consultation CTA */}
      <Section
        surface="canvas"
        spacing="default"
        aria-labelledby="category-service-cta-heading"
      >
        <Panel
          variant="dark"
          className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center"
        >
          <div className="max-w-2xl space-y-2">
            <Badge variant="dark-tech">Applied Engineering</Badge>
            <h2
              id="category-service-cta-heading"
              className="text-xl font-semibold text-surface-dark-foreground sm:text-2xl"
            >
              Need Hands-On Support with {category.label}?
            </h2>
            <p className="text-sm leading-relaxed text-surface-dark-muted">
              Explore our {category.primaryServiceLabel} practice or schedule a
              technical consultation with GENZ DIGITAL&apos;s engineers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href="/contact">
                Get a Free Consultation
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </Panel>
      </Section>
    </>
  );
}
