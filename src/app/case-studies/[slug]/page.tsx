import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyTemplate } from "@/components/case-studies";
import {
  getAllCaseStudies,
  getAllCaseStudySlugs,
  getCaseStudyBySlug,
} from "@/content/case-studies";
import { createPageMetadata } from "@/lib/seo";

interface CaseStudyDetailPageProps {
  readonly params: Promise<{
    readonly slug: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return createPageMetadata({
      title: "Case Study Not Found",
      description: "The requested technical case study could not be found.",
      path: `/case-studies/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: study.seo.title,
    description: study.seo.description,
    path: study.canonicalPath,
    keywords: study.seo.keywords,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: CaseStudyDetailPageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const allStudies = getAllCaseStudies();
  const currentIndex = allStudies.findIndex((item) => item.slug === slug);
  const siblingStudies = [1, 2, 3]
    .map((offset) => allStudies[(currentIndex + offset) % allStudies.length])
    .filter(
      (item): item is (typeof allStudies)[number] =>
        item !== undefined && item.slug !== slug,
    );

  return <CaseStudyTemplate study={study} siblingStudies={siblingStudies} />;
}
