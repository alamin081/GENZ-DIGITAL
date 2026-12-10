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
  readonly intervalMs?: number;
}

const DRAG_THRESHOLD_PX = 45;

/**
 * Zero-dependency seamless Right-to-Left hero carousel with pointer/mouse drag
 * support and continuous brisk auto-advance.
 *
 * - Slide 0 renders immediately visible in SSR HTML at translate3d(0%,0,0) for optimal LCP.
 * - Uses a trailing clone of Slide 0 so advancing past the last slide glides cleanly
 *   Right -> Left before silently resetting to index 0 (zero backward snap).
 * - Supports click-and-drag with mouse or touch (`onPointerDown/Move/Up`) while
 *   preserving normal clicks on interactive links/buttons.
 * - Strictly preserves one <h1> on Slide 0; other slides use <h2> for SEO hygiene.
 */
export function HeroCarousel({
  slides,
  intervalMs = 3000,
}: HeroCarouselProps) {
  const total = slides.length;
  const [trackIndex, setTrackIndex] = useState(0);
  const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [timerSeed, setTimerSeed] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const dragStartXRef = useRef<number | null>(null);
  const activePointerIdRef = useRef<number | null>(null);
  const trackIndexRef = useRef(0);

  useEffect(() => {
    trackIndexRef.current = trackIndex;
  }, [trackIndex]);

  const activeDot = total > 0 ? trackIndex % total : 0;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Continuous brisk Right -> Left auto-advance (only pauses while actively dragging)
  useEffect(() => {
    if (total <= 1 || isDragging || prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setIsTransitionEnabled(true);
      setTrackIndex((prev) => (prev >= total ? 1 : prev + 1));
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [total, isDragging, prefersReducedMotion, intervalMs, timerSeed]);

  const handleTransitionEnd = useCallback(() => {
    if (trackIndexRef.current === total) {
      setIsTransitionEnabled(false);
      setTrackIndex(0);
    }
  }, [total]);

  useEffect(() => {
    if (!isTransitionEnabled) {
      const raf = window.requestAnimationFrame(() => {
        setIsTransitionEnabled(true);
      });
      return () => window.cancelAnimationFrame(raf);
    }
  }, [isTransitionEnabled]);

  const goToSlide = (targetIndex: number) => {
    setIsTransitionEnabled(!prefersReducedMotion);
    setTrackIndex(targetIndex);
    setTimerSeed((prev) => prev + 1);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    // Allow normal link/button clicks without hijacking pointer capture
    const target = event.target as HTMLElement | null;
    if (target?.closest("a, button")) {
      return;
    }

    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    // If sitting on the cloned wrap-around slide, normalize before dragging
    if (trackIndexRef.current === total) {
      setIsTransitionEnabled(false);
      setTrackIndex(0);
    }

    dragStartXRef.current = event.clientX;
    activePointerIdRef.current = event.pointerId;
    setIsDragging(true);
    setDragOffsetPx(0);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (
      dragStartXRef.current === null ||
      activePointerIdRef.current !== event.pointerId
    ) {
      return;
    }
    setDragOffsetPx(event.clientX - dragStartXRef.current);
  };

  const finishDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (
      dragStartXRef.current === null ||
      activePointerIdRef.current !== event.pointerId
    ) {
      return;
    }

    const deltaX = event.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    activePointerIdRef.current = null;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    setIsDragging(false);
    setDragOffsetPx(0);
    setIsTransitionEnabled(!prefersReducedMotion);

    if (deltaX <= -DRAG_THRESHOLD_PX) {
      // Dragged right -> left: advance to next slide seamlessly
      setTrackIndex((prev) => (prev >= total ? 1 : prev + 1));
      setTimerSeed((prev) => prev + 1);
    } else if (deltaX >= DRAG_THRESHOLD_PX) {
      // Dragged left -> right: go to previous slide
      setTrackIndex((prev) => {
        const current = prev % total;
        return current === 0 ? total - 1 : current - 1;
      });
      setTimerSeed((prev) => prev + 1);
    }
  };

  if (total === 0) {
    return null;
  }

  // Append clone of Slide 0 for continuous seamless Right -> Left wrap-around
  const trackSlides = [...slides, slides[0]!];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="GENZ DIGITAL core engineering highlights"
    >
      {/* Draggable viewport clip for horizontal Right -> Left track */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        className={`overflow-hidden select-none touch-pan-y ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div
          onTransitionEnd={handleTransitionEnd}
          style={{
            transform: `translate3d(calc(-${trackIndex * 100}% + ${dragOffsetPx}px), 0, 0)`,
            transition:
              isTransitionEnabled && !isDragging
                ? "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)"
                : "none",
          }}
          className="flex will-change-transform"
        >
          {trackSlides.map((slide, idx) => {
            const isClone = idx === total;
            const isPrimarySlide = idx === 0;
            const isActive = idx === trackIndex;

            return (
              <div
                key={isClone ? `${slide.id}-clone` : slide.id}
                aria-hidden={!isActive}
                className="w-full shrink-0"
              >
                <Container>
                  <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Left Column: Larger Concise Headline, 2-Line Subheading & Lowered White-Text CTA */}
                  <div className="min-w-0 lg:col-span-6">
                    {isPrimarySlide ? (
                      <h1
                        id="hero-heading"
                        className="text-hero-title text-balance text-foreground"
                      >
                        {slide.headline}
                      </h1>
                    ) : (
                      <h2 className="text-hero-title text-balance text-foreground">
                        {slide.headline}
                      </h2>
                    )}

                    <p className="text-hero-subtitle mt-5 max-w-xl text-pretty text-muted-foreground">
                      {slide.description}
                    </p>

                    <div className="mt-10 sm:mt-12">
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

                  {/* Right Column: Borderless Floating 2x2 Mosaic */}
                  <div className="min-w-0 lg:col-span-6">
                    <div className="mx-auto grid max-w-[515px] grid-cols-2 items-center gap-x-4 gap-y-4 sm:gap-x-5 sm:gap-y-5 lg:mr-0 lg:ml-auto">
                      {/* Top-Left Photo */}
                      <div className="relative aspect-[16/10] overflow-hidden rounded-xl shadow-enterprise-sm">
                        <Image
                          src={slide.topLeftImage.src}
                          alt={slide.topLeftImage.alt}
                          fill
                          draggable={false}
                          loading={isPrimarySlide ? "eager" : "lazy"}
                          fetchPriority={isPrimarySlide ? "high" : "auto"}
                          quality={75}
                          sizes="(max-width: 640px) 46vw, (max-width: 1024px) 44vw, 255px"
                          className="pointer-events-none object-cover"
                        />
                      </div>

                      {/* Top-Right Floating Stat */}
                      <div className="flex flex-col items-center justify-center px-2 py-4 text-center">
                        <p className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                          {slide.topRightStat.value}
                        </p>
                        <p className="mt-1 text-xs font-normal text-muted-foreground sm:text-sm">
                          {slide.topRightStat.label}
                        </p>
                      </div>

                      {/* Bottom-Left Floating Stat */}
                      <div className="flex flex-col items-center justify-center px-2 py-4 text-center">
                        <p className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                          {slide.bottomLeftStat.value}
                        </p>
                        <p className="mt-1 text-xs font-normal text-muted-foreground sm:text-sm">
                          {slide.bottomLeftStat.label}
                        </p>
                      </div>

                      {/* Bottom-Right Photo */}
                      <div className="relative aspect-[16/10] overflow-hidden rounded-xl shadow-enterprise-sm">
                        <Image
                          src={slide.bottomRightImage.src}
                          alt={slide.bottomRightImage.alt}
                          fill
                          draggable={false}
                          loading={isPrimarySlide ? "eager" : "lazy"}
                          quality={75}
                          sizes="(max-width: 640px) 46vw, (max-width: 1024px) 44vw, 255px"
                          className="pointer-events-none object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                </Container>
              </div>
            );
          })}
        </div>
      </div>

      {/* Circular 3-Dot Slide Indicators (Positioned Low Above Bottom Curve) */}
      <div
        role="tablist"
        aria-label="Choose hero slide"
        className="mt-16 flex items-center justify-center gap-2.5 sm:mt-20"
      >
        {slides.map((slide, index) => {
          const selected = index === activeDot;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-label={`Show slide ${index + 1}: ${slide.headline}`}
              onClick={() => goToSlide(index)}
              className={`size-2 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                selected
                  ? "scale-110 bg-brand"
                  : "bg-foreground/25 hover:bg-foreground/45"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
