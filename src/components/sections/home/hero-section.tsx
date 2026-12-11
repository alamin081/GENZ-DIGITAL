import { homepageContent } from "@/content/homepage";
import { HeroCarousel } from "./hero-carousel";

export function HeroSection() {
  const { hero } = homepageContent;

  return (
    <section
      aria-labelledby="hero-heading"
      className="hero-stage relative flex flex-col overflow-x-clip bg-[#0b1a33]"
    >
      <HeroCarousel slides={hero.slides} />

      {/* Subtle full-width rainbow-arc curve into the next section */}
      <div aria-hidden="true" className="hero-curve">
        <svg viewBox="0 0 1440 36" fill="none" preserveAspectRatio="none">
          <path d="M0 36 Q 720 0 1440 36 Z" fill="#F8F8FC" />
        </svg>
      </div>
    </section>
  );
}
