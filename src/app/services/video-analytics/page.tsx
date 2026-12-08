import type { Metadata } from "next";
import { ServiceLandingTemplate } from "@/components/services/landing";
import { videoAnalyticsContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: videoAnalyticsContent.seo.title,
  description: videoAnalyticsContent.seo.description,
  path: videoAnalyticsContent.canonicalPath,
  keywords: videoAnalyticsContent.seo.keywords,
});

export default function VideoAnalyticsPage() {
  return <ServiceLandingTemplate content={videoAnalyticsContent} />;
}
