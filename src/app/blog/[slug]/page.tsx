import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetailTemplate } from "@/components/blog";
import {
  getAllBlogSlugs,
  getBlogPostBySlug,
  getRelatedBlogPosts,
} from "@/lib/blog";
import { createPageMetadata } from "@/lib/seo";

interface BlogArticlePageProps {
  readonly params: Promise<{
    readonly slug: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return createPageMetadata({
      title: "Article Not Found",
      description: "The requested engineering article could not be found.",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: post.seo.title,
    description: post.seo.description,
    path: post.canonicalPath,
    keywords: post.seo.keywords,
    openGraphType: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt ?? post.publishedAt,
    authors: [post.author.name],
    section: post.category,
    tags: post.tags,
    openGraphImage: {
      url: post.featuredImage.src,
      alt: post.featuredImage.alt,
    },
  });
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedBlogPosts(post, 3);

  return <ArticleDetailTemplate post={post} relatedPosts={relatedPosts} />;
}
