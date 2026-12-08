import type { Metadata } from "next";
import { PhysicalSecurityServiceTemplate } from "@/components/services/security";
import { accessControlSystemsContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: accessControlSystemsContent.seo.title,
  description: accessControlSystemsContent.seo.description,
  path: accessControlSystemsContent.canonicalPath,
  keywords: accessControlSystemsContent.seo.keywords,
});

export default function AccessControlSystemsPage() {
  return (
    <PhysicalSecurityServiceTemplate content={accessControlSystemsContent} />
  );
}
