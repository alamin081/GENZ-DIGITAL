import fs from "node:fs";
import path from "node:path";
import { getBlogAuthor } from "@/content/blog/authors";
import { getBlogCategoryBySlug } from "@/content/blog/categories";
import type {
  BlogCategorySlug,
  BlogPost,
  BlogServiceRef,
  ServiceSlug,
} from "@/types";
import {
  estimateReadingTime,
  parseFrontmatter,
  parseMdxBody,
} from "./mdx-parser";

const BLOG_CONTENT_DIR = path.join(process.cwd(), "content", "blog");

let cachedPosts: readonly BlogPost[] | null = null;

function asString(
  value: string | readonly string[] | boolean | undefined,
  fallback = "",
): string {
  return typeof value === "string" ? value : fallback;
}

function asStringArray(
  value: string | readonly string[] | boolean | undefined,
): readonly string[] {
  return Array.isArray(value) ? value : [];
}

function parseServiceRefs(entries: readonly string[]): readonly BlogServiceRef[] {
  const refs: BlogServiceRef[] = [];
  for (const entry of entries) {
    const [divisionSlug, serviceSlug] = entry.split("/");
    if (divisionSlug && serviceSlug) {
      refs.push({
        divisionSlug: divisionSlug as ServiceSlug,
        serviceSlug,
      });
    }
  }
  return refs;
}

function loadPostsFromDisk(): readonly BlogPost[] {
  if (!fs.existsSync(BLOG_CONTENT_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(BLOG_CONTENT_DIR)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .sort();

  const posts: BlogPost[] = [];

  for (const file of files) {
    const raw = fs.readFileSync(path.join(BLOG_CONTENT_DIR, file), "utf8");
    const { data, body } = parseFrontmatter(raw);
    const slug = asString(data.slug, file.replace(/\.mdx?$/, ""));
    const categorySlug = asString(
      data.category,
      "technology-trends",
    ) as BlogCategorySlug;
    const categoryMeta = getBlogCategoryBySlug(categorySlug);
    const secondaryCategories = asStringArray(
      data.secondaryCategories,
    ) as readonly BlogCategorySlug[];

    const { wordCount, readingTimeMinutes } = estimateReadingTime(body);
    const { blocks, toc } = parseMdxBody(body);
    const authorId = asString(data.authorId, "software-architecture-team");

    const title = asString(data.title);
    const excerpt = asString(data.excerpt);
    const publishedAt = asString(data.publishedAt, "2026-12-01");
    const updatedAtRaw = asString(data.updatedAt);

    posts.push({
      slug,
      canonicalPath: `/blog/${slug}`,
      title,
      excerpt,
      category: categoryMeta?.label ?? "Technology Trends",
      categorySlug,
      secondaryCategories,
      tags: asStringArray(data.tags),
      publishedAt,
      updatedAt: updatedAtRaw || undefined,
      readingTimeMinutes,
      wordCount,
      authorId,
      author: getBlogAuthor(authorId),
      featured: data.featured === true,
      featuredImage: {
        src: asString(data.imageSrc, "/images/homepage/hero-systems.jpg"),
        alt: asString(data.imageAlt, title),
        caption: asString(data.imageCaption),
      },
      seo: {
        title: asString(data.seoTitle, title),
        description: asString(data.seoDescription, excerpt),
        keywords: asStringArray(data.keywords),
      },
      toc,
      blocks,
      relatedServices: parseServiceRefs(asStringArray(data.relatedServices)),
    });
  }

  // Sort newest first by updatedAt ?? publishedAt
  posts.sort((a, b) => {
    const dateA = a.updatedAt ?? a.publishedAt;
    const dateB = b.updatedAt ?? b.publishedAt;
    return dateB.localeCompare(dateA);
  });

  return posts;
}

export function getAllBlogPosts(): readonly BlogPost[] {
  if (cachedPosts === null) {
    cachedPosts = loadPostsFromDisk();
  }
  return cachedPosts;
}

export function getAllBlogSlugs(): readonly string[] {
  return getAllBlogPosts().map((post) => post.slug);
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getAllBlogPosts().find((post) => post.slug === slug);
}

export function getBlogPostsByCategory(categorySlug: BlogCategorySlug): {
  readonly primary: readonly BlogPost[];
  readonly crossDisciplinary: readonly BlogPost[];
} {
  const all = getAllBlogPosts();
  return {
    primary: all.filter((post) => post.categorySlug === categorySlug),
    crossDisciplinary: all.filter(
      (post) =>
        post.categorySlug !== categorySlug &&
        post.secondaryCategories.includes(categorySlug),
    ),
  };
}

export function getRelatedBlogPosts(
  currentPost: BlogPost,
  limit = 3,
): readonly BlogPost[] {
  const others = getAllBlogPosts().filter(
    (post) => post.slug !== currentPost.slug,
  );

  const scored = others.map((candidate) => {
    let score = 0;
    if (candidate.categorySlug === currentPost.categorySlug) score += 4;
    if (candidate.secondaryCategories.includes(currentPost.categorySlug))
      score += 3;
    if (currentPost.secondaryCategories.includes(candidate.categorySlug))
      score += 3;
    for (const cat of candidate.secondaryCategories) {
      if (currentPost.secondaryCategories.includes(cat)) score += 1;
    }
    for (const tag of candidate.tags) {
      if (currentPost.tags.includes(tag)) score += 1;
    }
    return { candidate, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((item) => item.candidate);
}
