"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { Button, Container } from "@/components/ui";
import type { HeroSlideItem } from "@/content/homepage";

interface HeroCarouselProps {
  readonly slides: readonly HeroSlideItem[];
}

const SWIPE_THRESHOLD_PX = 50;
const AUTO_ADVANCE_MS = 5500;

function renderHighlightedHeadline(headline: string, highlightWord?: string) {
  if (!highlightWord) return headline;
  const idx = headline.indexOf(highlightWord);
  if (idx === -1) return headline;
  return (
    <>
      {headline.slice(0, idx)}
      <span className="text-brand">{highlightWord}</span>
      {headline.slice(idx + highlightWord.length)}
    </>
  );
}

/**
 * Full-bleed high-definition image-background hero carousel covering all five
 * GENZ DIGITAL engineering divisions.
 *
 * - Crossfading 16:9 WebP editorial visuals with subtle GPU-composited motion.
 * - Slide copy glides in Right -> Left over a directional dark scrim so white
 *   typography remains crisp while right-side visuals stay bright and sharp.
 * - Slide 0 is rendered with `priority` for instant LCP and single <h1>.
 * - Supports pointer drag swipe, circular dot controls, and respects
 *   prefers-reduced-motion.
 */
export function HeroCarousel({ slides }: HeroCarouselProps) {
  const total = slides.length;
  const [active, setActive] = useState(0);
  const [seed, setSeed] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const swipeStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      setActive(((index % total) + total) % total);
      setSeed((prev) => prev + 1);
    },
    [total],
  );

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (total <= 1 || reducedMotion) return;
    const timer = window.setTimeout(next, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [active, seed, total, reducedMotion, next]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest("a, button")) return;
    swipeStartXRef.current = event.clientX;
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const startX = swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (startX === null) return;

    const deltaX = event.clientX - startX;
    if (deltaX <= -SWIPE_THRESHOLD_PX) {
      goTo(active + 1);
    } else if (deltaX >= SWIPE_THRESHOLD_PX) {
      goTo(active - 1);
    }
  };

  if (total === 0) return null;

  return (
    <div
      className="hero-video-root select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="GENZ DIGITAL core engineering highlights"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        swipeStartXRef.current = null;
      }}
    >
      {/* Full-bleed crossfading WebP hero banners under a directional scrim */}
      <div className="hero-video-layer" aria-hidden="true">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className="hero-bg-slide"
            data-active={index === active}
          >
            <Image
              src={slide.image.src}
              alt={slide.image.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              quality={85}
              className="object-cover object-center"
              draggable={false}
            />
          </div>
        ))}
        <div className="hero-video-scrim" />
      </div>

      {/* Slide copy */}
      <div className="hero-video-content">
        {slides.map((slide, index) => {
          const offset = (index - active + total) % total;
          const state =
            offset === 0 ? "active" : offset === total - 1 ? "prev" : "next";
          const isActive = state === "active";

          return (
            <div
              key={slide.id}
              className="hero-slide"
              data-state={state}
              aria-hidden={!isActive}
            >
              <Container>
                <div className="hero-slide-copy">
                  {index === 0 ? (
                    <h1
                      id="hero-heading"
                      className="hero-video-title text-hero-title text-balance text-[#0B1220]"
                    >
                      {renderHighlightedHeadline(
                        slide.headline,
                        slide.highlightWord,
                      )}
                    </h1>
                  ) : (
                    <h2 className="hero-video-title text-hero-title text-balance text-[#0B1220]">
                      {renderHighlightedHeadline(
                        slide.headline,
                        slide.highlightWord,
                      )}
                    </h2>
                  )}

                  <p className="hero-video-sub text-hero-subtitle text-pretty text-slate-800">
                    {slide.description}
                  </p>

                  <div className="mt-9 sm:mt-10">
                    <Button
                      asChild
                      variant="brand"
                      size="xl"
                      className="nav-type h-12 rounded-full px-8 text-white"
                    >
                      <Link
                        href={slide.ctaHref}
                        draggable={false}
                        tabIndex={isActive ? 0 : -1}
                      >
                        {slide.ctaLabel}
                      </Link>
                    </Button>
                  </div>
                </div>
              </Container>
            </div>
          );
        })}
      </div>

      {/* Circular slide indicators */}
      <div
        className="hero-video-dots"
        role="tablist"
        aria-label="Choose hero slide"
      >
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            className="hero-video-dot"
            aria-selected={index === active}
            aria-label={`Show slide ${index + 1}: ${slide.eyebrow}`}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </div>
  );
}
