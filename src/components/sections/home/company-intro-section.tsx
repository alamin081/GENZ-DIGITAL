import Link from "next/link";
import { Container } from "@/components/ui";
import { homepageContent } from "@/content/homepage";
import { SolutionIllustratedIcon } from "./solution-illustrated-icon";

export function CompanyIntroSection() {
  return (
    <section
      aria-labelledby="company-intro-heading"
      className="bg-[#F8F8FC] pt-10 pb-16 sm:pt-12 sm:pb-20"
    >
      <Container size="wide" className="lg:px-6">
        {/* Centered Heading Matching Reference: "Our Core Solutions" with Curved Primary Underline */}
        <div
          data-gsap="section-heading"
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <h2
            id="company-intro-heading"
            className="text-section-display inline-flex flex-wrap items-baseline justify-center gap-x-2.5 text-foreground"
          >
            <span>Our</span>
            <span className="text-brand-deep">Core Solutions</span>
          </h2>
        </div>

        {/* 4x2 Symmetrical Showcase Cards (Exact Reference Card Anatomy + Official #3B9AF2 Primary) */}
        <div
          data-gsap="solution-grid"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4"
        >
          {homepageContent.featuredSolutions.map((solution) => (
            <div
              key={solution.id}
              data-gsap="solution-card"
              className="h-full"
            >
              <article className="solution-card flex h-full flex-col items-center justify-between rounded-2xl border border-border/90 bg-white px-5 py-8 text-center shadow-enterprise-xs">
                <div className="flex flex-col items-center">
                  {/* Circular Medallion — Full-Colour Illustration Scales Down on Hover */}
                  <div className="solution-medallion">
                    <SolutionIllustratedIcon
                      id={solution.id}
                      className="solution-icon"
                    />
                  </div>

                  {/* Crisp Centered Solution Title */}
                  <h3 className="mt-6 font-heading text-lg leading-snug font-medium tracking-[-0.01em] text-foreground">
                    {solution.title}
                  </h3>
                </div>

                {/* Primary Button — White Fill Sweeps Left → Right Over the Blue on Hover */}
                <div className="mt-6">
                  <Link href={solution.href} className="solution-btn">
                    <span>View Details</span>
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
