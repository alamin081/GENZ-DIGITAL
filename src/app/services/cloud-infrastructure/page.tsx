import type { Metadata } from "next";
import { InfrastructureServiceTemplate } from "@/components/services/infrastructure";
import { cloudInfrastructureContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: cloudInfrastructureContent.seo.title,
  description: cloudInfrastructureContent.seo.description,
  path: cloudInfrastructureContent.canonicalPath,
  keywords: cloudInfrastructureContent.seo.keywords,
});

export default function CloudInfrastructurePage() {
  return <InfrastructureServiceTemplate content={cloudInfrastructureContent} />;
}
