import type { Metadata } from "next";
import { ServiceLandingTemplate } from "@/components/services/landing";
import { aiSolutionsContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: aiSolutionsContent.seo.title,
  description: aiSolutionsContent.seo.description,
  path: aiSolutionsContent.canonicalPath,
  keywords: aiSolutionsContent.seo.keywords,
});

export default function AiSolutionsPage() {
  return <ServiceLandingTemplate content={aiSolutionsContent} />;
}
