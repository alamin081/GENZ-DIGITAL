import type { Metadata } from "next";
import { AdvisoryServiceTemplate } from "@/components/services/advisory";
import { itConsultancyContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: itConsultancyContent.seo.title,
  description: itConsultancyContent.seo.description,
  path: itConsultancyContent.canonicalPath,
  keywords: itConsultancyContent.seo.keywords,
});

export default function ItConsultancyPage() {
  return <AdvisoryServiceTemplate content={itConsultancyContent} />;
}
