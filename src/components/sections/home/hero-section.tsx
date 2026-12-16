import { homepageContent } from "@/content/homepage";
import { HeroCarousel } from "./hero-carousel";

export function HeroSection() {
  const { hero } = homepageContent;

  return (
    <section
      aria-labelledby="hero-heading"
      data-gsap="hero-section"
      className="hero-stage relative -mt-[88px] flex flex-col overflow-hidden bg-[#0b1a33] lg:-mt-[96px]"
    >
      <HeroCarousel slides={hero.slides} />

      {/* Subtle full-width rainbow-arc curve into the next section */}
      <div aria-hidden="true" className="hero-curve">
        <svg viewBox="0 0 1440 40" fill="none" preserveAspectRatio="none">
          <path d="M0 36 Q 720 0 1440 36 L 1440 40 L 0 40 Z" fill="#F8F8FC" />
        </svg>
      </div>
    </section>
  );
}
