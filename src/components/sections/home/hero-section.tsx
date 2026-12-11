import { Fragment } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Globe,
  Landmark,
  Play,
  Settings,
  Users,
} from "lucide-react";
import { servicesConfig } from "@/config/services";
import { homepageContent } from "@/content/homepage";
import type { ServiceSlug } from "@/types";

const HERO_SOLUTION_LABELS: Record<ServiceSlug, string> = {
  "software-engineering": "Software",
  "ai-intelligent-automation": "Applied AI",
  "it-infrastructure-networking": "IT & Networks",
  "data-center-infrastructure": "Data Centers",
  "physical-security-surveillance": "Surveillance",
  "iot-smart-automation": "IoT & Smart Systems",
};

const HERO_SOLUTIONS = servicesConfig.map((service) => ({
  slug: service.slug,
  label: HERO_SOLUTION_LABELS[service.slug],
  href: `/services/${service.slug}`,
}));

const HERO_STATS = [
  {
    value: "06",
    label: "Core Solutions",
    icon: Users,
  },
  {
    value: "32",
    label: "Capabilities",
    icon: Settings,
  },
  {
    value: "08",
    label: "Industry Sectors",
    icon: Landmark,
  },
  {
    value: "BD + Global",
    label: "Market Focus",
    icon: Globe,
  },
] as const;

export function HeroSection() {
  const { hero } = homepageContent;

  return (
    <section
      aria-labelledby="hero-heading"
      className="genz-hero-bg relative isolate flex w-full flex-col justify-between overflow-hidden bg-[#111A16] text-[#F9F7F2] lg:min-h-[100svh]"
    >
      <link
        rel="preload"
        as="image"
        href="/images/homepage/hero-datacenter-corridor.webp"
        type="image/webp"
        fetchPriority="high"
      />

      {/* Right Architectural Corridor Photo + Crisp Vector Diagonal Geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* High-res Data Center Corridor anchored on right focal canvas (~1:1 pixel fidelity up to 2560px) */}
        <div className="genz-hero-corridor absolute inset-y-0 right-0 w-full lg:w-[66%]" />

        {/* Mobile/Tablet directional readability scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#111A16]/88 via-[#111A16]/68 to-[#111A16]/88 lg:hidden" />

        {/* Desktop Left-to-Right Deep Graphite Seamless Blend + Subtle Ambient Lighting */}
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#111A16] via-[#111A16]/94 via-34% to-transparent to-58%" />
        <div
          className="hidden lg:block absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 36% 52% at 6% 32%, rgba(84, 44, 56, 0.36) 0%, transparent 72%), radial-gradient(ellipse 32% 40% at 46% 86%, rgba(25, 200, 117, 0.16) 0%, transparent 70%)",
          }}
        />

        {/* Infinite-Resolution SVG Architectural Diagonal Planes & Specular Edge Beams (Desktop) */}
        <svg
          viewBox="0 0 1920 1080"
          preserveAspectRatio="none"
          className="hidden lg:block absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="heroFacetA" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#111A16" stopOpacity="0.96" />
              <stop offset="68%" stopColor="#0E281C" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#19C875" stopOpacity="0.16" />
            </linearGradient>
            <linearGradient id="heroFacetB" x1="15%" y1="0%" x2="95%" y2="85%">
              <stop offset="0%" stopColor="#542C38" stopOpacity="0.22" />
              <stop offset="60%" stopColor="#111A16" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#19C875" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="heroBeamEdge" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#19C875" stopOpacity="0.28" />
              <stop offset="62%" stopColor="#19C875" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#82977E" stopOpacity="0.18" />
            </linearGradient>
          </defs>

          {/* Left base diagonal facet */}
          <polygon points="0,0 1160,0 855,830 0,1080" fill="url(#heroFacetA)" />
          {/* Secondary layered translucent architectural plane */}
          <polygon points="0,0 1030,0 790,740 0,480" fill="url(#heroFacetB)" />
          {/* Crisp lower floor diagonal plane */}
          <polygon
            points="0,785 855,830 1080,1080 0,1080"
            fill="#111A16"
            fillOpacity="0.72"
          />
          {/* Razor-sharp specular emerald architectural diagonal edge */}
          <line
            x1="1160"
            y1="0"
            x2="855"
            y2="830"
            stroke="url(#heroBeamEdge)"
            strokeWidth="2.2"
          />
          <line
            x1="1030"
            y1="0"
            x2="790"
            y2="740"
            stroke="#19C875"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
          <line
            x1="855"
            y1="830"
            x2="0"
            y2="1080"
            stroke="#19C875"
            strokeOpacity="0.24"
            strokeWidth="1.2"
          />
        </svg>

        {/* Bottom subtle fade behind stats bar */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#111A16]/90 to-transparent" />
      </div>

      {/* Main Hero Foreground Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-4 pt-24 pb-6 sm:px-6 sm:pt-28 sm:pb-8 lg:px-10 lg:pt-[clamp(6.75rem,11.5vh,8rem)] lg:pb-[clamp(1.25rem,2.6vh,2.25rem)]">
        {/* Two-Sided Hero Grid */}
        <div className="my-auto grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
          {/* Left Column: Category Badge, Emerald-Highlighted Headline, Copy & Dual CTAs */}
          <div className="min-w-0 space-y-4 sm:space-y-5 lg:col-span-7 lg:pb-1">
            <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-[#82977E]/40 bg-[#111A16]/80 px-4 py-1.5 backdrop-blur-md">
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full bg-[#19C875]"
              />
              <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#E8E9DF] uppercase sm:text-[11px]">
                {hero.eyebrow}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="font-heading text-[clamp(2rem,6.5vw,2.75rem)] leading-[1.07] font-bold tracking-[-0.028em] text-[#F9F7F2] sm:text-[clamp(2.5rem,4.6vw,3.15rem)] lg:text-[clamp(2.65rem,3.3vw,3.65rem)]"
            >
              Everything Your
              <br className="hidden lg:inline" /> Business Needs to
              <br className="hidden lg:inline" />{" "}
              <span className="whitespace-nowrap text-[#19C875]">
                Go Digital
              </span>{" "}
              and{" "}
              <span className="whitespace-nowrap text-[#19C875]">Grow.</span>
            </h1>

            <p className="max-w-[540px] text-[15px] leading-relaxed text-[#F9F7F2]/86 sm:text-[16px] xl:text-[17px]">
              {hero.description}
            </p>

            {/* STRICTLY ONE Hero CTA: Explore Our Solutions (Consultation CTA remains in Header only) */}
            <div className="pt-1 sm:pt-2">
              <Link
                href={hero.secondaryCta.href}
                className="genz-btn-burgundy group inline-flex items-center gap-3 rounded-full py-2.5 pr-6 pl-3 text-sm font-semibold sm:text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19C875] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111A16]"
              >
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/12 text-[#F9F7F2] transition-transform duration-150 group-hover:scale-105 sm:size-9">
                  <Play
                    aria-hidden="true"
                    className="ml-0.5 size-3.5 fill-current"
                  />
                </span>
                <span>{hero.secondaryCta.label}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-150 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* Right Column: Translucent Six Integrated Core Solutions Card */}
          <div className="min-w-0 lg:col-span-5 lg:pb-1">
            <div className="genz-glass-solutions-panel rounded-2xl p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#19C875]/35 bg-[#111A16]/85"
                  >
                    <svg
                      viewBox="0 0 36 36"
                      fill="none"
                      className="size-7"
                    >
                      <path
                        d="M18 6L30 12.2L18 18.4L6 12.2L18 6Z"
                        fill="#19C875"
                      />
                      <path
                        d="M6 18L18 24.2L30 18"
                        stroke="#E8E9DF"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M6 23.8L18 30L30 23.8"
                        stroke="#9C5168"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>

                  <div className="min-w-0">
                    <p className="font-heading text-[15px] font-bold tracking-tight text-[#F9F7F2] sm:text-base">
                      Six Integrated Core Solutions
                    </p>
                    <p className="mt-0.5 text-xs text-[#E8E9DF]/82">
                      Bangladesh On-Site &bull; International Remote Delivery
                    </p>
                  </div>
                </div>

                <Link
                  href="#core-divisions"
                  aria-label="Explore Six Integrated Core Solutions"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-white/24 bg-white/8 text-[#F9F7F2] transition-all duration-150 hover:border-[#19C875] hover:bg-[#542C38] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19C875] sm:size-10"
                >
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>

              <ul
                aria-label="Six integrated core solutions summary"
                className="mt-4 grid grid-cols-2 gap-x-2.5 gap-y-2.5 border-t border-white/12 pt-4 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,0.9fr)_minmax(0,1.3fr)] sm:gap-x-3 lg:grid-cols-2 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,0.9fr)_minmax(0,1.3fr)]"
              >
                {HERO_SOLUTIONS.map((solution) => (
                  <li key={solution.slug} className="min-w-0">
                    <Link
                      href={solution.href}
                      className="group inline-flex max-w-full items-center gap-1.5 rounded-sm text-[11px] font-medium text-[#F9F7F2]/92 transition-colors hover:text-[#19C875] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19C875] sm:gap-2 sm:text-xs"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-[#19C875] text-[#111A16] transition-transform duration-150 group-hover:scale-110"
                      >
                        <Check className="size-2.5 stroke-[3]" />
                      </span>
                      <span className="truncate">{solution.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Statistics & Trust Bar */}
        <div
          aria-label="GENZ DIGITAL verified company metrics"
          className="genz-glass-stats-bar mt-7 rounded-3xl px-4 py-4 sm:px-6 sm:py-5 lg:mt-[clamp(1.25rem,3vh,2.25rem)] lg:rounded-full lg:px-5 lg:py-3.5 xl:px-7"
        >
          <div className="grid grid-cols-2 gap-x-4 gap-y-4 lg:flex lg:items-center lg:justify-between lg:gap-2.5 xl:gap-4">
            {HERO_STATS.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Fragment key={stat.label}>
                  {index > 0 ? (
                    <div
                      aria-hidden="true"
                      className="hidden h-9 w-px shrink-0 bg-white/16 lg:block"
                    />
                  ) : null}
                  <div className="flex min-w-0 shrink-0 items-center gap-2.5 xl:gap-3">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-[#19C875]/32 bg-[#111A16]/85 text-[#19C875] xl:size-10">
                      <Icon aria-hidden="true" className="size-4 xl:size-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-base leading-tight font-bold tracking-tight whitespace-nowrap text-[#F9F7F2] sm:text-lg xl:text-xl">
                        {stat.value}
                      </p>
                      <p className="whitespace-nowrap text-[11px] text-[#E8E9DF]/80 xl:text-xs">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                </Fragment>
              );
            })}

            <div
              aria-hidden="true"
              className="hidden h-9 w-px shrink-0 bg-white/16 lg:block"
            />

            <div className="col-span-2 flex items-center gap-2.5 border-t border-white/12 pt-3.5 lg:border-t-0 lg:pt-0 xl:gap-3">
              <span
                aria-hidden="true"
                className="h-[3px] w-6 shrink-0 rounded-full bg-[#19C875] xl:w-7"
              />
              <p className="text-xs leading-snug font-medium tracking-[0.01em] text-[#F9F7F2]/92 lg:max-w-[180px] lg:text-[11px] xl:max-w-none xl:text-sm">
                Building a Smarter, More Connected Future
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
