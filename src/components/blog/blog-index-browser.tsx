"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Search,
  UserRound,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { BlogCategory, BlogCategorySlug, BlogPost } from "@/types";
import { formatArticleDate } from "./article-card";

const POSTS_PER_PAGE = 9;
const CARDS_PER_ROW = 3;

export interface BlogIndexBrowserProps {
  readonly categories: readonly BlogCategory[];
  readonly posts: readonly BlogPost[];
}

function chunkPosts(
  items: readonly BlogPost[],
  size: number,
): readonly (readonly BlogPost[])[] {
  const rows: BlogPost[][] = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}

function getShortAuthor(name: string): string {
  return name.replace(/^GENZ DIGITAL\s+/i, "");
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
  const postRows = chunkPosts(paginatedPosts, CARDS_PER_ROW);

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

      {/* Horizontal Expanding Rows of 3 Editorial Cards */}
      {postRows.length > 0 ? (
        <div className="space-y-6">
          {postRows.map((row, rowIndex) => (
            <div
              key={row.map((item) => item.slug).join("-")}
              data-count={row.length}
              className="blog-expand-row"
            >
              {row.map((post, colIndex) => {
                const displayDate = post.updatedAt ?? post.publishedAt;
                const isFirstCard =
                  safePage === 1 && rowIndex === 0 && colIndex === 0;

                return (
                  <article
                    key={post.slug}
                    className="blog-expand-card group/card"
                  >
                    {/* Featured Image + Top-Left Category Pill (Main Info) */}
                    <Link
                      href={post.canonicalPath}
                      aria-label={`Read ${post.title}`}
                      className="blog-expand-media"
                    >
                      <Image
                        src={post.featuredImage.src}
                        alt={post.featuredImage.alt}
                        fill
                        priority={isFirstCard}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 48vw"
                        className="object-cover"
                      />
                    </Link>

                    <Link
                      href={`/blog/category/${post.categorySlug}`}
                      className="service-catalog-pill transition-colors duration-200 hover:bg-white hover:text-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {post.category}
                    </Link>

                    {/* Rising Editorial White Sheet: Title Default -> All Info Animated on Hover */}
                    <div className="blog-expand-sheet">
                      <h3 className="line-clamp-2 font-heading text-[1.125rem] font-medium leading-snug tracking-[-0.018em] text-[#0f2547] transition-colors duration-200 group-hover/card:line-clamp-none group-hover/card:text-brand-deep group-focus-within/card:line-clamp-none group-focus-within/card:text-brand-deep lg:text-[1.1875rem]">
                        <Link
                          href={post.canonicalPath}
                          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {post.title}
                        </Link>
                      </h3>

                      {/* Expandable Animated Details Drawer */}
                      <div className="blog-expand-details">
                        <div className="blog-expand-details-inner">
                          {/* 1. Meta Strip */}
                          <div className="blog-expand-stagger blog-expand-stagger-1 mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar
                                className="size-3.5 text-brand-deep"
                                aria-hidden="true"
                              />
                              <time dateTime={displayDate}>
                                {formatArticleDate(displayDate)}
                              </time>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Clock
                                className="size-3.5 text-brand-deep"
                                aria-hidden="true"
                              />
                              <span>{post.readingTimeMinutes} min read</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <UserRound
                                className="size-3.5 text-brand-deep"
                                aria-hidden="true"
                              />
                              <span className="truncate">
                                {getShortAuthor(post.author.name)}
                              </span>
                            </span>
                          </div>

                          {/* 2. Full Excerpt */}
                          <p className="blog-expand-stagger blog-expand-stagger-2 mt-3 line-clamp-3 text-[0.895rem] leading-[1.65] text-slate-600">
                            {post.excerpt}
                          </p>

                          {/* 3. Topic Tags */}
                          {post.tags.length > 0 ? (
                            <div className="blog-expand-stagger blog-expand-stagger-3 mt-3.5 flex flex-wrap gap-1.5">
                              {post.tags.slice(0, 3).map((tag) => (
                                <span
                                  key={tag}
                                  className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] text-slate-600"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          ) : null}

                          {/* 4. Action Row */}
                          <div className="blog-expand-stagger blog-expand-stagger-4 mt-4 border-t border-slate-100 pt-3.5">
                            <Link
                              href={post.canonicalPath}
                              className="flex items-center justify-between text-sm font-medium text-[#0f2547] transition-colors duration-200 hover:text-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <span>Read Full Article</span>
                              <span className="service-catalog-arrow">
                                <ArrowRight
                                  className="size-4"
                                  aria-hidden="true"
                                />
                              </span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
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
