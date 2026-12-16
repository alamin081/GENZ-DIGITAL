import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/types";

export interface ArticleCardProps {
  readonly post: BlogPost;
  readonly secondaryLabel?: string;
  readonly priority?: boolean;
}

export function formatArticleDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function ArticleCard({
  post,
  secondaryLabel,
  priority = false,
}: ArticleCardProps) {
  const displayDate = post.updatedAt ?? post.publishedAt;

  return (
    <article className="service-catalog-card group/card">
      <div className="relative">
        <Link
          href={post.canonicalPath}
          aria-label={`Read ${post.title}`}
          className="service-catalog-media"
        >
          <Image
            src={post.featuredImage.src}
            alt={post.featuredImage.alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        </Link>

        <Link
          href={`/blog/category/${post.categorySlug}`}
          className="service-catalog-pill transition-colors duration-200 hover:bg-white hover:text-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {secondaryLabel ?? post.category}
        </Link>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="font-mono text-xs text-slate-500">
            <time dateTime={displayDate}>{formatArticleDate(displayDate)}</time>
            <span aria-hidden="true"> · </span>
            <span>{post.readingTimeMinutes} min read</span>
          </p>

          <h3 className="mt-2.5 font-heading text-[1.1875rem] font-medium leading-snug tracking-[-0.018em] text-[#0f2547] transition-colors duration-200 group-hover/card:text-brand-deep">
            <Link
              href={post.canonicalPath}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {post.title}
            </Link>
          </h3>

          <p className="mt-2.5 line-clamp-3 text-[0.895rem] leading-[1.65] text-slate-600">
            {post.excerpt}
          </p>
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4">
          <Link
            href={post.canonicalPath}
            className="flex items-center justify-between text-sm font-medium text-[#0f2547] transition-colors duration-200 group-hover/card:text-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>Read Article</span>
            <span className="service-catalog-arrow">
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
