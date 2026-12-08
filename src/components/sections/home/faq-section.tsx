import { JsonLd } from "@/components/seo";
import { ActionLink, Section, SectionHeader } from "@/components/ui";
import { homepageContent } from "@/content/homepage";
import { buildFaqSchema } from "@/lib/structured-data";
import { FaqAccordion } from "./faq-accordion";

export function FaqSection() {
  return (
    <Section
      surface="subtle"
      spacing="default"
      bordered="bottom"
      aria-labelledby="faq-heading"
    >
      <JsonLd data={buildFaqSchema(homepageContent.faqs)} />

      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="space-y-4 lg:col-span-4">
          <SectionHeader
            eyebrow="Frequently Asked Questions"
            title="Clarity Before You Commit"
            description="Straightforward answers on how GENZ DIGITAL scopes, engineers, integrates, and supports technology projects."
            titleId="faq-heading"
          />
          <div className="pt-2">
            <ActionLink href="/contact" withArrow>
              Have a specific technical question?
            </ActionLink>
          </div>
        </div>

        <div className="lg:col-span-8">
          <FaqAccordion items={homepageContent.faqs} />
        </div>
      </div>
    </Section>
  );
}
