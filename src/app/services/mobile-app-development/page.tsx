import type { Metadata } from "next";
import { ServiceLandingTemplate } from "@/components/services/landing";
import { mobileAppDevelopmentContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: mobileAppDevelopmentContent.seo.title,
  description: mobileAppDevelopmentContent.seo.description,
  path: mobileAppDevelopmentContent.canonicalPath,
  keywords: mobileAppDevelopmentContent.seo.keywords,
});

export default function MobileAppDevelopmentPage() {
  return <ServiceLandingTemplate content={mobileAppDevelopmentContent} />;
}
