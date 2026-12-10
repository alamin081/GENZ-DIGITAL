import type { Metadata } from "next";
import {
  IndustriesSection,
  IntegratedApproachSection,
  ProcessSection,
} from "@/components/sections/home";
import { JsonLd } from "@/components/seo";
import {
  ServiceDivisionSection,
  ServicesCtaSection,
  ServicesFaqSection,
  ServicesHero,
  ServicesIntro,
} from "@/components/services";
import { getAllDivisionsCatalog } from "@/content/services";
import { createPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildServiceCatalogSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Technology Engineering, AI, Infrastructure & Security Services",
  description:
    "Explore GENZ DIGITAL's six engineering divisions and 38 specialized services across software engineering, AI automation, IT infrastructure, data centers, CCTV surveillance, access control, IoT, and IT consultancy in Bangladesh.",
  path: "/services",
  keywords: [
    "GENZ DIGITAL services",
    "software engineering services Bangladesh",
    "AI and intelligent automation services",
    "IT infrastructure and data center solutions Bangladesh",
    "CCTV and biometric access control Bangladesh",
    "IoT smart building automation",
    "IT consultancy and IT consultancy Bangladesh",
  ],
});

export default function ServicesPage() {
  const divisions = getAllDivisionsCatalog();

  const structuredData = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ]),
    buildServiceCatalogSchema(divisions),
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* 1. SEO-Focused Hero */}
      <ServicesHero />

      {/* 2. Introduction to Our Services */}
      <ServicesIntro />

      {/* 3 & 4. Six Main Service Divisions & 38 Individual Service Cards */}
      {divisions.map((division, index) => (
        <ServiceDivisionSection
          key={division.slug}
          division={division}
          surface={index % 2 === 0 ? "subtle" : "canvas"}
        />
      ))}

      {/* 5. Integrated Technology Solutions */}
      <IntegratedApproachSection />

      {/* 6. Industries Served */}
      <IndustriesSection />

      {/* 7. Implementation Process */}
      <ProcessSection />

      {/* 8. Frequently Asked Questions */}
      <ServicesFaqSection />

      {/* 9. Consultation CTA */}
      <ServicesCtaSection />
    </>
  );
}
