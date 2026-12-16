import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui";
import { getAllIndividualServices, servicesPageContent } from "@/content/services";

export function ServicesHero() {
  const { hero } = servicesPageContent;
  const totalServices = getAllIndividualServices().length;

  return (
    <section
      aria-labelledby="services-hero-heading"
      className="services-hero-compact"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.16em] text-white/80 uppercase">
            Our Services
          </p>

          <h1
            id="services-hero-heading"
            className="services-hero-title mt-3 text-balance"
          >
            Six engineering divisions built for systems your business depends on
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/88 sm:text-lg">
            {hero.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href={hero.primaryCta.href}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-[#0F2547] shadow-enterprise-md transition-enterprise hover:bg-brand-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>

            <a
              href="#service-catalog"
              className="inline-flex h-11 items-center justify-center rounded-full border border-white/65 px-7 text-sm font-medium text-white transition-enterprise hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand"
            >
              Explore All {totalServices} Services
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
