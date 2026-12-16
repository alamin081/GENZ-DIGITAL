"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HomeGsapOrchestratorProps {
  readonly children: ReactNode;
}

interface BatchRevealConfig {
  readonly from: gsap.TweenVars;
  readonly to: gsap.TweenVars;
  readonly start?: string;
  readonly leaveDuration?: number;
}

/**
 * Single lightweight client motion orchestrator for the Homepage.
 *
 * Distinct Section Choreography:
 * 1. Hero              -> Subtle clipped scroll-scrubbed background parallax (LCP safe)
 * 2. Core Solutions    -> Synchronous bottom-up row reveal (all cards in a row rise together)
 * 3. Core Capabilities -> Curtain clip-path + photo un-zoom on media, crisp slide on text
 * 4. Industries        -> 3D perspective tilt-bloom (`rotateX`) per row + expanding metrics bar
 * 5. Delivery Excellence -> Opposing split: left sticky glides from left, milestones slide from right
 * 6. Tech Stack        -> Executive `expo.out` scale-settle showcase card
 * 7. FAQ               -> Crisp top-origin accordion card unfold
 * 8. Final CTA         -> Symmetrical left/right convergence + springy 3D bubble pop & levitation
 *
 * All motion uses GPU-composited properties, clears inline transforms after entrance,
 * and disables cleanly under `prefers-reduced-motion: reduce`.
 */
export function HomeGsapOrchestrator({ children }: HomeGsapOrchestratorProps) {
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

        // 1. Hero — subtle clipped background parallax (LCP untouched)
        const heroSection = rootRef.current?.querySelector(
          '[data-gsap="hero-section"]',
        );
        const heroLayer = rootRef.current?.querySelector(".hero-video-layer");

        if (heroSection && heroLayer) {
          gsap.to(heroLayer, {
            yPercent: 7,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: heroSection,
              start: "top top",
              end: "bottom top",
              scrub: 0.5,
            },
          });
        }

        // Section headings — crisp bottom-up glide
        bindBatchReveal(
          gsap.utils.toArray<HTMLElement>('[data-gsap="section-heading"]'),
          {
            from: { y: 40, opacity: 0 },
            to: { y: 0, opacity: 1, duration: 0.68, ease: "power3.out" },
          },
        );

        // 2. Our Core Solutions — synchronous bottom-up row reveal
        bindBatchReveal(
          gsap.utils.toArray<HTMLElement>('[data-gsap="solution-card"]'),
          {
            from: { y: 64, scale: 0.97, opacity: 0 },
            to: {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.72,
              ease: "power3.out",
            },
            start: "top 92%",
          },
        );

        // 3. Core Capabilities (3x3 Checkerboard) — Curtain clip-path + photo un-zoom & side-gliding text
        const divisionPhotoCards = gsap.utils.toArray<HTMLElement>(
          '[data-gsap="division-photo-card"]',
        );
        bindBatchReveal(divisionPhotoCards, {
          from: {
            clipPath: "inset(14% 0% 14% 0% round 12px)",
            scale: 0.96,
            opacity: 0,
          },
          to: {
            clipPath: "inset(0% 0% 0% 0% round 8px)",
            scale: 1,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
          },
          start: "top 90%",
        });

        const divisionPhotos = gsap.utils.toArray<HTMLElement>(
          '[data-gsap="division-photo"]',
        );
        bindBatchReveal(divisionPhotos, {
          from: { scale: 1.15 },
          to: { scale: 1, duration: 1.05, ease: "power2.out" },
          start: "top 90%",
        });

        const divisionTextCards = gsap.utils.toArray<HTMLElement>(
          '[data-gsap="division-text-card"]',
        );
        bindBatchReveal(divisionTextCards, {
          from: { x: -30, opacity: 0 },
          to: { x: 0, opacity: 1, duration: 0.74, ease: "power3.out" },
          start: "top 90%",
        });

        // 4. Industries We Power — 3D perspective tilt-bloom per row + expanding metrics strip
        const industryCards = gsap.utils.toArray<HTMLElement>(
          '[data-gsap="industry-card"]',
        );
        bindBatchReveal(industryCards, {
          from: {
            y: 44,
            scale: 0.9,
            rotationX: 14,
            transformPerspective: 900,
            transformOrigin: "center bottom",
            opacity: 0,
          },
          to: {
            y: 0,
            scale: 1,
            rotationX: 0,
            opacity: 1,
            duration: 0.78,
            ease: "back.out(1.2)",
          },
          start: "top 91%",
        });

        bindBatchReveal(
          gsap.utils.toArray<HTMLElement>('[data-gsap="metrics-wrap"]'),
          {
            from: { scaleX: 0.93, y: 36, opacity: 0 },
            to: {
              scaleX: 1,
              y: 0,
              opacity: 1,
              duration: 0.82,
              ease: "power3.out",
            },
            start: "top 92%",
          },
        );

        const parallaxOrb = rootRef.current?.querySelector(
          '[data-gsap="parallax-orb"]',
        );
        const industriesSection = rootRef.current?.querySelector(
          '[data-gsap="industries-section"]',
        );
        if (parallaxOrb && industriesSection) {
          gsap.to(parallaxOrb, {
            y: 52,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: industriesSection,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          });
        }

        // 5. Delivery Excellence — Opposing horizontal editorial glide (left sticky from left, 01-06 from right)
        bindBatchReveal(
          gsap.utils.toArray<HTMLElement>('[data-gsap="excellence-left"]'),
          {
            from: { x: -38, opacity: 0 },
            to: { x: 0, opacity: 1, duration: 0.78, ease: "power3.out" },
            start: "top 88%",
          },
        );

        bindBatchReveal(
          gsap.utils.toArray<HTMLElement>('[data-gsap="excellence-item"]'),
          {
            from: { x: 44, opacity: 0 },
            to: { x: 0, opacity: 1, duration: 0.68, ease: "power3.out" },
            start: "top 90%",
          },
        );

        // 6. Technology Stack — Crisp `expo.out` scale-settle showcase
        bindBatchReveal(
          gsap.utils.toArray<HTMLElement>('[data-gsap="tech-card"]'),
          {
            from: { scale: 0.92, y: 28, opacity: 0 },
            to: {
              scale: 1,
              y: 0,
              opacity: 1,
              duration: 0.84,
              ease: "expo.out",
            },
            start: "top 88%",
          },
        );

        // 7. FAQ Accordion — Smooth top-origin drawer unfold
        const faqWrap = rootRef.current?.querySelector('[data-gsap="faq-wrap"]');
        const faqCards = faqWrap
          ? Array.from(faqWrap.querySelectorAll<HTMLElement>(".faq-card"))
          : [];
        bindBatchReveal(faqCards, {
          from: {
            scaleY: 0.92,
            y: 22,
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

        // 8. Final CTA — Opposing left/right convergence + springy 3D Messenger bubble pop & levitation
        const ctaSection = rootRef.current?.querySelector(
          '[data-gsap="cta-section"]',
        );
        const ctaLeft = rootRef.current?.querySelector('[data-gsap="cta-left"]');
        const ctaBubble = rootRef.current?.querySelector(
          '[data-gsap="cta-bubble"]',
        );

        if (ctaSection && (ctaLeft || ctaBubble)) {
          if (ctaLeft) {
            gsap.set(ctaLeft, { x: -46, opacity: 0, force3D: true });
          }
          if (ctaBubble) {
            gsap.set(ctaBubble, {
              x: 46,
              scale: 0.84,
              rotation: -8,
              opacity: 0,
              force3D: true,
            });
          }

          ScrollTrigger.create({
            trigger: ctaSection,
            start: "top 88%",
            onEnter: () => {
              if (ctaLeft) {
                gsap.to(ctaLeft, {
                  x: 0,
                  opacity: 1,
                  duration: 0.78,
                  ease: "power3.out",
                  force3D: true,
                  overwrite: true,
                  clearProps: "transform",
                });
              }
              if (ctaBubble) {
                gsap.to(ctaBubble, {
                  x: 0,
                  scale: 1,
                  rotation: 0,
                  opacity: 1,
                  duration: 0.92,
                  ease: "back.out(1.45)",
                  force3D: true,
                  overwrite: true,
                  clearProps: "transform",
                });
              }
            },
            onEnterBack: () => {
              if (ctaLeft) {
                gsap.to(ctaLeft, {
                  x: 0,
                  opacity: 1,
                  duration: 0.55,
                  ease: "power3.out",
                  force3D: true,
                  overwrite: true,
                  clearProps: "transform",
                });
              }
              if (ctaBubble) {
                gsap.to(ctaBubble, {
                  x: 0,
                  scale: 1,
                  rotation: 0,
                  opacity: 1,
                  duration: 0.65,
                  ease: "power3.out",
                  force3D: true,
                  overwrite: true,
                  clearProps: "transform",
                });
              }
            },
            onLeaveBack: () => {
              if (ctaLeft) {
                gsap.to(ctaLeft, {
                  x: -46,
                  opacity: 0,
                  duration: 0.35,
                  ease: "power2.in",
                  force3D: true,
                  overwrite: true,
                });
              }
              if (ctaBubble) {
                gsap.to(ctaBubble, {
                  x: 46,
                  scale: 0.84,
                  rotation: -8,
                  opacity: 0,
                  duration: 0.35,
                  ease: "power2.in",
                  force3D: true,
                  overwrite: true,
                });
              }
            },
          });
        }

        const ctaBubbleFloat = rootRef.current?.querySelector(
          '[data-gsap="cta-bubble-float"]',
        );
        if (ctaBubbleFloat) {
          gsap.to(ctaBubbleFloat, {
            y: -9,
            rotation: 1.2,
            duration: 2.8,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            force3D: true,
          });
        }
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return <div ref={rootRef}>{children}</div>;
}
