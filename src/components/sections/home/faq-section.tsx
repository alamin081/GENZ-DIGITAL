import { JsonLd } from "@/components/seo";
import { Container } from "@/components/ui";
import { homepageContent } from "@/content/homepage";
import { buildFaqSchema } from "@/lib/structured-data";
import { FaqAccordion } from "./faq-accordion";

export function FaqSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="border-b border-border bg-white py-20 sm:py-24 lg:py-28"
    >
      <JsonLd data={buildFaqSchema(homepageContent.faqs)} />

      <Container>
        <div
          data-gsap="section-heading"
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-14"
        >
          <h2
            id="faq-heading"
            className="text-section-display text-balance text-foreground"
          >
            Frequently Asked <span className="text-brand">Questions</span>
          </h2>
        </div>

        <div data-gsap="faq-wrap" className="mx-auto max-w-4xl">
          <FaqAccordion items={homepageContent.faqs} />
        </div>
      </Container>
    </section>
  );
}
