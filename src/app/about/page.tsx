import type { Metadata } from "next";
import {
  AboutCapabilitiesIndustriesCta,
  AboutCompanyIntro,
  AboutDivisions,
  AboutHero,
  AboutPhilosophyAndInnovation,
  AboutProcessAndWhy,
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

      {/* 1. About GENZ DIGITAL Hero */}
      <AboutHero />

      {/* 2. Company Introduction + Editable Corporate Placeholders */}
      <AboutCompanyIntro />

      {/* 3. Our Purpose & 4. Mission and Vision */}
      <AboutPurposeAndMission />

      {/* 5. Our Six Technology Divisions */}
      <AboutDivisions />

      {/* 6. Our Engineering Philosophy & 7. Our Approach to Innovation */}
      <AboutPhilosophyAndInnovation />

      {/* 8. Our Solution Development Process & 9. Why Choose GENZ DIGITAL */}
      <AboutProcessAndWhy />

      {/* 10. Our Technology Capabilities, 11. Industries We Support & 12. Contact CTA */}
      <AboutCapabilitiesIndustriesCta />
    </>
  );
}
