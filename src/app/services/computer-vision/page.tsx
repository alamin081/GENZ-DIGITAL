import type { Metadata } from "next";
import { ServiceLandingTemplate } from "@/components/services/landing";
import { computerVisionContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: computerVisionContent.seo.title,
  description: computerVisionContent.seo.description,
  path: computerVisionContent.canonicalPath,
  keywords: computerVisionContent.seo.keywords,
});

export default function ComputerVisionPage() {
  return <ServiceLandingTemplate content={computerVisionContent} />;
}
