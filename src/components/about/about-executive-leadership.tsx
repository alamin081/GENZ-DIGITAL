import Image from "next/image";
import { Container } from "@/components/ui";
import {
  companyPhotographyContent,
  type ExecutiveProfile,
} from "@/content/company-photography";

function FounderHorizontalCard({
  leader,
  dotColor,
}: {
  readonly leader: ExecutiveProfile;
  readonly dotColor: string;
}) {
  return (
    <article data-gsap="about-founder-card" className="about-founder-card">
      <div className="about-founder-photo">
        {leader.photo ? (
          <Image
            src={leader.photo.src}
            alt={leader.photo.alt}
            fill
            quality={85}
            sizes="(max-width: 640px) 180px, 190px"
            data-gsap="about-founder-photo"
            className={`object-cover ${leader.photo.objectPosition ?? "object-top"}`}
          />
        ) : null}
      </div>

      <div className="min-w-0 flex-1 space-y-2.5 text-center sm:text-left">
        <div className="flex items-center justify-center gap-2.5 sm:justify-between">
          <div>
            <h3 className="font-heading text-2xl font-medium text-foreground">
              {leader.name}
            </h3>
            <p className="mt-0.5 text-sm font-medium text-brand-deep">
              {leader.designation}, {leader.company}
            </p>
          </div>
          <span
            aria-hidden="true"
            className={`hidden size-3 shrink-0 rounded-full sm:inline-block ${dotColor}`}
          />
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          &ldquo;{leader.missionStatement}&rdquo;
        </p>
      </div>
    </article>
  );
}

export function AboutExecutiveLeadership() {
  const { executive, coFounder } = companyPhotographyContent;

  return (
    <div className="about-editorial-canvas overflow-x-clip">
      {/* Wide, Compact 2-Column Side-by-Side Leadership Row */}
      <section
        aria-labelledby="about-executive-heading"
        data-gsap="about-leadership-section"
        className="pt-14 pb-24 sm:pt-18 sm:pb-28"
      >
        <Container>
          <div
            data-gsap="about-leadership-heading"
            className="mx-auto mb-12 max-w-2xl text-center"
          >
            <p className="text-xs font-semibold tracking-[0.14em] text-brand-deep uppercase">
              Leadership
            </p>
            <h2
              id="about-executive-heading"
              className="text-section-display mt-3 text-balance text-foreground"
            >
              Leadership you can count on
            </h2>
            <p className="text-capability-desc mt-3 text-muted-foreground">
              Hands-on founders guiding architecture, product quality, and
              long-term delivery across every engagement.
            </p>
          </div>

          <div
            data-gsap="about-founders-grid"
            className="about-founders-grid"
          >
            <FounderHorizontalCard
              leader={executive}
              dotColor="bg-[#3B9AF2]"
            />
            <FounderHorizontalCard
              leader={coFounder}
              dotColor="bg-[#FF6B4A]"
            />
          </div>
        </Container>
      </section>
    </div>
  );
}
