import type { Metadata } from "next";
import { BlogIndexBrowser } from "@/components/blog";
import { JsonLd } from "@/components/seo";
import { Container } from "@/components/ui";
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
    "Original, practical engineering articles from GENZ DIGITAL covering enterprise software, AI automation, computer vision, video analytics, IT infrastructure, data centers, networking, CCTV, access control, and IoT smart systems.",
  path: "/blog",
  keywords: [
    "GENZ DIGITAL blog",
    "software engineering insights Bangladesh",
    "AI automation and computer vision articles",
    "data center and IT infrastructure guides",
    "CCTV access control and IoT engineering blog",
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

      {/* 1. Compact Blue Hero Consistent with Services, About & Portfolio Pages */}
      <section
        aria-labelledby="blog-hero-heading"
        className="services-hero-compact"
      >
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold tracking-[0.16em] text-white/80 uppercase">
              Our Blog
            </p>

            <h1
              id="blog-hero-heading"
              className="services-hero-title mt-3 text-balance"
            >
              Engineering insights and practical architecture guides
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/88 sm:text-lg">
              Practical technical guides and architectural notes from GENZ
              DIGITAL engineers across software, AI, infrastructure, physical
              security, and IoT.
            </p>
          </div>
        </Container>
      </section>

      {/* 2. Clean Articles Directory */}
      <section
        id="articles-directory"
        aria-labelledby="blog-articles-heading"
        className="bg-[#F8F8FC] py-16 sm:py-20"
      >
        <Container>
          <h2 id="blog-articles-heading" className="sr-only">
            Published Engineering Articles
          </h2>

          <BlogIndexBrowser categories={blogCategories} posts={posts} />
        </Container>
      </section>
    </>
  );
}
