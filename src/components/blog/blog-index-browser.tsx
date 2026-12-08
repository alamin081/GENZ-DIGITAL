"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { Panel } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { BlogCategory, BlogCategorySlug, BlogPost } from "@/types";
import { ArticleCard } from "./article-card";

export interface BlogIndexBrowserProps {
  readonly categories: readonly BlogCategory[];
  readonly posts: readonly BlogPost[];
}

export function BlogIndexBrowser({ categories, posts }: BlogIndexBrowserProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<
    "all" | BlogCategorySlug
  >("all");

  const normalizedQuery = query.trim().toLowerCase();

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      activeCategory === "all" ||
      post.categorySlug === activeCategory ||
      post.secondaryCategories.includes(activeCategory);

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      post.title,
      post.excerpt,
      post.category,
      post.author.name,
      ...post.tags,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  return (
    <div className="space-y-8">
      {/* Search + Category Filter Controls */}
      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <label htmlFor="blog-search-input" className="sr-only">
              Search engineering articles
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="blog-search-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles by topic, protocol, or keyword..."
              className="h-10 w-full rounded-md border border-border bg-card pr-9 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-sm p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <p className="font-mono text-xs text-muted-foreground">
            Showing{" "}
            <strong className="font-semibold text-foreground">
              {filteredPosts.length}
            </strong>{" "}
            of {posts.length} original{" "}
            {posts.length === 1 ? "article" : "articles"}
          </p>
        </div>

        <div
          role="region"
          aria-label="Filter articles by category"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              activeCategory === "all"
                ? "border-brand bg-brand text-brand-foreground shadow-enterprise-xs"
                : "border-border bg-card text-foreground hover:border-brand/40 hover:bg-brand-tint/60",
            )}
          >
            <span>All Topics</span>
            <span
              className={cn(
                "rounded-sm px-1.5 py-0.5 font-mono text-[10px]",
                activeCategory === "all"
                  ? "bg-white/20 text-brand-foreground"
                  : "bg-surface-subtle text-muted-foreground",
              )}
            >
              {posts.length}
            </span>
          </button>

          {categories.map((category) => {
            const count = posts.filter(
              (post) =>
                post.categorySlug === category.slug ||
                post.secondaryCategories.includes(category.slug),
            ).length;
            const isActive = activeCategory === category.slug;

            return (
              <button
                key={category.slug}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category.slug)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "border-brand bg-brand text-brand-foreground shadow-enterprise-xs"
                    : "border-border bg-card text-foreground hover:border-brand/40 hover:bg-brand-tint/60",
                )}
              >
                <span>{category.label}</span>
                <span
                  className={cn(
                    "rounded-sm px-1.5 py-0.5 font-mono text-[10px]",
                    isActive
                      ? "bg-white/20 text-brand-foreground"
                      : "bg-surface-subtle text-muted-foreground",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Article Results Grid */}
      {filteredPosts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <Panel variant="subtle" className="py-12 text-center">
          <p className="text-base font-medium text-foreground">
            No articles match your current filter.
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try clearing your search term or switching back to All Topics.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("all");
            }}
            className="mt-4 inline-flex items-center rounded-md border border-border bg-card px-4 py-2 text-xs font-medium text-foreground transition-enterprise hover:border-brand/40 hover:text-brand"
          >
            Reset filters
          </button>
        </Panel>
      )}
    </div>
  );
}
