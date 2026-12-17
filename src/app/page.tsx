import type { Metadata } from "next";
import {
  CompanyIntroSection,
  DivisionsSection,
  FaqSection,
  FinalCtaSection,
  HeroSection,
  HomeGsapOrchestrator,
  IndustriesSection,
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
      "GENZ DIGITAL is a Bangladesh-based technology engineering company delivering custom software, AI automation, IT infrastructure and networking, data center solutions, physical security and surveillance, and IoT smart systems.",
    path: "/",
    keywords: [
      "GENZ DIGITAL",
      "software engineering company Bangladesh",
      "AI automation Bangladesh",
      "IT infrastructure and networking Bangladesh",
      "data center solutions Bangladesh",
      "intelligent CCTV and access control",
      "IoT smart systems",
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
      <HomeGsapOrchestrator>
        <HeroSection />
        <CompanyIntroSection />
        <DivisionsSection />
        <IndustriesSection />
        <WhyChooseSection />
        <TechnologyStackSection />
        <FaqSection />
        <FinalCtaSection />
      </HomeGsapOrchestrator>
    </>
  );
}
