import type { Metadata } from "next";
import { InfrastructureServiceTemplate } from "@/components/services/infrastructure";
import { itInfrastructureContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: itInfrastructureContent.seo.title,
  description: itInfrastructureContent.seo.description,
  path: itInfrastructureContent.canonicalPath,
  keywords: itInfrastructureContent.seo.keywords,
});

export default function ItInfrastructurePage() {
  return <InfrastructureServiceTemplate content={itInfrastructureContent} />;
}
