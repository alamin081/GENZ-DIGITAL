import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  ListTree,
  RefreshCw,
  UserRound,
} from "lucide-react";
import { JsonLd } from "@/components/seo";
import { ServiceCard } from "@/components/services/service-card";
import {
  ActionLink,
  Badge,
  Button,
  Container,
  Panel,
  Section,
  SectionHeader,
} from "@/components/ui";
import { siteConfig } from "@/config/site";
import { getBlogCategoryBySlug } from "@/content/blog/categories";
import { getIndividualService } from "@/content/services";
import { buildBreadcrumbSchema } from "@/lib/structured-data";
import { cn, getAbsoluteUrl } from "@/lib/utils";
import type { BlogPost } from "@/types";
import { ArticleCard, formatArticleDate } from "./article-card";
import { MdxRenderer } from "./mdx-renderer";
import { SocialShareBar } from "./social-share-bar";

export interface ArticleDetailTemplateProps {
  readonly post: BlogPost;
  readonly relatedPosts: readonly BlogPost[];
}

export function ArticleDetailTemplate({
  post,
  relatedPosts,
}: ArticleDetailTemplateProps) {
  const absoluteUrl = getAbsoluteUrl(post.canonicalPath);
  const connectedServices = post.relatedServices
    .map((ref) => getIndividualService(ref.divisionSlug, ref.serviceSlug))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const secondaryCategoryObjects = post.secondaryCategories
    .map((slug) => getBlogCategoryBySlug(slug))
    .filter((cat): cat is NonNullable<typeof cat> => Boolean(cat));

  const structuredData = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.category, path: `/blog/category/${post.categorySlug}` },
      { name: post.title, path: post.canonicalPath },
    ]),
    {
      "@context": "https://schema.org" as const,
      "@type": "Article",
      headline: post.title,
      description: post.seo.description,
      url: absoluteUrl,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": absoluteUrl,
      },
      image: [getAbsoluteUrl(post.featuredImage.src)],
      datePublished: post.publishedAt,
      dateModified: post.updatedAt ?? post.publishedAt,
      articleSection: post.category,
      keywords: post.tags.join(", "),
      wordCount: post.wordCount,
      inLanguage: siteConfig.language,
      author: {
        "@type": "Organization",
        name: post.author.name,
        url: siteConfig.url,
      },
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
        logo: {
          "@type": "ImageObject",
          url: getAbsoluteUrl("/images/brand/genz-digital-logo.png"),
        },
      },
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* 1. Article Hero Consistent with Site Blue Hero System */}
      <section
        aria-labelledby="article-title-heading"
        className="services-hero-compact"
      >
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-white/75"
          >
            <Link
              href="/"
              className="transition-enterprise hover:text-white"
            >
              Home
            </Link>
            <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
            <Link
              href="/blog"
              className="transition-enterprise hover:text-white"
            >
              Blog
            </Link>
            <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
            <Link
              href={`/blog/category/${post.categorySlug}`}
              className="transition-enterprise hover:text-white"
            >
              {post.category}
            </Link>
            <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
            <span
              className="line-clamp-1 max-w-xs text-white"
              aria-current="page"
            >
              {post.title}
            </span>
          </nav>

          <div className="mx-auto max-w-4xl">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <Link
                href={`/blog/category/${post.categorySlug}`}
                className="inline-flex items-center rounded-full border border-white/25 bg-white/12 px-3 py-1 text-xs font-medium text-white transition-enterprise hover:bg-white/20"
              >
                {post.category}
              </Link>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-white/85">
                <Clock className="size-3.5" aria-hidden="true" />
                {post.readingTimeMinutes} min read
              </span>
            </div>

            <h1
              id="article-title-heading"
              className="services-hero-title text-balance"
            >
              {post.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-white/88 sm:text-lg">
              {post.excerpt}
            </p>

            {/* Author + Dates + Share Metadata Row */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-5">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/82">
                <span className="inline-flex items-center gap-1.5 font-medium text-white">
                  <UserRound className="size-3.5" aria-hidden="true" />
                  {post.author.name}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="size-3.5" aria-hidden="true" />
                  Published{" "}
                  <time dateTime={post.publishedAt}>
                    {formatArticleDate(post.publishedAt)}
                  </time>
                </span>
                {post.updatedAt ? (
                  <span className="inline-flex items-center gap-1.5 text-white">
                    <RefreshCw className="size-3" aria-hidden="true" />
                    Updated{" "}
                    <time dateTime={post.updatedAt}>
                      {formatArticleDate(post.updatedAt)}
                    </time>
                  </span>
                ) : null}
              </div>

              <SocialShareBar url={absoluteUrl} title={post.title} inverted />
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Featured Image + Editorial Body & Sticky Table of Contents */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-label="Article content"
      >
        <div className="mx-auto max-w-6xl">
          {/* Optimized Featured Image */}
          <figure className="mb-12 overflow-hidden rounded-lg border border-border bg-card shadow-enterprise-sm">
            <div className="relative aspect-[16/9] max-h-[460px] w-full overflow-hidden bg-surface-dark">
              <Image
                src={post.featuredImage.src}
                alt={post.featuredImage.alt}
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1152px"
                className="object-cover"
              />
            </div>
            {post.featuredImage.caption ? (
              <figcaption className="border-t border-border px-5 py-3 text-xs text-muted-foreground">
                {post.featuredImage.caption}
              </figcaption>
            ) : null}
          </figure>

          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Main MDX Editorial Content */}
            <article className="lg:col-span-8">
              <MdxRenderer blocks={post.blocks} />

              {/* Tags + Bottom Share */}
              <div className="mt-12 space-y-6 border-t border-border pt-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Topics:
                  </span>
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="tech">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <SocialShareBar url={absoluteUrl} title={post.title} />
                  <ActionLink href="/blog" size="sm">
                    <ArrowLeft className="size-3.5" aria-hidden="true" />
                    Back to all articles
                  </ActionLink>
                </div>
              </div>

              {/* Author Box */}
              <Panel variant="subtle" className="mt-10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-brand-tint text-brand">
                      <UserRound className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {post.author.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {post.author.role}
                      </p>
                    </div>
                  </div>
                  <Badge variant="tech">{post.author.division}</Badge>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {post.author.bio}
                </p>
              </Panel>
            </article>

            {/* Sticky Table of Contents & Topic Navigation Sidebar */}
            <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
              {post.toc.length > 0 ? (
                <Panel variant="subtle" className="space-y-4 p-5 sm:p-6">
                  <div className="flex items-center gap-2 border-b border-border pb-3">
                    <ListTree
                      className="size-4 text-brand"
                      aria-hidden="true"
                    />
                    <h2 className="text-sm font-semibold text-foreground">
                      Table of Contents
                    </h2>
                  </div>
                  <nav aria-label="Table of contents">
                    <ul className="space-y-2">
                      {post.toc.map((item) => (
                        <li
                          key={item.id}
                          className={cn(item.level === 3 && "pl-4")}
                        >
                          <a
                            href={`#${item.id}`}
                            className="block text-xs leading-snug text-muted-foreground transition-enterprise hover:text-brand"
                          >
                            {item.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </Panel>
              ) : null}

              <Panel variant="default" className="space-y-3 p-5 sm:p-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Filed Under
                </p>
                <div className="flex flex-wrap gap-2">
                  <Link href={`/blog/category/${post.categorySlug}`}>
                    <Badge variant="brand">{post.category}</Badge>
                  </Link>
                  {secondaryCategoryObjects.map((cat) => (
                    <Link key={cat.slug} href={`/blog/category/${cat.slug}`}>
                      <Badge variant="outline">{cat.label}</Badge>
                    </Link>
                  ))}
                </div>
              </Panel>

              <Panel variant="dark" className="space-y-4 p-5 sm:p-6">
                <Badge variant="dark-tech">Technical Consultation</Badge>
                <h2 className="text-base font-semibold text-surface-dark-foreground">
                  Planning a Similar Architecture?
                </h2>
                <p className="text-xs leading-relaxed text-surface-dark-muted">
                  Discuss your workflows, facility constraints, and integration
                  requirements directly with GENZ DIGITAL&apos;s engineers.
                </p>
                <Button asChild size="sm" className="w-full">
                  <Link href="/contact">
                    Get a Free Consultation
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </Panel>
            </aside>
          </div>
        </div>
      </Section>

      {/* 3. Related GENZ DIGITAL Services */}
      {connectedServices.length > 0 ? (
        <Section
          surface="subtle"
          spacing="default"
          bordered="bottom"
          aria-labelledby="article-related-services-heading"
        >
          <SectionHeader
            eyebrow="Related Services"
            title="Engineering Practices Connected to This Guide"
            titleId="article-related-services-heading"
            action={
              <ActionLink href="/services" withArrow>
                Explore all services
              </ActionLink>
            }
            className="mb-10"
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {connectedServices.map((entry) => (
              <ServiceCard
                key={entry.service.href}
                service={entry.service}
                divisionIcon={entry.division.icon}
              />
            ))}
          </div>
        </Section>
      ) : null}

      {/* 4. Related Articles */}
      {relatedPosts.length > 0 ? (
        <Section
          surface="canvas"
          spacing="default"
          bordered="bottom"
          aria-labelledby="article-related-posts-heading"
        >
          <SectionHeader
            eyebrow="Related Reading"
            title="More Engineering Insights from GENZ DIGITAL"
            titleId="article-related-posts-heading"
            action={
              <ActionLink href="/blog" withArrow>
                Visit Blog Home
              </ActionLink>
            }
            className="mb-10"
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((related) => (
              <ArticleCard key={related.slug} post={related} />
            ))}
          </div>
        </Section>
      ) : null}

      {/* 5. Consultation CTA */}
      <Section
        surface="dark"
        pattern="grid-radial"
        spacing="default"
        aria-labelledby="article-cta-heading"
      >
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex justify-center">
            <Badge variant="dark-tech">Engineering Advisory</Badge>
          </div>
          <h2
            id="article-cta-heading"
            className="text-balance text-2xl font-semibold tracking-tight text-surface-dark-foreground sm:text-3xl lg:text-4xl"
          >
            Need Architecture Guidance Tailored to Your Organization?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-surface-dark-muted sm:text-lg">
            Speak directly with GENZ DIGITAL&apos;s multidisciplinary team across
            software, AI, infrastructure, physical security, and IoT.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/contact">
                Get a Free Consultation
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-surface-dark-border bg-transparent text-surface-dark-foreground hover:bg-white/10 hover:text-surface-dark-foreground"
            >
              <Link href="/blog">Browse All Articles</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
