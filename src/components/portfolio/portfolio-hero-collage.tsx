"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export interface PortfolioCollageItem {
  readonly src: string;
  readonly alt: string;
  readonly position: "left" | "center" | "right";
}

export interface PortfolioHeroCollageProps {
  readonly items: readonly PortfolioCollageItem[];
}

export function PortfolioHeroCollage({ items }: PortfolioHeroCollageProps) {
  const [isFanned, setIsFanned] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY >= 20) {
        setIsFanned(true);
      }
    };

    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  return (
    <div
      className="about-collage portfolio-hero-collage"
      data-fanned={isFanned ? "true" : "false"}
    >
      {items.map((photo) => {
        const positionClass =
          photo.position === "left"
            ? "about-collage-card about-collage-left portfolio-collage-left"
            : photo.position === "right"
              ? "about-collage-card about-collage-right portfolio-collage-right"
              : "about-collage-card about-collage-center portfolio-collage-center";

        return (
          <div key={photo.src} className={positionClass}>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              priority={photo.position === "center"}
              sizes="(max-width: 768px) 92vw, 34vw"
              className="object-cover object-top"
            />
          </div>
        );
      })}
    </div>
  );
}
