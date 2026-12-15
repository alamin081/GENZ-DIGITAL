import Image from "next/image";
import { Container } from "@/components/ui";

const COLLAGE_PHOTOS = [
  {
    src: "/images/homepage/division-software.webp",
    alt: "GENZ DIGITAL software engineers collaborating on enterprise code",
    className: "about-collage-card about-collage-left",
  },
  {
    src: "/images/homepage/division-datacenter.webp",
    alt: "High-availability enterprise data center server racks",
    className: "about-collage-card about-collage-center",
  },
  {
    src: "/images/homepage/division-security.webp",
    alt: "Enterprise IP surveillance and physical security systems",
    className: "about-collage-card about-collage-right",
  },
] as const;

export function AboutHero() {
  return (
    <section aria-labelledby="about-hero-heading" className="about-blue-hero">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.16em] text-white/80 uppercase">
            About Us
          </p>

          <h1
            id="about-hero-heading"
            className="about-hero-display mt-4 text-balance"
          >
            We&apos;re building the technology businesses actually depend on
          </h1>
        </div>

        {/* Reference-Matched 3-Photo Overlapping Collage */}
        <div className="about-collage">
          {COLLAGE_PHOTOS.map((photo, index) => (
            <div key={photo.src} className={photo.className}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority={index === 1}
                sizes="(max-width: 768px) 92vw, 34vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
