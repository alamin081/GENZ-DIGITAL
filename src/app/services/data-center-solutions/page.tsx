import type { Metadata } from "next";
import { InfrastructureServiceTemplate } from "@/components/services/infrastructure";
import { dataCenterSolutionsContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: dataCenterSolutionsContent.seo.title,
  description: dataCenterSolutionsContent.seo.description,
  path: dataCenterSolutionsContent.canonicalPath,
  keywords: dataCenterSolutionsContent.seo.keywords,
});

export default function DataCenterSolutionsPage() {
  return <InfrastructureServiceTemplate content={dataCenterSolutionsContent} />;
}
