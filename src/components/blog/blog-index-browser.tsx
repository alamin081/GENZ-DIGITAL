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
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import type { BlogCategory, BlogCategorySlug, BlogPost } from "@/types";
import { formatArticleDate } from "./article-card";

const POSTS_PER_PAGE = 6;

export interface BlogIndexBrowserProps {
  readonly categories: readonly BlogCategory[];
  readonly posts: readonly BlogPost[];
}

function getShortAuthorLabel(authorName: string): string {
  return authorName.replace(/^GENZ DIGITAL\s+/i, "");
}

function getAuthorInitials(authorName: string): string {
  const clean = getShortAuthorLabel(authorName);
  const words = clean.split(/\s+/).filter((word) => /^[A-Za-z]/.test(word));
  const first = words[0];
  const second = words[1];
  if (first && second && first[0] && second[0]) {
    return `${first[0]}${second[0]}`.toUpperCase();
  }
  return "GD";
}

function CardQuickShare({
  canonicalPath,
  title,
}: {
  readonly canonicalPath: string;
  readonly title: string;
}) {
  const absoluteUrl = `${siteConfig.url.replace(/\/+$/, "")}${canonicalPath}`;
  const encodedUrl = encodeURIComponent(absoluteUrl);
  const encodedTitle = encodeURIComponent(title);

  const links = [
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="size-3.5 fill-current"
          aria-hidden="true"
        >
          <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14c-.29-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V21h3.32Z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="size-3.5 fill-current"
          aria-hidden="true"
        >
          <path d="M6.94 8.5a1.56 1.56 0 1 1 0-3.12 1.56 1.56 0 0 1 0 3.12ZM5.5 9.8h2.88V19H5.5V9.8Zm4.66 0h2.76v1.26h.04c.38-.73 1.32-1.5 2.72-1.5 2.91 0 3.45 1.91 3.45 4.4V19h-2.88v-4.47c0-1.07-.02-2.44-1.49-2.44-1.49 0-1.72 1.16-1.72 2.36V19h-2.88V9.8Z" />
        </svg>
      ),
    },
    {
      name: "X",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="size-3.5 fill-current"
          aria-hidden="true"
        >
          <path d="M18.244 3h2.996l-6.545 7.48L22.4 21h-6.03l-4.723-6.174L6.245 21H3.247l7.001-8.002L2.8 3h6.183l4.269 5.645L18.244 3Zm-1.052 16.2h1.66L8.08 4.704H6.298L17.192 19.2Z" />
        </svg>
      ),
    },
  ] as const;

  return (
    <div
      className="flex items-center gap-1.5"
      aria-label={`Share ${title}`}
    >
      {links.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share "${title}" on ${item.name}`}
          className="inline-flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition-enterprise hover:border-brand hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}

export function BlogIndexBrowser({ categories, posts }: BlogIndexBrowserProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<
    "all" | BlogCategorySlug
  >("all");
  const [currentPage, setCurrentPage] = useState(1);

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

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPosts.length / POSTS_PER_PAGE),
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE,
  );

  const recentPosts = posts.slice(0, 3);
  const activeCategoryLabel =
    activeCategory === "all"
      ? "All Categories"
      : (categories.find((c) => c.slug === activeCategory)?.label ??
        activeCategory);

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
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
      {/* Left Sticky Sidebar: Search + Vertical Categories (Ref 1) + Recent Posts (Ref 2) */}
      <aside
        aria-label="Blog search, categories, and recent posts"
        className="space-y-7 lg:sticky lg:top-32 lg:col-span-3"
      >
        {/* Crisp White Search Box with Attached Primary Search Button */}
        <div className="rounded-lg bg-white p-1 shadow-enterprise-md">
          <div className="relative flex items-center">
            <label htmlFor="blog-search-input" className="sr-only">
              Search engineering articles
            </label>
            <input
              id="blog-search-input"
              type="search"
              value={query}
              onChange={(event) => handleQueryChange(event.target.value)}
              placeholder="Search articles..."
              className="h-9 w-full bg-transparent pr-8 pl-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => handleQueryChange("")}
                aria-label="Clear search query"
                className="mr-1 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-enterprise hover:bg-secondary hover:text-foreground"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            ) : null}
            <span
              aria-hidden="true"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground"
            >
              <Search className="size-4" />
            </span>
          </div>
        </div>

        {/* Categories Navigation: Horizontal Strip on Mobile, Vertical Sidebar List on Desktop */}
        <div>
          <p className="mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Blog categories
          </p>

          {/* Mobile / Tablet Compact Pill Bar */}
          <div
            role="region"
            aria-label="Filter articles by category (mobile)"
            className="flex flex-wrap gap-2 lg:hidden"
          >
            <button
              type="button"
              aria-pressed={activeCategory === "all"}
              onClick={() => handleCategoryChange("all")}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                activeCategory === "all"
                  ? "bg-primary text-white shadow-enterprise-xs"
                  : "border border-white/15 bg-white/[0.04] text-slate-300 hover:bg-white/10 hover:text-white",
              )}
            >
              <span>All Categories</span>
              <span className="font-mono text-[10px] opacity-80">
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
                  onClick={() => handleCategoryChange(category.slug)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "bg-primary text-white shadow-enterprise-xs"
                      : "border border-white/15 bg-white/[0.04] text-slate-300 hover:bg-white/10 hover:text-white",
                  )}
                >
                  <span>{category.label}</span>
                  <span className="font-mono text-[10px] opacity-80">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Desktop Vertical Sidebar Menu (Ref 1 Signature) */}
          <nav
            aria-label="Filter articles by category"
            className="hidden flex-col gap-0.5 lg:flex"
          >
            <button
              type="button"
              aria-pressed={activeCategory === "all"}
              onClick={() => handleCategoryChange("all")}
              className={cn(
                "flex w-full cursor-pointer items-center justify-between rounded-md px-3.5 py-2.5 text-left text-sm transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                activeCategory === "all"
                  ? "bg-primary font-semibold text-white shadow-enterprise-sm"
                  : "font-normal text-slate-300 hover:bg-white/[0.06] hover:text-white",
              )}
            >
              <span>All Categories</span>
              <span
                className={cn(
                  "font-mono text-[11px]",
                  activeCategory === "all"
                    ? "text-white/90"
                    : "text-slate-400",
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
                  onClick={() => handleCategoryChange(category.slug)}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between rounded-md px-3.5 py-2 text-left text-[13.5px] transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "bg-primary font-semibold text-white shadow-enterprise-sm"
                      : "font-normal text-slate-300 hover:bg-white/[0.06] hover:text-white",
                  )}
                >
                  <span className="truncate pr-2">{category.label}</span>
                  <span
                    className={cn(
                      "shrink-0 font-mono text-[11px]",
                      isActive ? "text-white/90" : "text-slate-400",
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Recent Posts Widget (Ref 2 Signature, Adapted to Dark Editorial Sidebar) */}
        <div className="hidden rounded-xl border border-white/10 bg-white/[0.03] p-4 lg:block">
          <h3 className="border-b border-white/10 pb-2.5 text-sm font-semibold text-white">
            Recent Posts
          </h3>
          <ul className="mt-3.5 space-y-3.5">
            {recentPosts.map((recent) => (
              <li key={recent.slug}>
                <Link
                  href={recent.canonicalPath}
                  className="group flex items-start gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="relative h-14 w-[74px] shrink-0 overflow-hidden rounded-md border border-white/10 bg-surface-dark-elevated">
                    <Image
                      src={recent.featuredImage.src}
                      alt={recent.featuredImage.alt}
                      fill
                      sizes="74px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-xs font-semibold leading-snug text-white transition-colors group-hover:text-accent-cyan-bright">
                      {recent.title}
                    </p>
                    <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-slate-400">
                      <Calendar
                        className="size-3 shrink-0 text-accent-cyan-bright"
                        aria-hidden="true"
                      />
                      <time dateTime={recent.updatedAt ?? recent.publishedAt}>
                        {formatArticleDate(
                          recent.updatedAt ?? recent.publishedAt,
                        )}
                      </time>
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Right Main Area: 2-Column Editorial Card Grid + Centered Pagination */}
      <div className="space-y-10 lg:col-span-9">
        {/* Active Filter Context Strip (Visible only when filtered) */}
        {activeCategory !== "all" || normalizedQuery ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs text-slate-300">
            <p>
              Showing{" "}
              <strong className="font-semibold text-white">
                {filteredPosts.length}
              </strong>{" "}
              {filteredPosts.length === 1 ? "article" : "articles"} in{" "}
              <strong className="font-semibold text-accent-cyan-bright">
                {activeCategoryLabel}
              </strong>
              {normalizedQuery ? (
                <>
                  {" "}
                  matching{" "}
                  <strong className="font-semibold text-white">
                    &ldquo;{query.trim()}&rdquo;
                  </strong>
                </>
              ) : null}
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="cursor-pointer font-semibold text-accent-cyan-bright underline underline-offset-2 transition-opacity hover:opacity-80"
            >
              Reset filters
            </button>
          </div>
        ) : null}

        {/* 2-Column Spacious Editorial Grid (Ref 1 Layout + Ref 2 Card Micro-Details) */}
        {paginatedPosts.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
            {paginatedPosts.map((post) => {
              const displayDate = post.updatedAt ?? post.publishedAt;
              return (
                <article
                  key={post.slug}
                  className="group flex h-full flex-col"
                >
                  {/* 16:10 Rounded Thumbnail with Floating Date Pill (Ref 2) */}
                  <Link
                    href={post.canonicalPath}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/12 bg-surface-dark-elevated shadow-enterprise-md"
                  >
                    <Image
                      src={post.featuredImage.src}
                      alt={post.featuredImage.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 46vw, 440px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081229]/60 via-transparent to-transparent"
                    />

                    {post.featured ? (
                      <span className="absolute top-3 left-3 inline-flex items-center rounded-md bg-primary/95 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm backdrop-blur-xs">
                        Featured Guide
                      </span>
                    ) : null}

                    {/* Floating Crisp White Date Pill (Signature of Ref 2) */}
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#0F2547] shadow-sm backdrop-blur-xs">
                      <Calendar
                        className="size-3 text-primary"
                        aria-hidden="true"
                      />
                      <time dateTime={displayDate}>
                        {formatArticleDate(displayDate)}
                      </time>
                    </span>
                  </Link>

                  {/* Editorial Card Body */}
                  <div className="mt-4 flex flex-1 flex-col">
                    {/* Category Eyebrow + Reading Time */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Link
                        href={`/blog/category/${post.categorySlug}`}
                        className="text-xs font-semibold text-accent-cyan-bright transition-enterprise hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {post.category}
                      </Link>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                        <Clock className="size-3" aria-hidden="true" />
                        {post.readingTimeMinutes} min read
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="mt-2.5 text-xl font-semibold leading-snug tracking-tight text-white">
                      <Link
                        href={post.canonicalPath}
                        className="transition-enterprise hover:text-accent-cyan-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {post.title}
                      </Link>
                    </h3>

                    {/* Excerpt */}
                    <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-300/85">
                      {post.excerpt}
                    </p>

                    {/* Author + Date Meta Block (Signature of Ref 1) */}
                    <div className="mt-5 flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-bold tracking-tight text-[#0F2547] shadow-xs"
                      >
                        {getAuthorInitials(post.author.name)}
                      </span>
                      <div className="min-w-0 leading-tight">
                        <p className="truncate text-xs font-medium text-white">
                          Author: {getShortAuthorLabel(post.author.name)}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          Date:{" "}
                          <time dateTime={displayDate}>
                            {formatArticleDate(displayDate)}
                          </time>
                        </p>
                      </div>
                    </div>

                    {/* Bottom Action Row: Pill Read More + Social Share Circles (Signature of Ref 2) */}
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <Link
                        href={post.canonicalPath}
                        className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold tracking-wide text-white uppercase transition-enterprise hover:bg-brand-cobalt-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span>Read More</span>
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>

                      <CardQuickShare
                        canonicalPath={post.canonicalPath}
                        title={post.title}
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-white/12 bg-white/[0.03] px-6 py-14 text-center">
            <p className="text-base font-semibold text-white">
              No articles match your current filter.
            </p>
            <p className="mt-1.5 text-sm text-slate-300">
              Try clearing your search keyword or switching back to All
              Categories.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex cursor-pointer items-center rounded-md bg-primary px-4 py-2 text-xs font-semibold text-white transition-enterprise hover:bg-brand-cobalt-hover"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Centered Editorial Pagination Bar (Ref 1 Signature) */}
        {filteredPosts.length > 0 ? (
          <nav
            aria-label="Blog pagination"
            className="flex flex-wrap items-center justify-center gap-2 pt-4"
          >
            {totalPages > 1 ? (
              <>
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-md border border-white/15 bg-white/[0.06] px-3 text-xs font-medium text-white transition-enterprise hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40"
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
                        "inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-xs font-semibold transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isCurrent
                          ? "bg-primary text-white shadow-enterprise-sm"
                          : "text-slate-400 hover:bg-white/10 hover:text-white",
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
                  className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-md bg-white px-4 text-xs font-semibold text-[#0F2547] transition-enterprise hover:bg-brand-light disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>Next</span>
                  <ChevronRight className="size-3.5" aria-hidden="true" />
                </button>
              </>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-3">
                <span
                  aria-current="page"
                  className="inline-flex size-9 items-center justify-center rounded-md bg-primary text-xs font-semibold text-white shadow-enterprise-sm"
                >
                  1
                </span>
                <span className="font-mono text-xs text-slate-400">
                  Showing all {filteredPosts.length}{" "}
                  {filteredPosts.length === 1 ? "guide" : "guides"}
                </span>
                <a
                  href="#blog-topic-archives"
                  className="inline-flex h-9 items-center gap-1.5 rounded-md bg-white px-4 text-xs font-semibold text-[#0F2547] transition-enterprise hover:bg-brand-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Topics</span>
                  <ChevronRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </nav>
        ) : null}
      </div>
    </div>
  );
}
