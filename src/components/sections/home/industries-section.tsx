import Link from "next/link";
import {
  ArrowRight,
  Building,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui";
import { homepageContent, type IndustryItem } from "@/content/homepage";
import { MetricsCounterSection } from "./metrics-counter-section";

const INDUSTRY_ICON_MAP: Record<IndustryItem["icon"], LucideIcon> = {
  "building-2": Building2,
  factory: Factory,
  "graduation-cap": GraduationCap,
  "heart-pulse": HeartPulse,
  "shopping-bag": ShoppingBag,
  landmark: Landmark,
  building: Building,
  layers: Layers,
};

const PASTEL_CARD_BG = [
  "bg-[#FDDDF0]", // Blush Pink
  "bg-[#D8F8E8]", // Mint Green
  "bg-[#DFD3FB]", // Soft Lavender
  "bg-[#C5E5FC]", // Sky Blue
  "bg-[#FCEACC]", // Warm Peach
  "bg-[#D8F8E8]", // Mint Green
  "bg-[#DFD3FB]", // Soft Lavender
  "bg-[#C5E5FC]", // Sky Blue
] as const;

export function IndustriesSection() {
  return (
    <section
      aria-labelledby="industries-heading"
      data-gsap="industries-section"
      className="relative overflow-hidden bg-[#0E0E2C] pt-20 pb-0 sm:pt-24 lg:pt-28"
    >
      {/* Subtle Decorative Top-Right Pastel Accent Arc */}
      <span
        aria-hidden="true"
        data-gsap="parallax-orb"
        className="pointer-events-none absolute -top-10 right-10 size-20 rounded-full bg-[#D8F8E8] opacity-90 sm:right-20"
      />

      <Container className="relative">
        {/* Centered Header Matching Core Capabilities Typography Scale */}
        <div
          data-gsap="section-heading"
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <h2
            id="industries-heading"
            className="text-section-display text-balance text-white"
          >
            Industries We Power with{" "}
            <span className="text-brand">Innovation</span>
          </h2>
          <p className="text-capability-desc mx-auto mt-5 max-w-2xl text-[#CBD5E1]">
            Our deep engineering expertise across diverse sectors empowers us to
            design resilient software, AI, infrastructure, and security systems
            tailored to your operational realities.
          </p>
        </div>

        {/* 3-Column Generous Pastel Leaf-Shape Cards */}
        <div data-gsap="industry-grid" className="industries-grid">
          {homepageContent.industries.map((industry, index) => {
            const Icon = INDUSTRY_ICON_MAP[industry.icon];
            const pastelBg =
              PASTEL_CARD_BG[index % PASTEL_CARD_BG.length] ?? "bg-[#C5E5FC]";

            return (
              <div
                key={industry.title}
                data-gsap="industry-card"
                className="industries-grid-item"
              >
                <Link
                  href={industry.href}
                  className={`industry-petal-card group hover-tilt flex h-full flex-col items-center justify-between ${pastelBg} px-8 py-9 text-center text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0E2C]`}
                >
                  <div className="flex flex-col items-center">
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.85}
                      className="size-10 text-[#111827]"
                    />

                    <h3 className="industry-card-title mt-5 text-[#111827]">
                      {industry.title}
                    </h3>

                    <p className="industry-card-desc mt-3.5 text-[#374151]">
                      {industry.summary}
                    </p>
                  </div>

                  <span className="mt-7 inline-flex items-center gap-1.5 text-base font-medium text-[#111827]">
                    <span>Learn More</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-150 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </div>
            );
          })}
        </div>

        {/* Docked Full-Width Brand Metrics Strip at Bottom Edge */}
        <div data-gsap="metrics-wrap">
          <MetricsCounterSection />
        </div>
      </Container>
    </section>
  );
}
