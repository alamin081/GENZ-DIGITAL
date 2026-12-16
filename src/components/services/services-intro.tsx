import { Compass, Layers } from "lucide-react";
import { Container } from "@/components/ui";
import { servicesPageContent } from "@/content/services";

const SERVICE_STAT_TILES = [
  {
    value: "05",
    caption:
      "Core engineering divisions operating under one accountable technical roof",
    tone: "about-stat-tile about-stat-tile-blue",
  },
  {
    value: "34",
    caption:
      "Specialized services across software, AI, infrastructure, security & IoT",
    tone: "about-stat-tile about-stat-tile-amber",
  },
  {
    value: "08",
    caption:
      "Target operational sectors supported across Bangladesh and global teams",
    tone: "about-stat-tile about-stat-tile-teal",
  },
  {
    value: "07",
    caption:
      "Disciplined delivery stages from technical discovery to clean handover",
    tone: "about-stat-tile about-stat-tile-coral",
  },
] as const;

export function ServicesIntro() {
  const { introduction } = servicesPageContent;
  const focusedModel = introduction.models[0];
  const integratedModel = introduction.models[1];

  return (
    <div className="about-editorial-canvas">
      {/* Band 2A: Exact About-Page Editorial Statement + 2x2 Vibrant Color-Blocked Tiles */}
      <section
        aria-labelledby="services-intro-heading"
        className="py-20 sm:py-24"
      >
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-brand-deep uppercase">
                {introduction.eyebrow}
              </p>

              <h2
                id="services-intro-heading"
                className="text-section-display text-balance text-foreground"
              >
                Single-division focus or unified full-stack delivery
              </h2>

              <p className="text-capability-desc text-muted-foreground">
                {introduction.paragraphs[0]}
              </p>

              {/* Editorial Architectural Systems Sketch (Exact About-Page Motif) */}
              <div className="pt-4" aria-hidden="true">
                <svg
                  viewBox="0 0 320 150"
                  fill="none"
                  className="w-full max-w-[290px]"
                >
                  <path
                    d="M36 92L112 44L194 74L276 34"
                    stroke="#0F2547"
                    strokeWidth="1.4"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M64 128L142 98L230 120L284 78"
                    stroke="#3B9AF2"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="36"
                    cy="92"
                    r="14"
                    fill="#E9EFFF"
                    stroke="#3B9AF2"
                    strokeWidth="1.8"
                  />
                  <circle
                    cx="112"
                    cy="44"
                    r="18"
                    fill="#FFB800"
                    fillOpacity="0.24"
                    stroke="#0F2547"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx="194"
                    cy="74"
                    r="20"
                    fill="#3B9AF2"
                    fillOpacity="0.18"
                    stroke="#3B9AF2"
                    strokeWidth="1.8"
                  />
                  <circle
                    cx="276"
                    cy="34"
                    r="13"
                    fill="#FF6B4A"
                    fillOpacity="0.25"
                    stroke="#0F2547"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="142"
                    cy="98"
                    r="12"
                    fill="#38A8B8"
                    fillOpacity="0.28"
                    stroke="#0F2547"
                    strokeWidth="1.5"
                  />
                  <circle cx="230" cy="120" r="10" fill="#3B9AF2" />
                  <circle cx="112" cy="44" r="4.5" fill="#0F2547" />
                  <circle cx="194" cy="74" r="5" fill="#3B9AF2" />
                </svg>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="about-stats-grid">
                {SERVICE_STAT_TILES.map((tile) => (
                  <div key={tile.value} className={tile.tone}>
                    <p className="about-stat-number">{tile.value}</p>
                    <p className="about-stat-caption">{tile.caption}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Band 2B: Exact About-Page Side-by-Side Contrasting Engagement Cards (.about-mv-grid) */}
      <section aria-labelledby="services-models-heading" className="pb-20 sm:pb-24">
        <Container>
          <h2 id="services-models-heading" className="sr-only">
            Service Engagement Models
          </h2>

          <div className="about-mv-grid">
            <article className="about-mv-mission">
              <span className="about-mv-badge" aria-hidden="true">
                <Layers className="size-5" strokeWidth={2} />
              </span>

              <h3 className="text-capability-title mt-6 text-white">
                {focusedModel?.title ?? "Focused Division Engagement"}
              </h3>

              <p className="mt-3 text-lg leading-relaxed font-medium text-white">
                Dedicated specialists for a single platform, facility upgrade,
                or security deployment.
              </p>

              <p className="mt-3 text-base leading-relaxed text-white/88">
                {focusedModel?.description} Every service can be scoped
                independently with transparent milestones and zero requirement to
                bundle unrelated divisions.
              </p>
            </article>

            <article className="about-mv-vision">
              <span className="about-mv-badge" aria-hidden="true">
                <Compass className="size-5" strokeWidth={2} />
              </span>

              <h3 className="text-capability-title mt-6 text-foreground">
                {integratedModel?.title ?? "Cross-Division Systems Integration"}
              </h3>

              <p className="mt-3 text-lg leading-relaxed font-medium text-foreground">
                Unified digital and physical engineering planned under one
                architecture.
              </p>

              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {integratedModel?.description} {introduction.paragraphs[1]}
              </p>
            </article>
          </div>
        </Container>
      </section>
    </div>
  );
}
