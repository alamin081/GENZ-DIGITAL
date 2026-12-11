import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import {
  ActionLink,
  Badge,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  RevealOnScroll,
  Section,
  SectionHeader,
} from "@/components/ui";
import { homepageContent } from "@/content/homepage";

export function InsightsSection() {
  return (
    <Section
      surface="canvas"
      spacing="default"
      bordered="bottom"
      aria-labelledby="insights-heading"
    >
      <SectionHeader
        eyebrow="Insights & Engineering Blog"
        title="Technical Briefings & Architecture Perspectives"
        description="Practical engineering guides from our software, AI, infrastructure, physical security, and IoT teams."
        titleId="insights-heading"
        action={
          <ActionLink href="/blog" withArrow>
            Visit engineering blog
          </ActionLink>
        }
        className="mb-12"
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {homepageContent.insights.map((article, index) => (
          <RevealOnScroll key={article.slug} delayMs={index * 70}>
            <Card
              variant="interactive"
              className="group flex h-full flex-col overflow-hidden"
            >
              <Link
                href={article.href}
                tabIndex={-1}
                aria-hidden="true"
                className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-dark"
              >
                <Image
                  src={article.image.src}
                  alt={article.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/70 via-surface-dark/10 to-transparent"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="dark-tech">{article.category}</Badge>
                </div>
              </Link>

              <CardHeader className="flex-1 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                    <Clock className="size-3" aria-hidden="true" />
                    {article.readingTime}
                  </span>
                </div>
                <CardTitle className="leading-snug">
                  <Link
                    href={article.href}
                    className="transition-enterprise hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {article.title}
                  </Link>
                </CardTitle>
                <CardDescription className="line-clamp-3">
                  {article.excerpt}
                </CardDescription>
              </CardHeader>

              <CardFooter className="border-t border-border/70 pt-4">
                <ActionLink href={article.href} withArrow size="sm">
                  Read article
                </ActionLink>
              </CardFooter>
            </Card>
          </RevealOnScroll>
        ))}
      </div>
    </Section>
  );
}
