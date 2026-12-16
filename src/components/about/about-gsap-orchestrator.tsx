"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface AboutGsapOrchestratorProps {
  readonly children: ReactNode;
}

/**
 * Lightweight client GSAP ScrollTrigger orchestrator for the About page.
 *
 * Choreography:
 * 1. Who We Are      -> Left column glides from left, sketch fades up, 2x2 stat
 *                       tiles stagger up while numbers smoothly count up to match
 *                       the Homepage counter strip.
 * 2. Mission & Vision -> Opposing left/right editorial convergence with subtle lift.
 * 3. Our Story       -> Centered heading rises smoothly, floating white quote card
 *                       settles with gentle scale + lift, founders' attribution follows.
 * 4. Core Values     -> Left column glides in from left with rotating brand ring
 *                       (including subtle scroll-scrubbed rotation); 2x2 value tiles
 *                       stagger upward in a crisp wave.
 * 5. Leadership      -> Centered heading rises smoothly, then founder cards converge
 *                       from left/right while portrait frames settle subtly from 1.07x.
 *
 * All animations are GPU-composited (`transform` & `opacity`), render full SSR HTML
 * with real metric values, and disable cleanly under `prefers-reduced-motion: reduce`.
 */
export function AboutGsapOrchestrator({
  children,
}: AboutGsapOrchestratorProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = rootRef.current;
        if (!root) return;

        // 1. Who We Are — Left editorial text & architectural sketch
        const whoSection = root.querySelector<HTMLElement>(
          '[data-gsap="about-who-section"]',
        );
        const whoLeft = root.querySelector<HTMLElement>(
          '[data-gsap="about-who-left"]',
        );
        const whoSketch = root.querySelector<HTMLElement>(
          '[data-gsap="about-who-sketch"]',
        );

        if (whoSection && whoLeft) {
          gsap.set(whoLeft, { x: -36, opacity: 0, force3D: true });
          if (whoSketch) {
            gsap.set(whoSketch, {
              y: 22,
              scale: 0.96,
              opacity: 0,
              force3D: true,
            });
          }

          ScrollTrigger.create({
            trigger: whoSection,
            start: "top 90%",
            onEnter: () => {
              gsap.to(whoLeft, {
                x: 0,
                opacity: 1,
                duration: 0.78,
                ease: "power3.out",
                force3D: true,
                overwrite: true,
                clearProps: "transform",
              });
              if (whoSketch) {
                gsap.to(whoSketch, {
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  duration: 0.85,
                  delay: 0.12,
                  ease: "power3.out",
                  force3D: true,
                  overwrite: true,
                  clearProps: "transform",
                });
              }
            },
            onEnterBack: () => {
              gsap.to(whoLeft, {
                x: 0,
                opacity: 1,
                duration: 0.55,
                ease: "power3.out",
                force3D: true,
                overwrite: true,
                clearProps: "transform",
              });
              if (whoSketch) {
                gsap.to(whoSketch, {
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  duration: 0.6,
                  ease: "power3.out",
                  force3D: true,
                  overwrite: true,
                  clearProps: "transform",
                });
              }
            },
            onLeaveBack: () => {
              gsap.to(whoLeft, {
                x: -36,
                opacity: 0,
                duration: 0.35,
                ease: "power2.in",
                force3D: true,
                overwrite: true,
              });
              if (whoSketch) {
                gsap.to(whoSketch, {
                  y: 22,
                  scale: 0.96,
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

        // 2. Who We Are — Staggered 2x2 Stat Tiles + Count-Up Numbers
        const statsGrid = root.querySelector<HTMLElement>(
          '[data-gsap="about-stats-grid"]',
        );
        const statTiles = Array.from(
          root.querySelectorAll<HTMLElement>('[data-gsap="about-stat-tile"]'),
        );
        const statCounts = Array.from(
          root.querySelectorAll<HTMLElement>('[data-gsap="about-stat-count"]'),
        );

        const activeCountTweens: gsap.core.Tween[] = [];

        const runCountUp = () => {
          for (const tween of activeCountTweens) {
            tween.kill();
          }
          activeCountTweens.length = 0;

          statCounts.forEach((el, idx) => {
            const target = Number(el.dataset.target ?? "0");
            const suffix = el.dataset.suffix ?? "";
            const state = { val: 0 };

            el.textContent = `0${suffix}`;

            const tween = gsap.to(state, {
              val: target,
              duration: 1.2,
              delay: idx * 0.08,
              ease: "power3.out",
              onUpdate: () => {
                el.textContent = `${Math.round(state.val)}${suffix}`;
              },
            });

            activeCountTweens.push(tween);
          });
        };

        if (statsGrid && statTiles.length > 0) {
          gsap.set(statTiles, {
            y: 42,
            scale: 0.94,
            opacity: 0,
            force3D: true,
          });

          ScrollTrigger.create({
            trigger: statsGrid,
            start: "top 90%",
            onEnter: () => {
              gsap.to(statTiles, {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.74,
                stagger: 0.09,
                ease: "power3.out",
                force3D: true,
                overwrite: true,
                clearProps: "transform",
              });
              runCountUp();
            },
            onEnterBack: () => {
              gsap.to(statTiles, {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.55,
                stagger: 0.06,
                ease: "power3.out",
                force3D: true,
                overwrite: true,
                clearProps: "transform",
              });
              runCountUp();
            },
            onLeaveBack: () => {
              gsap.to(statTiles, {
                y: 42,
                scale: 0.94,
                opacity: 0,
                duration: 0.35,
                ease: "power2.in",
                force3D: true,
                overwrite: true,
              });
            },
          });
        }

        // 3. Mission & Vision — Opposing Left/Right Editorial Convergence
        const mvGrid = root.querySelector<HTMLElement>(
          '[data-gsap="about-mv-grid"]',
        );
        const mvMission = root.querySelector<HTMLElement>(
          '[data-gsap="about-mv-mission"]',
        );
        const mvVision = root.querySelector<HTMLElement>(
          '[data-gsap="about-mv-vision"]',
        );

        if (mvGrid && (mvMission || mvVision)) {
          if (mvMission) {
            gsap.set(mvMission, {
              x: -44,
              y: 20,
              scale: 0.97,
              opacity: 0,
              force3D: true,
            });
          }
          if (mvVision) {
            gsap.set(mvVision, {
              x: 44,
              y: 20,
              scale: 0.97,
              opacity: 0,
              force3D: true,
            });
          }

          ScrollTrigger.create({
            trigger: mvGrid,
            start: "top 88%",
            onEnter: () => {
              if (mvMission) {
                gsap.to(mvMission, {
                  x: 0,
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  duration: 0.84,
                  ease: "power3.out",
                  force3D: true,
                  overwrite: true,
                  clearProps: "transform",
                });
              }
              if (mvVision) {
                gsap.to(mvVision, {
                  x: 0,
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  duration: 0.84,
                  delay: 0.08,
                  ease: "power3.out",
                  force3D: true,
                  overwrite: true,
                  clearProps: "transform",
                });
              }
            },
            onEnterBack: () => {
              if (mvMission) {
                gsap.to(mvMission, {
                  x: 0,
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  duration: 0.6,
                  ease: "power3.out",
                  force3D: true,
                  overwrite: true,
                  clearProps: "transform",
                });
              }
              if (mvVision) {
                gsap.to(mvVision, {
                  x: 0,
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  duration: 0.6,
                  delay: 0.05,
                  ease: "power3.out",
                  force3D: true,
                  overwrite: true,
                  clearProps: "transform",
                });
              }
            },
            onLeaveBack: () => {
              if (mvMission) {
                gsap.to(mvMission, {
                  x: -44,
                  y: 20,
                  scale: 0.97,
                  opacity: 0,
                  duration: 0.35,
                  ease: "power2.in",
                  force3D: true,
                  overwrite: true,
                });
              }
              if (mvVision) {
                gsap.to(mvVision, {
                  x: 44,
                  y: 20,
                  scale: 0.97,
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

        // 4. Our Story — Centered Editorial Heading & Floating White Quote Card
        const storySection = root.querySelector<HTMLElement>(
          '[data-gsap="about-story-section"]',
        );
        const storyHeading = root.querySelector<HTMLElement>(
          '[data-gsap="about-story-heading"]',
        );
        const quoteCard = root.querySelector<HTMLElement>(
          '[data-gsap="about-quote-card"]',
        );
        const quoteAuthor = root.querySelector<HTMLElement>(
          '[data-gsap="about-quote-author"]',
        );

        if (storySection && storyHeading) {
          gsap.set(storyHeading, { y: 36, opacity: 0, force3D: true });

          ScrollTrigger.create({
            trigger: storyHeading,
            start: "top 90%",
            onEnter: () => {
              gsap.to(storyHeading, {
                y: 0,
                opacity: 1,
                duration: 0.72,
                ease: "power3.out",
                force3D: true,
                overwrite: true,
                clearProps: "transform",
              });
            },
            onEnterBack: () => {
              gsap.to(storyHeading, {
                y: 0,
                opacity: 1,
                duration: 0.55,
                ease: "power3.out",
                force3D: true,
                overwrite: true,
                clearProps: "transform",
              });
            },
            onLeaveBack: () => {
              gsap.to(storyHeading, {
                y: 36,
                opacity: 0,
                duration: 0.35,
                ease: "power2.in",
                force3D: true,
                overwrite: true,
              });
            },
          });
        }

        if (quoteCard) {
          gsap.set(quoteCard, {
            y: 44,
            scale: 0.96,
            opacity: 0,
            force3D: true,
          });
          if (quoteAuthor) {
            gsap.set(quoteAuthor, { y: 14, opacity: 0, force3D: true });
          }

          ScrollTrigger.create({
            trigger: quoteCard,
            start: "top 89%",
            onEnter: () => {
              gsap.to(quoteCard, {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.86,
                delay: 0.08,
                ease: "expo.out",
                force3D: true,
                overwrite: true,
                clearProps: "transform",
              });
              if (quoteAuthor) {
                gsap.to(quoteAuthor, {
                  y: 0,
                  opacity: 1,
                  duration: 0.62,
                  delay: 0.24,
                  ease: "power3.out",
                  force3D: true,
                  overwrite: true,
                  clearProps: "transform",
                });
              }
            },
            onEnterBack: () => {
              gsap.to(quoteCard, {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.6,
                ease: "power3.out",
                force3D: true,
                overwrite: true,
                clearProps: "transform",
              });
              if (quoteAuthor) {
                gsap.to(quoteAuthor, {
                  y: 0,
                  opacity: 1,
                  duration: 0.5,
                  delay: 0.08,
                  ease: "power3.out",
                  force3D: true,
                  overwrite: true,
                  clearProps: "transform",
                });
              }
            },
            onLeaveBack: () => {
              gsap.to(quoteCard, {
                y: 44,
                scale: 0.96,
                opacity: 0,
                duration: 0.35,
                ease: "power2.in",
                force3D: true,
                overwrite: true,
              });
              if (quoteAuthor) {
                gsap.to(quoteAuthor, {
                  y: 14,
                  opacity: 0,
                  duration: 0.3,
                  ease: "power2.in",
                  force3D: true,
                  overwrite: true,
                });
              }
            },
          });
        }

        // 5. Core Values ("4 Things We Won't Compromise On") — Left Glide + Scrubbed Ring + 2x2 Tile Wave
        const valuesSection = root.querySelector<HTMLElement>(
          '[data-gsap="about-values-section"]',
        );
        const valuesLeft = root.querySelector<HTMLElement>(
          '[data-gsap="about-values-left"]',
        );
        const valuesRing = root.querySelector<HTMLElement>(
          '[data-gsap="about-values-ring"]',
        );
        const valuesRingSvg = root.querySelector<SVGSVGElement>(
          '[data-gsap="about-values-ring-svg"]',
        );
        const valuesGrid = root.querySelector<HTMLElement>(
          '[data-gsap="about-values-grid"]',
        );
        const valueTiles = Array.from(
          root.querySelectorAll<HTMLElement>('[data-gsap="about-value-tile"]'),
        );

        if (valuesSection && valuesLeft) {
          gsap.set(valuesLeft, { x: -36, opacity: 0, force3D: true });
          if (valuesRing) {
            gsap.set(valuesRing, {
              scale: 0.86,
              rotation: -18,
              opacity: 0,
              force3D: true,
            });
          }

          ScrollTrigger.create({
            trigger: valuesSection,
            start: "top 88%",
            onEnter: () => {
              gsap.to(valuesLeft, {
                x: 0,
                opacity: 1,
                duration: 0.78,
                ease: "power3.out",
                force3D: true,
                overwrite: true,
                clearProps: "transform",
              });
              if (valuesRing) {
                gsap.to(valuesRing, {
                  scale: 1,
                  rotation: 0,
                  opacity: 1,
                  duration: 0.88,
                  delay: 0.14,
                  ease: "power3.out",
                  force3D: true,
                  overwrite: true,
                  clearProps: "transform",
                });
              }
            },
            onEnterBack: () => {
              gsap.to(valuesLeft, {
                x: 0,
                opacity: 1,
                duration: 0.55,
                ease: "power3.out",
                force3D: true,
                overwrite: true,
                clearProps: "transform",
              });
              if (valuesRing) {
                gsap.to(valuesRing, {
                  scale: 1,
                  rotation: 0,
                  opacity: 1,
                  duration: 0.6,
                  ease: "power3.out",
                  force3D: true,
                  overwrite: true,
                  clearProps: "transform",
                });
              }
            },
            onLeaveBack: () => {
              gsap.to(valuesLeft, {
                x: -36,
                opacity: 0,
                duration: 0.35,
                ease: "power2.in",
                force3D: true,
                overwrite: true,
              });
              if (valuesRing) {
                gsap.to(valuesRing, {
                  scale: 0.86,
                  rotation: -18,
                  opacity: 0,
                  duration: 0.35,
                  ease: "power2.in",
                  force3D: true,
                  overwrite: true,
                });
              }
            },
          });

          if (valuesRingSvg) {
            gsap.to(valuesRingSvg, {
              rotation: 32,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: valuesSection,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.1,
              },
            });
          }
        }

        if (valuesGrid && valueTiles.length > 0) {
          gsap.set(valueTiles, {
            y: 38,
            scale: 0.95,
            opacity: 0,
            force3D: true,
          });

          ScrollTrigger.create({
            trigger: valuesGrid,
            start: "top 89%",
            onEnter: () => {
              gsap.to(valueTiles, {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.72,
                stagger: 0.09,
                ease: "power3.out",
                force3D: true,
                overwrite: true,
                clearProps: "transform",
              });
            },
            onEnterBack: () => {
              gsap.to(valueTiles, {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.55,
                stagger: 0.06,
                ease: "power3.out",
                force3D: true,
                overwrite: true,
                clearProps: "transform",
              });
            },
            onLeaveBack: () => {
              gsap.to(valueTiles, {
                y: 38,
                scale: 0.95,
                opacity: 0,
                duration: 0.35,
                ease: "power2.in",
                force3D: true,
                overwrite: true,
              });
            },
          });
        }

        // 6. Leadership — Centered Heading + Convergent Founder Cards + Subtle Portrait Settle
        const leadershipHeading = root.querySelector<HTMLElement>(
          '[data-gsap="about-leadership-heading"]',
        );
        const foundersGrid = root.querySelector<HTMLElement>(
          '[data-gsap="about-founders-grid"]',
        );
        const founderCards = Array.from(
          root.querySelectorAll<HTMLElement>('[data-gsap="about-founder-card"]'),
        );
        const founderPhotos = Array.from(
          root.querySelectorAll<HTMLElement>('[data-gsap="about-founder-photo"]'),
        );

        if (leadershipHeading) {
          gsap.set(leadershipHeading, { y: 36, opacity: 0, force3D: true });

          ScrollTrigger.create({
            trigger: leadershipHeading,
            start: "top 90%",
            onEnter: () => {
              gsap.to(leadershipHeading, {
                y: 0,
                opacity: 1,
                duration: 0.74,
                ease: "power3.out",
                force3D: true,
                overwrite: true,
                clearProps: "transform",
              });
            },
            onEnterBack: () => {
              gsap.to(leadershipHeading, {
                y: 0,
                opacity: 1,
                duration: 0.55,
                ease: "power3.out",
                force3D: true,
                overwrite: true,
                clearProps: "transform",
              });
            },
            onLeaveBack: () => {
              gsap.to(leadershipHeading, {
                y: 36,
                opacity: 0,
                duration: 0.35,
                ease: "power2.in",
                force3D: true,
                overwrite: true,
              });
            },
          });
        }

        if (foundersGrid && founderCards.length > 0) {
          founderCards.forEach((card, index) => {
            gsap.set(card, {
              x: index % 2 === 0 ? -38 : 38,
              y: 24,
              scale: 0.97,
              opacity: 0,
              force3D: true,
            });
          });
          if (founderPhotos.length > 0) {
            gsap.set(founderPhotos, { scale: 1.07, force3D: true });
          }

          ScrollTrigger.create({
            trigger: foundersGrid,
            start: "top 89%",
            onEnter: () => {
              founderCards.forEach((card, index) => {
                gsap.to(card, {
                  x: 0,
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  duration: 0.84,
                  delay: index * 0.1,
                  ease: "power3.out",
                  force3D: true,
                  overwrite: true,
                  clearProps: "transform",
                });
              });
              if (founderPhotos.length > 0) {
                gsap.to(founderPhotos, {
                  scale: 1,
                  duration: 0.95,
                  stagger: 0.1,
                  ease: "power3.out",
                  force3D: true,
                  overwrite: true,
                  clearProps: "transform",
                });
              }
            },
            onEnterBack: () => {
              founderCards.forEach((card, index) => {
                gsap.to(card, {
                  x: 0,
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  duration: 0.6,
                  delay: index * 0.06,
                  ease: "power3.out",
                  force3D: true,
                  overwrite: true,
                  clearProps: "transform",
                });
              });
              if (founderPhotos.length > 0) {
                gsap.to(founderPhotos, {
                  scale: 1,
                  duration: 0.65,
                  ease: "power3.out",
                  force3D: true,
                  overwrite: true,
                  clearProps: "transform",
                });
              }
            },
            onLeaveBack: () => {
              founderCards.forEach((card, index) => {
                gsap.to(card, {
                  x: index % 2 === 0 ? -38 : 38,
                  y: 24,
                  scale: 0.97,
                  opacity: 0,
                  duration: 0.35,
                  ease: "power2.in",
                  force3D: true,
                  overwrite: true,
                });
              });
              if (founderPhotos.length > 0) {
                gsap.to(founderPhotos, {
                  scale: 1.07,
                  duration: 0.35,
                  ease: "power2.in",
                  force3D: true,
                  overwrite: true,
                });
              }
            },
          });
        }

        return () => {
          for (const tween of activeCountTweens) {
            tween.kill();
          }
          activeCountTweens.length = 0;
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return <div ref={rootRef}>{children}</div>;
}
