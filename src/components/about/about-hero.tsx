import { Container } from "@/components/ui";

export function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="services-hero-compact"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.16em] text-white/80 uppercase">
            About Us
          </p>

          <h1
            id="about-hero-heading"
            className="services-hero-title mt-3 text-balance"
          >
            We&apos;re building the technology businesses actually depend on
          </h1>
        </div>
      </Container>
    </section>
  );
}
