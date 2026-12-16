import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ArticleCard } from "@/components/blog";
import { JsonLd } from "@/components/seo";
import { Container } from "@/components/ui";
import { siteConfig } from "@/config/site";
import {
  blogCategories,
  getAllBlogCategorySlugs,
  getBlogCategoryBySlug,
} from "@/content/blog/categories";
import { getBlogPostsByCategory } from "@/lib/blog";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/structured-data";
import { getAbsoluteUrl } from "@/lib/utils";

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

      {/* 1. Compact Blue Hero Consistent with Blog & Services Pages */}
      <section
        aria-labelledby="category-hero-heading"
        className="services-hero-compact"
      >
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold tracking-[0.16em] text-white/80 uppercase">
              Blog Category
            </p>

            <h1
              id="category-hero-heading"
              className="services-hero-title mt-3 text-balance"
            >
              {category.label}
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/88 sm:text-lg">
              {category.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href={category.primaryServiceHref}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-[#0F2547] shadow-enterprise-md transition-enterprise hover:bg-brand-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand"
              >
                <span>Explore {category.primaryServiceLabel}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>

              <Link
                href="/blog"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/65 px-7 text-sm font-medium text-white transition-enterprise hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span>All Articles</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Matching Articles */}
      <section
        aria-labelledby="category-articles-heading"
        className="bg-[#F8F8FC] py-16 sm:py-20"
      >
        <Container>
          <h2 id="category-articles-heading" className="sr-only">
            Published {category.label} Articles
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {primary.map((post, index) => (
              <ArticleCard
                key={post.slug}
                post={post}
                priority={index === 0}
              />
            ))}
            {crossDisciplinary.map((post) => (
              <ArticleCard
                key={post.slug}
                post={post}
                secondaryLabel="Related Topic"
              />
            ))}
          </div>

          {/* Compact Topic Switcher */}
          <div className="mt-14 border-t border-border pt-10">
            <h2 className="font-heading text-lg font-medium text-[#0f2547]">
              Browse Other Topics
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {blogCategories.map((item) => {
                const isCurrent = item.slug === category.slug;
                return (
                  <Link
                    key={item.slug}
                    href={`/blog/category/${item.slug}`}
                    aria-current={isCurrent ? "page" : undefined}
                    data-selected={isCurrent ? "true" : "false"}
                    className="contact-pill focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="contact-pill-label">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
