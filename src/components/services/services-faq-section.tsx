import { FaqAccordion } from "@/components/sections/home/faq-accordion";
import { JsonLd } from "@/components/seo";
import { Container } from "@/components/ui";
import { servicesPageContent } from "@/content/services";
import { buildFaqSchema } from "@/lib/structured-data";

export function ServicesFaqSection() {
  return (
    <section
      aria-labelledby="services-faq-heading"
      className="border-b border-border bg-white py-20 sm:py-24 lg:py-28"
    >
      <JsonLd data={buildFaqSchema(servicesPageContent.faqs)} />

      <Container>
        <div
          data-gsap="svc-heading"
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-14"
        >
          <h2
            id="services-faq-heading"
            className="text-section-display text-balance text-foreground"
          >
            Frequently Asked <span className="text-brand">Questions</span>
          </h2>
          <p className="text-capability-desc mt-4 text-muted-foreground">
            Clear answers on individual service scopes, on-site engineering
            assessments, legacy integration, and remote global delivery.
          </p>
        </div>

        <div data-gsap="svc-faq-wrap" className="mx-auto max-w-4xl">
          <FaqAccordion items={servicesPageContent.faqs} />
        </div>
      </Container>
    </section>
  );
}
