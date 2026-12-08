import { getAllBlogPosts } from "@/lib/blog";
import type { ArticleSummary } from "@/types";

export function getAllArticles(): readonly ArticleSummary[] {
  return getAllBlogPosts();
}
