import type { Metadata } from "next";
import { ServiceLandingTemplate } from "@/components/services/landing";
import { softwareDevelopmentContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: softwareDevelopmentContent.seo.title,
  description: softwareDevelopmentContent.seo.description,
  path: softwareDevelopmentContent.canonicalPath,
  keywords: softwareDevelopmentContent.seo.keywords,
});

export default function SoftwareDevelopmentPage() {
  return <ServiceLandingTemplate content={softwareDevelopmentContent} />;
}
