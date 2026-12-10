import { homepageContent } from "@/content/homepage";
import { HeroArchitectureBackdrop } from "./hero-architecture-backdrop";
import { HeroCarousel } from "./hero-carousel";

export function HeroSection() {
  const { hero } = homepageContent;

  return (
    <section
      aria-labelledby="hero-heading"
      className="hero-stage relative flex flex-col justify-between overflow-x-clip bg-[#FBFDD8]"
    >
      <HeroArchitectureBackdrop />

      <div className="hero-stage-inner relative flex w-full flex-1 flex-col justify-center">
        <HeroCarousel slides={hero.slides} intervalMs={4200} />
      </div>

      {/* Clean Subtle Convex Curved Bottom Edge into Pure White */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative w-full leading-none"
      >
        <svg
          viewBox="0 0 1440 36"
          fill="none"
          preserveAspectRatio="none"
          className="block h-6 w-full sm:h-7 lg:h-8"
        >
          <path
            d="M0 36 Q720 0 1440 36 V36 H0 Z"
            fill="#F8F8FC"
          />
        </svg>
      </div>
    </section>
  );
}
