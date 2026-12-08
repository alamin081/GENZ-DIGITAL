import { FaqAccordion } from "@/components/sections/home/faq-accordion";
import { JsonLd } from "@/components/seo";
import { ActionLink, Section, SectionHeader } from "@/components/ui";
import { servicesPageContent } from "@/content/services";
import { buildFaqSchema } from "@/lib/structured-data";

export function ServicesFaqSection() {
  return (
    <Section
      surface="subtle"
      spacing="default"
      bordered="bottom"
      aria-labelledby="services-faq-heading"
    >
      <JsonLd data={buildFaqSchema(servicesPageContent.faqs)} />

      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="space-y-4 lg:col-span-4">
          <SectionHeader
            eyebrow="Service Engagement FAQ"
            title="Common Questions About Our Services"
            description="Answers on scoping individual services, site assessments, existing hardware integration, and international remote delivery."
            titleId="services-faq-heading"
          />
          <div className="pt-2">
            <ActionLink href="/contact" withArrow>
              Ask our engineering team directly
            </ActionLink>
          </div>
        </div>

        <div className="lg:col-span-8">
          <FaqAccordion items={servicesPageContent.faqs} />
        </div>
      </div>
    </Section>
  );
}
