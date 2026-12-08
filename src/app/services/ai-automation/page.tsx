import type { Metadata } from "next";
import { ServiceLandingTemplate } from "@/components/services/landing";
import { aiAutomationContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: aiAutomationContent.seo.title,
  description: aiAutomationContent.seo.description,
  path: aiAutomationContent.canonicalPath,
  keywords: aiAutomationContent.seo.keywords,
});

export default function AiAutomationPage() {
  return <ServiceLandingTemplate content={aiAutomationContent} />;
}
