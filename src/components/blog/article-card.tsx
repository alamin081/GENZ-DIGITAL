import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock } from "lucide-react";
import {
  ActionLink,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import type { BlogPost } from "@/types";

export interface ArticleCardProps {
  readonly post: BlogPost;
  readonly secondaryLabel?: string;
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

export function ArticleCard({ post, secondaryLabel }: ArticleCardProps) {
  return (
    <Card
      variant="interactive"
      className="group flex h-full flex-col overflow-hidden"
    >
      <Link
        href={post.canonicalPath}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-dark"
      >
        <Image
          src={post.featuredImage.src}
          alt={post.featuredImage.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/70 via-transparent to-transparent"
        />
        {secondaryLabel ? (
          <div className="absolute top-3 left-3">
            <Badge variant="dark-tech">{secondaryLabel}</Badge>
          </div>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <CardHeader className="space-y-3 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Link
                href={`/blog/category/${post.categorySlug}`}
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
              >
                <Badge variant="brand">{post.category}</Badge>
              </Link>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                <Clock className="size-3" aria-hidden="true" />
                {post.readingTimeMinutes} min read
              </span>
            </div>

            <CardTitle className="leading-snug">
              <Link
                href={post.canonicalPath}
                className="transition-enterprise hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {post.title}
              </Link>
            </CardTitle>

            <CardDescription>{post.excerpt}</CardDescription>
          </CardHeader>

          <CardContent className="pb-5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-3.5" aria-hidden="true" />
                <time dateTime={post.publishedAt}>
                  {formatArticleDate(post.publishedAt)}
                </time>
              </span>
              {post.updatedAt ? (
                <span className="font-mono text-[11px] text-brand">
                  Updated {formatArticleDate(post.updatedAt)}
                </span>
              ) : null}
            </div>
            <p className="mt-2 text-xs font-medium text-foreground/80">
              {post.author.name}
            </p>
          </CardContent>
        </div>

        <CardFooter className="border-t border-border/70 pt-4">
          <ActionLink href={post.canonicalPath} withArrow size="sm">
            Read Article
          </ActionLink>
        </CardFooter>
      </div>
    </Card>
  );
}
