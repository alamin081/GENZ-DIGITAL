import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, RevealOnScroll } from "@/components/ui";
import { servicesConfig } from "@/config/services";
import { DivisionPremiumIcon } from "./division-premium-icon";

export function CompanyIntroSection() {
  return (
    <section
      aria-labelledby="company-intro-heading"
      className="bg-[#F8F8FC] pt-8 pb-14 sm:pt-10 sm:pb-16"
    >
      <Container size="wide" className="px-4 sm:px-6 lg:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="company-intro-heading"
            className="text-strip-heading text-balance text-foreground"
          >
            Engineered for fast-moving organizations —{" "}
            <span className="text-muted-foreground">
              from startups to enterprise infrastructure.
            </span>
          </h2>
        </div>

        {/* Wider Slim Executive Card Strip on #F8F8FC Canvas */}
        <ul
          aria-label="GENZ DIGITAL five core engineering practices"
          className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5"
        >
          {servicesConfig.map((service, index) => (
            <li key={service.slug} className="min-w-0">
              <RevealOnScroll delayMs={index * 50} className="h-full">
                <Link
                  href={`/services/${service.slug}`}
                  className="hover-tilt flex h-full flex-col justify-between rounded-xl border border-border/80 bg-white p-5 shadow-enterprise-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-6"
                >
                  {/* Top Row: Background-free Premium Icon + Minimal Arrow */}
                  <div className="flex items-center justify-between gap-2">
                    <DivisionPremiumIcon
                      slug={service.slug}
                      className="size-8 shrink-0"
                    />

                    <span
                      aria-hidden="true"
                      className="inline-flex size-6 items-center justify-center rounded-full bg-foreground/[0.06] text-foreground/75"
                    >
                      <ArrowRight className="size-3.5" />
                    </span>
                  </div>

                  {/* Middle: Larger Clean Division Title */}
                  <p className="mt-5 font-heading text-lg leading-snug font-normal tracking-[-0.015em] text-foreground">
                    {service.shortTitle}
                  </p>

                  {/* Bottom Row: Bigger, Sharper Category Badge + Service Count */}
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="truncate rounded-xs bg-[#F1F2F6] px-3 py-1.5 text-xs font-normal text-foreground/75">
                      {service.category}
                    </span>
                    <span className="shrink-0 text-xs font-normal text-muted-foreground">
                      {service.subServices.length} services
                    </span>
                  </div>
                </Link>
              </RevealOnScroll>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
