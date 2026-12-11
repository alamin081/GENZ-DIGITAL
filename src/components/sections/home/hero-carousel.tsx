"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Link from "next/link";
import { Button, Container } from "@/components/ui";
import type { HeroSlideItem } from "@/content/homepage";

interface HeroCarouselProps {
  readonly slides: readonly HeroSlideItem[];
}

const SWIPE_THRESHOLD_PX = 50;
/** Safety net: advance even if a video never fires `ended` (stalled network). */
const MAX_SLIDE_MS = 15000;
const ERROR_SLIDE_MS = 5000;

/**
 * Full-bleed video-background hero carousel.
 *
 * - Four muted, inline-playing background videos crossfade; the active slide
 *   advances automatically when its video ends (with a stall-safe fallback).
 * - Slide copy glides in Right -> Left while the video crossfades beneath a
 *   flat dark scrim for WCAG-friendly white text.
 * - Slide 0 is fully visible in SSR HTML (single <h1>); other slides use <h2>.
 * - Respects prefers-reduced-motion: videos stay paused and nothing auto-advances.
 */
export function HeroCarousel({ slides }: HeroCarouselProps) {
  const total = slides.length;
  const [active, setActive] = useState(0);
  const [seed, setSeed] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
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

  // Play only the active video; pause the others once their fade-out finishes.
  useEffect(() => {
    const timers: number[] = [];

    videoRefs.current.forEach((video, index) => {
      if (!video) return;

      if (index === active) {
        if (video.currentTime > 0.1) {
          video.currentTime = 0;
        }
        if (reducedMotion) {
          video.pause();
        } else {
          void video.play().catch(() => undefined);
        }
      } else {
        timers.push(window.setTimeout(() => video.pause(), 950));
      }
    });

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [active, reducedMotion]);

  // Stall-safe fallback advance
  useEffect(() => {
    if (total <= 1 || reducedMotion) return;
    const timer = window.setTimeout(next, MAX_SLIDE_MS);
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
      className="hero-video-root"
      role="region"
      aria-roledescription="carousel"
      aria-label="GENZ DIGITAL core engineering highlights"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        swipeStartXRef.current = null;
      }}
    >
      {/* Background videos (decorative) under a flat dark scrim */}
      <div className="hero-video-layer" aria-hidden="true">
        {slides.map((slide, index) => (
          <video
            key={slide.id}
            ref={(node) => {
              videoRefs.current[index] = node;
            }}
            className="hero-video"
            data-active={index === active}
            src={slide.video.src}
            muted
            playsInline
            autoPlay={index === 0}
            preload={index === 0 ? "auto" : "metadata"}
            disablePictureInPicture
            tabIndex={-1}
            onEnded={() => {
              if (index === active && !reducedMotion) next();
            }}
            onError={() => {
              if (index === active) window.setTimeout(next, ERROR_SLIDE_MS);
            }}
          />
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
                      className="hero-video-title text-hero-title text-balance"
                    >
                      {slide.headline}
                    </h1>
                  ) : (
                    <h2 className="hero-video-title text-hero-title text-balance">
                      {slide.headline}
                    </h2>
                  )}

                  <p className="hero-video-sub text-hero-subtitle text-pretty">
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
