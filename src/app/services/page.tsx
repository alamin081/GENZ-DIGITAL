import type { Metadata } from "next";
import { JsonLd } from "@/components/seo";
import {
  ServicesCatalogBrowser,
  ServicesCtaSection,
  ServicesFaqSection,
  ServicesGsapOrchestrator,
  ServicesHero,
  ServicesTechMarquee,
} from "@/components/services";
import { Container } from "@/components/ui";
import {
  getAllDivisionsCatalog,
  getAllIndividualServices,
} from "@/content/services";
import { createPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildServiceCatalogSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Technology Engineering, AI, Infrastructure & Security Services",
  description:
    "Explore GENZ DIGITAL's six core engineering divisions and 32 specialized services across software engineering, AI automation, IT infrastructure and networking, data centers, physical security and CCTV surveillance, access control, and IoT smart systems in Bangladesh.",
  path: "/services",
  keywords: [
    "GENZ DIGITAL services",
    "software engineering services Bangladesh",
    "AI and intelligent automation services",
    "IT infrastructure and networking Bangladesh",
    "data center solutions Bangladesh",
    "CCTV and biometric access control Bangladesh",
    "IoT smart systems Bangladesh",
  ],
});

export default function ServicesPage() {
  const divisions = getAllDivisionsCatalog();
  const allServices = getAllIndividualServices();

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

      <ServicesGsapOrchestrator>
        {/* 1. Compact Services Hero */}
        <ServicesHero />

        {/* 2. Right-to-Left Original Brand Logo Tech Marquee */}
        <ServicesTechMarquee />

        {/* 3. Complete Interactive Service Catalog (All 6 Divisions & 32 Services) */}
        <section
          id="service-catalog"
          aria-labelledby="services-catalog-heading"
          className="overflow-x-clip border-b border-border bg-[#F8F8FC] py-20 sm:py-24"
        >
          <Container>
            <div
              data-gsap="svc-heading"
              className="mx-auto mb-12 max-w-3xl text-center sm:mb-14"
            >
              <p className="text-xs font-semibold tracking-[0.14em] text-brand-deep uppercase">
                Complete Service Catalog
              </p>
              <h2
                id="services-catalog-heading"
                className="text-section-display mt-3 text-balance text-foreground"
              >
                Explore All{" "}
                <span className="text-brand">
                  {allServices.length} Specialized Services
                </span>
              </h2>
              <p className="text-capability-desc mx-auto mt-4 max-w-2xl text-muted-foreground">
                Filter by engineering division or browse every individual
                capability — each backed by clear deliverables and direct
                architecture ownership.
              </p>
            </div>

            <ServicesCatalogBrowser divisions={divisions} />
          </Container>
        </section>

        {/* 4. Services FAQ */}
        <ServicesFaqSection />

        {/* 5. Dark Rounded Showcase CTA Card */}
        <ServicesCtaSection />
      </ServicesGsapOrchestrator>
    </>
  );
}
