import type { Metadata } from "next";
import { InfrastructureServiceTemplate } from "@/components/services/infrastructure";
import { networkInfrastructureContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: networkInfrastructureContent.seo.title,
  description: networkInfrastructureContent.seo.description,
  path: networkInfrastructureContent.canonicalPath,
  keywords: networkInfrastructureContent.seo.keywords,
});

export default function NetworkInfrastructurePage() {
  return (
    <InfrastructureServiceTemplate content={networkInfrastructureContent} />
  );
}
