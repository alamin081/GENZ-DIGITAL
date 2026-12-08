import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailTemplate } from "@/components/portfolio";
import {
  getAllProjects,
  getAllProjectSlugs,
  getProjectBySlug,
} from "@/content/projects";
import { createPageMetadata } from "@/lib/seo";

interface PortfolioDetailPageProps {
  readonly params: Promise<{
    readonly slug: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PortfolioDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return createPageMetadata({
      title: "Project Not Found",
      description:
        "The requested portfolio demonstration project could not be found.",
      path: `/portfolio/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: project.seo.title,
    description: project.seo.description,
    path: project.canonicalPath,
    keywords: project.seo.keywords,
  });
}

export default async function PortfolioDetailPage({
  params,
}: PortfolioDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((item) => item.slug === slug);
  const siblingProjects = [1, 2, 3]
    .map((offset) => allProjects[(currentIndex + offset) % allProjects.length])
    .filter(
      (item): item is (typeof allProjects)[number] =>
        item !== undefined && item.slug !== slug,
    );

  return (
    <ProjectDetailTemplate
      project={project}
      siblingProjects={siblingProjects}
    />
  );
}
