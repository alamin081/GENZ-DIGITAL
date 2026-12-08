import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndustryDetailTemplate } from "@/components/industries";
import { getAllIndustrySlugs, getIndustryBySlug } from "@/content/industries";
import { createPageMetadata } from "@/lib/seo";

interface IndustryDetailPageProps {
  readonly params: Promise<{
    readonly slug: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllIndustrySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: IndustryDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    return createPageMetadata({
      title: "Industry Not Found",
      description: "The requested industry solutions page could not be found.",
      path: `/industries/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: industry.seo.title,
    description: industry.seo.description,
    path: industry.canonicalPath,
    keywords: industry.seo.keywords,
  });
}

export default async function IndustryDetailPage({
  params,
}: IndustryDetailPageProps) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  return <IndustryDetailTemplate content={industry} />;
}
