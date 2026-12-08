import type { Metadata } from "next";
import { PhysicalSecurityServiceTemplate } from "@/components/services/security";
import { biometricAccessControlContent } from "@/content/services/pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: biometricAccessControlContent.seo.title,
  description: biometricAccessControlContent.seo.description,
  path: biometricAccessControlContent.canonicalPath,
  keywords: biometricAccessControlContent.seo.keywords,
});

export default function BiometricAccessControlPage() {
  return (
    <PhysicalSecurityServiceTemplate content={biometricAccessControlContent} />
  );
}
