import type { Metadata } from "next";
import { IotServiceTemplate } from "@/components/services/iot";
import { iotSolutionsContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: iotSolutionsContent.seo.title,
  description: iotSolutionsContent.seo.description,
  path: iotSolutionsContent.canonicalPath,
  keywords: iotSolutionsContent.seo.keywords,
});

export default function IotSolutionsPage() {
  return <IotServiceTemplate content={iotSolutionsContent} />;
}
