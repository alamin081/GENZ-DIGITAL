import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { homepageContent } from "@/content/homepage";
import { CtaChatBubbleSvg } from "./cta-chat-bubble-svg";

export function FinalCtaSection() {
  const { finalCta } = homepageContent;

  return (
    <section
      aria-labelledby="final-cta-heading"
      data-gsap="cta-section"
      className="home-cta-band overflow-x-clip py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-12 md:grid-cols-12 lg:gap-16">
          {/* Left Column: Brand-Consistent Display Heading, Copy & Pill Actions */}
          <div data-gsap="cta-left" className="md:col-span-7 lg:col-span-6">
            <h2
              id="final-cta-heading"
              className="text-section-display text-balance text-foreground"
            >
              <span className="block">{finalCta.titleLine1}</span>
              <span className="block text-brand">{finalCta.titleLine2}</span>
            </h2>

            <p className="text-capability-desc mt-5 max-w-[30rem] text-muted-foreground">
              {finalCta.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="home-cta-btn-dark group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F8FC]"
              >
                <span>{finalCta.primaryCta.label}</span>
                <ChevronRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2.25}
                />
              </a>

              <a
                href={siteConfig.contact.phoneHref}
                className="home-cta-btn-outline group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F8FC]"
              >
                <span>{finalCta.secondaryCta.label}</span>
                <ChevronRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2.25}
                />
              </a>
            </div>
          </div>

          {/* Right Column: Sculptural 3D Messenger-Blue Chat Bubble */}
          <div className="flex items-center justify-center md:col-span-5 md:justify-end lg:col-span-6 lg:justify-center">
            <div data-gsap="cta-bubble">
              <div data-gsap="cta-bubble-float">
                <CtaChatBubbleSvg className="home-cta-bubble h-auto w-[240px] sm:w-[275px] lg:w-[310px]" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
