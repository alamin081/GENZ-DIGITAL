import type { Metadata } from "next";
import { PhysicalSecurityServiceTemplate } from "@/components/services/security";
import { customCctvSolutionsContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: customCctvSolutionsContent.seo.title,
  description: customCctvSolutionsContent.seo.description,
  path: customCctvSolutionsContent.canonicalPath,
  keywords: customCctvSolutionsContent.seo.keywords,
});

export default function CustomCctvSolutionsPage() {
  return (
    <PhysicalSecurityServiceTemplate content={customCctvSolutionsContent} />
  );
}
