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
import { Container, RevealOnScroll } from "@/components/ui";
import { homepageContent, type IndustryItem } from "@/content/homepage";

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
      className="relative overflow-hidden bg-[#0E0E2C] py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle Decorative Top-Right Pastel Accent Arc (Matching Reference) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-10 size-20 rounded-full bg-[#D8F8E8] opacity-90 sm:right-20"
      />

      <Container className="relative">
        {/* Centered Header Matching Previous Section's Regular-Weight Large Display Style */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2
            id="industries-heading"
            className="text-section-display text-balance text-white"
          >
            Industries We Power with Innovation
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Our deep engineering expertise across diverse sectors empowers us to
            design resilient software, AI, infrastructure, and security systems
            tailored to your operational realities.
          </p>
        </div>

        {/* 4x2 Generous Pastel Leaf-Shape Cards for All 8 Real Industries */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {homepageContent.industries.map((industry, index) => {
            const Icon = INDUSTRY_ICON_MAP[industry.icon];
            const pastelBg =
              PASTEL_CARD_BG[index % PASTEL_CARD_BG.length] ?? "bg-[#C5E5FC]";

            return (
              <RevealOnScroll
                key={industry.title}
                delayMs={(index % 4) * 50}
                className="h-full"
              >
                <Link
                  href={industry.href}
                  className={`industry-petal-card group hover-tilt flex h-full flex-col items-center justify-between ${pastelBg} px-6 py-8 text-center text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0E2C]`}
                >
                  <div className="flex flex-col items-center">
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.6}
                      className="size-8 text-[#111827]"
                    />

                    <h3 className="mt-4 font-heading text-xl leading-snug font-normal tracking-[-0.015em] text-[#111827]">
                      {industry.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.65] text-[#374151] sm:text-[15px]">
                      {industry.summary}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#111827]">
                    <span>Learn More</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-3.5 transition-transform duration-150 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </RevealOnScroll>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
