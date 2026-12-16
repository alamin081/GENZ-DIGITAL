import type { Metadata } from "next";
import {
  AboutCompanyIntro,
  AboutExecutiveLeadership,
  AboutGsapOrchestrator,
  AboutHero,
  AboutPurposeAndMission,
} from "@/components/about";
import { JsonLd } from "@/components/seo";
import { siteConfig } from "@/config/site";
import { aboutPageContent } from "@/content/about";
import { createPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from "@/lib/structured-data";
import { getAbsoluteUrl } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: aboutPageContent.seo.title,
  description: aboutPageContent.seo.description,
  path: "/about",
  keywords: aboutPageContent.seo.keywords,
});

export default function AboutPage() {
  const structuredData = [
    buildOrganizationSchema(),
    {
      "@context": "https://schema.org" as const,
      "@type": "AboutPage",
      name: aboutPageContent.seo.title,
      description: aboutPageContent.seo.description,
      url: getAbsoluteUrl("/about"),
      inLanguage: siteConfig.language,
      mainEntity: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ]),
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      <AboutGsapOrchestrator>
        {/* 1. About GENZ DIGITAL Hero */}
        <AboutHero />

        {/* 2. Company Story & Verified Facts */}
        <AboutCompanyIntro />

        {/* 3. Mission, Vision & Core Values */}
        <AboutPurposeAndMission />

        {/* 4. Leadership + Full-Bleed Explore Banner */}
        <AboutExecutiveLeadership />
      </AboutGsapOrchestrator>
    </>
  );
}
