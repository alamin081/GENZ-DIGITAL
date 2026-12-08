import type { Metadata } from "next";
import { PhysicalSecurityServiceTemplate } from "@/components/services/security";
import { cctvSolutionsContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: cctvSolutionsContent.seo.title,
  description: cctvSolutionsContent.seo.description,
  path: cctvSolutionsContent.canonicalPath,
  keywords: cctvSolutionsContent.seo.keywords,
});

export default function CctvSolutionsPage() {
  return <PhysicalSecurityServiceTemplate content={cctvSolutionsContent} />;
}
