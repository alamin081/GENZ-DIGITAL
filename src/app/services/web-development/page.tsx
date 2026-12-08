import type { Metadata } from "next";
import { ServiceLandingTemplate } from "@/components/services/landing";
import { webDevelopmentContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: webDevelopmentContent.seo.title,
  description: webDevelopmentContent.seo.description,
  path: webDevelopmentContent.canonicalPath,
  keywords: webDevelopmentContent.seo.keywords,
});

export default function WebDevelopmentPage() {
  return <ServiceLandingTemplate content={webDevelopmentContent} />;
}
