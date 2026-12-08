import { Clock } from "lucide-react";
import {
  ActionLink,
  Badge,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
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
        description="Practical engineering notes from our software, AI, infrastructure, and security practices."
        titleId="insights-heading"
        action={
          <ActionLink href="/blog" withArrow>
            Visit engineering blog
          </ActionLink>
        }
        className="mb-12"
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {homepageContent.insights.map((article) => (
          <Card
            key={article.slug}
            variant="interactive"
            className="flex flex-col justify-between"
          >
            <CardHeader className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="brand">{article.category}</Badge>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                  <Clock className="size-3" aria-hidden="true" />
                  {article.readingTime}
                </span>
              </div>
              <CardTitle className="leading-snug">{article.title}</CardTitle>
              <CardDescription>{article.excerpt}</CardDescription>
            </CardHeader>

            <CardFooter className="border-t border-border/70 pt-4">
              <ActionLink href={article.href} withArrow size="sm">
                Read on Engineering Blog
              </ActionLink>
            </CardFooter>
          </Card>
        ))}
      </div>
    </Section>
  );
}
