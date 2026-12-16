"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ServicesGsapOrchestratorProps {
  readonly children: ReactNode;
}

interface BatchRevealConfig {
  readonly from: gsap.TweenVars;
  readonly to: gsap.TweenVars;
  readonly start?: string;
  readonly leaveDuration?: number;
}

/**
 * Lightweight client GSAP ScrollTrigger orchestrator for `/services`.
 *
 * - Keeps `ServicesHero` `<h1>` immediately visible in SSR HTML (LCP safe).
 * - Animates static sections (catalog header, FAQ, dark showcase CTA) with
 *   varied, executive-grade GPU-composited motion.
 * - Disables all motion cleanly under `prefers-reduced-motion: reduce`.
 */
export function ServicesGsapOrchestrator({
  children,
}: ServicesGsapOrchestratorProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const bindBatchReveal = (
          elements: HTMLElement[],
          {
            from,
            to,
            start = "top 91%",
            leaveDuration = 0.35,
          }: BatchRevealConfig,
        ) => {
          if (elements.length === 0) return;

          gsap.set(elements, { ...from, force3D: true });

          ScrollTrigger.batch(elements, {
            start,
            onEnter: (batch) => {
              gsap.to(batch, {
                ...to,
                stagger: 0,
                force3D: true,
                overwrite: true,
                clearProps: "transform,clipPath",
              });
            },
            onEnterBack: (batch) => {
              gsap.to(batch, {
                ...to,
                duration: 0.55,
                stagger: 0,
                force3D: true,
                overwrite: true,
                clearProps: "transform,clipPath",
              });
            },
            onLeaveBack: (batch) => {
              gsap.to(batch, {
                ...from,
                duration: leaveDuration,
                stagger: 0,
                ease: "power2.in",
                force3D: true,
                overwrite: true,
              });
            },
          });
        };

        // 1. Catalog & FAQ Section Headings — smooth bottom-up rise
        bindBatchReveal(
          gsap.utils.toArray<HTMLElement>('[data-gsap="svc-heading"]'),
          {
            from: { y: 42, opacity: 0 },
            to: { y: 0, opacity: 1, duration: 0.68, ease: "power3.out" },
          },
        );

        // 2. Services FAQ Accordion Cards — crisp top-origin unfold
        const faqWrap = rootRef.current?.querySelector(
          '[data-gsap="svc-faq-wrap"]',
        );
        const faqCards = faqWrap
          ? Array.from(faqWrap.querySelectorAll<HTMLElement>(".faq-card"))
          : [];
        bindBatchReveal(faqCards, {
          from: {
            scaleY: 0.92,
            y: 24,
            transformOrigin: "top center",
            opacity: 0,
          },
          to: {
            scaleY: 1,
            y: 0,
            opacity: 1,
            duration: 0.58,
            ease: "power2.out",
          },
          start: "top 92%",
        });

        // 3. Services Final Dark Showcase CTA Card — executive scale + lift + subtle arc drift
        bindBatchReveal(
          gsap.utils.toArray<HTMLElement>('[data-gsap="svc-cta-card"]'),
          {
            from: { scale: 0.93, y: 44, opacity: 0 },
            to: {
              scale: 1,
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "expo.out",
            },
            start: "top 89%",
          },
        );

        const ctaArcs = rootRef.current?.querySelector(
          '[data-gsap="svc-cta-arcs"]',
        );
        const ctaCard = rootRef.current?.querySelector(
          '[data-gsap="svc-cta-card"]',
        );
        if (ctaArcs && ctaCard) {
          gsap.to(ctaArcs, {
            y: 26,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: ctaCard,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return <div ref={rootRef}>{children}</div>;
}
