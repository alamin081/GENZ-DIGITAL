import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RevealOnScroll, Section } from "@/components/ui";
import { homepageContent } from "@/content/homepage";

export function FeaturedSolutionsSection() {
  return (
    <Section
      surface="dark"
      spacing="spacious"
      aria-labelledby="featured-solutions-heading"
    >
      {/* Centered Header (Exact Reference Rhythm) */}
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <h2
          id="featured-solutions-heading"
          className="text-heading-lg font-semibold text-surface-dark-foreground"
        >
          Our Core Solutions
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-surface-dark-muted sm:text-[15px]">
          Deploy focused digital or physical systems independently, or combine
          capabilities into a unified enterprise architecture.
        </p>
      </div>

      {/* 2-Column Clean Horizontal-Divided Editorial List */}
      <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
        {homepageContent.featuredSolutions.map((solution, index) => (
          <RevealOnScroll
            key={solution.id}
            delayMs={(index % 2) * 60}
            className="border-t border-surface-dark-border py-7"
          >
            <Link
              href={solution.href}
              className="group block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-surface-dark"
            >
              <h3 className="font-heading text-lg font-semibold tracking-[-0.015em] text-surface-dark-foreground transition-enterprise group-hover:text-accent-cyan-bright sm:text-xl">
                {solution.title}
              </h3>

              <p className="mt-2.5 text-sm leading-[1.65] text-surface-dark-muted">
                {solution.summary}
              </p>

              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-cyan-bright transition-enterprise group-hover:text-white">
                <span>Read More</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-150 group-hover:translate-x-1"
                />
              </span>
            </Link>
          </RevealOnScroll>
        ))}
      </div>
    </Section>
  );
}
