import type { Metadata } from "next";
import { AdvisoryServiceTemplate } from "@/components/services/advisory";
import { cybersecurityContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: cybersecurityContent.seo.title,
  description: cybersecurityContent.seo.description,
  path: cybersecurityContent.canonicalPath,
  keywords: cybersecurityContent.seo.keywords,
});

export default function CybersecurityPage() {
  return <AdvisoryServiceTemplate content={cybersecurityContent} />;
}
