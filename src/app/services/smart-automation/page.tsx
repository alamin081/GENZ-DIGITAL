import type { Metadata } from "next";
import { IotServiceTemplate } from "@/components/services/iot";
import { smartAutomationContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: smartAutomationContent.seo.title,
  description: smartAutomationContent.seo.description,
  path: smartAutomationContent.canonicalPath,
  keywords: smartAutomationContent.seo.keywords,
});

export default function SmartAutomationPage() {
  return <IotServiceTemplate content={smartAutomationContent} />;
}
