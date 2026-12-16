import { Container } from "@/components/ui";
import { aboutPageContent } from "@/content/about";

const CORE_VALUE_DETAILS = [
  "Every system begins with clear architectural blueprints and realistic operational requirements.",
  "Software, AI, servers, surveillance, and sensors are engineered to interoperate cleanly.",
  "Transparent documentation and open standards ensure long-term client ownership.",
  "Reliable post-deployment guidance keeps mission-critical environments running smoothly.",
] as const;

export function AboutPurposeAndMission() {
  const { missionVision } = aboutPageContent;

  return (
    <div className="about-editorial-canvas overflow-x-clip">
      {/* Band 4: Centered Story + Floating White Quote Card */}
      <section
        aria-labelledby="about-story-ring-heading"
        data-gsap="about-story-section"
        className="py-14 sm:py-20"
      >
        <Container>
          <div
            data-gsap="about-story-heading"
            className="mx-auto mb-10 max-w-2xl text-center"
          >
            <p className="text-xs font-semibold tracking-[0.14em] text-brand-deep uppercase">
              Our Story
            </p>
            <h2
              id="about-story-ring-heading"
              className="text-section-display mt-3 text-balance text-foreground"
            >
              How we built GENZ DIGITAL
            </h2>
            <p className="text-capability-desc mt-4 text-muted-foreground">
              Five specialized engineering divisions united under one accountable
              technical roof in Bangladesh.
            </p>
          </div>

          {/* Floating Pure White Quote Card */}
          <div data-gsap="about-quote-card" className="about-quote-card">
            <blockquote className="text-capability-title text-balance text-foreground">
              &ldquo;We started GENZ DIGITAL to build a technology partner that
              treats software and infrastructure as one dependable system.&rdquo;
            </blockquote>
            <p
              data-gsap="about-quote-author"
              className="mt-6 text-sm font-medium text-muted-foreground"
            >
              MD AL AMIN &amp; MD Husne Jaman Shahed &mdash; Founders, GENZ DIGITAL
            </p>
          </div>
        </Container>
      </section>

      {/* Band 5: "4 Things We Won't Compromise On" (Left Heading + Right 2x2 White Cards) */}
      <section
        aria-labelledby="about-values-heading"
        data-gsap="about-values-section"
        className="py-16 sm:py-24"
      >
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div data-gsap="about-values-left" className="space-y-5 lg:col-span-5">
              <h2
                id="about-values-heading"
                className="text-section-display text-balance text-foreground"
              >
                4 things we won&apos;t compromise on
              </h2>
              <p className="text-capability-desc text-muted-foreground">
                The engineering principles guiding every platform, network, and
                security deployment we deliver.
              </p>

              {/* Editorial Brand Ring Accent (Matching Reference Bottom-Left Graphic) */}
              <div
                data-gsap="about-values-ring"
                className="pt-4"
                aria-hidden="true"
              >
                <svg
                  data-gsap="about-values-ring-svg"
                  viewBox="0 0 120 120"
                  fill="none"
                  className="size-24"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="38"
                    stroke="#3B9AF2"
                    strokeWidth="12"
                  />
                  <circle cx="60" cy="60" r="14" fill="#FF6B4A" />
                  <circle cx="94" cy="34" r="7" fill="#FFB800" />
                </svg>
              </div>
            </div>

            <div
              data-gsap="about-values-grid"
              className="grid gap-4 sm:grid-cols-2 lg:col-span-7"
            >
              {missionVision.coreValues.slice(0, 4).map((value, index) => (
                <article
                  key={value}
                  data-gsap="about-value-tile"
                  className="about-value-tile"
                >
                  <span className="font-heading text-sm font-semibold text-brand">
                    0{index + 1}
                  </span>
                  <div className="mt-6 space-y-2">
                    <h3 className="font-heading text-xl font-medium text-foreground">
                      {value}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {CORE_VALUE_DETAILS[index] ?? ""}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
