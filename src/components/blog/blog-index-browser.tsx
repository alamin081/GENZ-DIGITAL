"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BlogCategory, BlogCategorySlug, BlogPost } from "@/types";
import { ArticleCard } from "./article-card";

const POSTS_PER_PAGE = 9;

export interface BlogIndexBrowserProps {
  readonly categories: readonly BlogCategory[];
  readonly posts: readonly BlogPost[];
}

export function BlogIndexBrowser({ categories, posts }: BlogIndexBrowserProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<
    "all" | BlogCategorySlug
  >("all");
  const [currentPage, setCurrentPage] = useState(1);

  const normalizedQuery = query.trim().toLowerCase();

  // Only surface categories that have at least one primary article to keep the filter clean
  const activeCategories = categories.filter((category) =>
    posts.some((post) => post.categorySlug === category.slug),
  );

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
      ...post.tags,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPosts.length / POSTS_PER_PAGE),
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE,
  );

  function handleCategoryChange(next: "all" | BlogCategorySlug) {
    setActiveCategory(next);
    setCurrentPage(1);
  }

  function handleQueryChange(next: string) {
    setQuery(next);
    setCurrentPage(1);
  }

  function handleResetFilters() {
    setQuery("");
    setActiveCategory("all");
    setCurrentPage(1);
  }

  return (
    <div className="space-y-10">
      {/* Clean Filter & Search Toolbar */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter articles by category"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            data-selected={activeCategory === "all" ? "true" : "false"}
            aria-pressed={activeCategory === "all"}
            onClick={() => handleCategoryChange("all")}
            className="contact-pill focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="contact-pill-label">All Articles</span>
          </button>

          {activeCategories.map((category) => {
            const isActive = activeCategory === category.slug;
            return (
              <button
                key={category.slug}
                type="button"
                data-selected={isActive ? "true" : "false"}
                aria-pressed={isActive}
                onClick={() => handleCategoryChange(category.slug)}
                className="contact-pill focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="contact-pill-label">{category.label}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full shrink-0 lg:w-72">
          <label htmlFor="blog-search-input" className="sr-only">
            Search articles
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="blog-search-input"
            type="search"
            value={query}
            onChange={(event) => handleQueryChange(event.target.value)}
            placeholder="Search articles..."
            className="h-10 w-full rounded-full border border-[#d8e2ee] bg-white pr-9 pl-10 text-sm text-[#0f2547] placeholder:text-slate-400 transition-enterprise hover:border-[#9bb8dd] focus:border-brand-deep focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
          {query ? (
            <button
              type="button"
              onClick={() => handleQueryChange("")}
              aria-label="Clear search query"
              className="absolute top-1/2 right-2.5 inline-flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-slate-500 transition-enterprise hover:bg-slate-100 hover:text-[#0f2547]"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      {/* 3-Column Editorial Article Grid */}
      {paginatedPosts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {paginatedPosts.map((post, index) => (
            <ArticleCard
              key={post.slug}
              post={post}
              priority={safePage === 1 && index === 0}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#e2e8f0] bg-white px-6 py-14 text-center shadow-enterprise-xs">
          <p className="font-heading text-lg font-medium text-[#0f2547]">
            No articles match your current filter.
          </p>
          <p className="mt-1.5 text-sm text-slate-600">
            Try clearing your search keyword or switching back to All Articles.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="services-see-all-btn mt-5"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Pagination (Only shown when there are multiple pages) */}
      {totalPages > 1 ? (
        <nav
          aria-label="Blog pagination"
          className="flex flex-wrap items-center justify-center gap-2 pt-2"
        >
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-[#d8e2ee] bg-white px-3.5 text-xs font-medium text-[#0f2547] transition-enterprise hover:border-brand-deep hover:text-brand-deep disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="size-3.5" aria-hidden="true" />
            <span>Prev</span>
          </button>

          {Array.from({ length: totalPages }, (_, index) => {
            const pageNumber = index + 1;
            const isCurrent = pageNumber === safePage;
            return (
              <button
                key={pageNumber}
                type="button"
                aria-current={isCurrent ? "page" : undefined}
                onClick={() => setCurrentPage(pageNumber)}
                className={cn(
                  "inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-xs font-medium transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isCurrent
                    ? "bg-brand-deep text-white shadow-enterprise-xs"
                    : "border border-[#d8e2ee] bg-white text-slate-600 hover:border-brand-deep hover:text-brand-deep",
                )}
              >
                {pageNumber}
              </button>
            );
          })}

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() =>
              setCurrentPage((p) => Math.min(totalPages, p + 1))
            }
            className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-[#d8e2ee] bg-white px-3.5 text-xs font-medium text-[#0f2547] transition-enterprise hover:border-brand-deep hover:text-brand-deep disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Next</span>
            <ChevronRight className="size-3.5" aria-hidden="true" />
          </button>
        </nav>
      ) : null}
    </div>
  );
}
