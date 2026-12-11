import type { Metadata } from "next";
import {
  CompanyIntroSection,
  DivisionsSection,
  FaqSection,
  FeaturedProjectsSection,
  FeaturedSolutionsSection,
  FinalCtaSection,
  HeroSection,
  IndustriesSection,
  InsightsSection,
  IntegratedApproachSection,
  MetricsCounterSection,
  ProcessSection,
  TechnologyStackSection,
  WhyChooseSection,
} from "@/components/sections/home";
import { JsonLd } from "@/components/seo";
import { createPageMetadata } from "@/lib/seo";
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Software, AI, Infrastructure & Physical Security Engineering in Bangladesh",
    description:
      "GENZ DIGITAL is a Bangladesh-based technology engineering company delivering custom software, AI automation, IT infrastructure, data centers, intelligent surveillance, IoT, and IT consultancy.",
    path: "/",
    keywords: [
      "GENZ DIGITAL",
      "software engineering company Bangladesh",
      "AI automation Bangladesh",
      "data center solutions Bangladesh",
      "intelligent CCTV and access control",
      "IoT smart automation",
      "IT consultancy Bangladesh",
    ],
  }),
  title: {
    absolute:
      "GENZ DIGITAL | Software, AI, Infrastructure & Physical Security Engineering in Bangladesh",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[buildOrganizationSchema(), buildWebSiteSchema()]}
      />
      <HeroSection />
      <CompanyIntroSection />
      <DivisionsSection />
      <IndustriesSection />
      <MetricsCounterSection />
      <WhyChooseSection />
      <FeaturedSolutionsSection />
      <TechnologyStackSection />
      <FeaturedProjectsSection />
      <ProcessSection />
      <IntegratedApproachSection />
      <InsightsSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
