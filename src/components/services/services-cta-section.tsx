import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui";
import { servicesPageContent } from "@/content/services";

export function ServicesCtaSection() {
  const { finalCta } = servicesPageContent;

  return (
    <section
      aria-labelledby="services-cta-heading"
      className="bg-[#F8F8FC] py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div data-gsap="svc-cta-card" className="cta-showcase-card">
          {/* Exact Home-Page Architectural Concentric Arcs */}
          <svg
            aria-hidden="true"
            data-gsap="svc-cta-arcs"
            viewBox="0 0 1200 420"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          >
            <circle
              cx="1090"
              cy="40"
              r="260"
              stroke="#3B9AF2"
              strokeWidth="1.2"
            />
            <circle
              cx="1090"
              cy="40"
              r="185"
              stroke="#93C5FD"
              strokeWidth="1"
              strokeDasharray="6 8"
            />
            <circle
              cx="110"
              cy="390"
              r="220"
              stroke="#3B9AF2"
              strokeWidth="1.2"
            />
          </svg>

          <div className="relative mx-auto max-w-3xl text-center">
            <h2
              id="services-cta-heading"
              className="text-section-display text-balance text-white"
            >
              Not Sure Which{" "}
              <span className="text-brand">Combination of Services</span> Fits
              Your Requirements?
            </h2>

            <p className="text-capability-desc mx-auto mt-5 max-w-2xl text-[#CBD5E1]">
              {finalCta.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href={finalCta.primaryCta.href}
                className="cta-primary-btn group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0E2C]"
              >
                <span>{finalCta.primaryCta.label}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href={finalCta.secondaryCta.href}
                className="cta-secondary-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0E2C]"
              >
                <span>{finalCta.secondaryCta.label}</span>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
