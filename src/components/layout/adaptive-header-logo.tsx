"use client";

import Image from "next/image";
import Link from "next/link";
import { useHeaderScrolled } from "./header-shell";

const HEADER_LOGO_DARK_BG = "/images/brand/genz-digital-logo-dark.png";
const HEADER_LOGO_LIGHT_BG = "/images/brand/genz-digital-logo.png";

/**
 * Single-element background-adaptive header brand logo:
 * - On dark translucent glass header (top of page): renders original white-text + green-mark PNG.
 * - On solid opaque white sticky header (scrolled): renders original dark-navy-text + green-mark PNG.
 * Zero CSS color filters, zero white container box, exact 1017:217 aspect ratio preserved.
 */
export function AdaptiveHeaderLogo() {
  const scrolled = useHeaderScrolled();
  const src = scrolled ? HEADER_LOGO_LIGHT_BG : HEADER_LOGO_DARK_BG;

  return (
    <Link
      href="/"
      aria-label="GENZ DIGITAL — Home"
      data-logo-mode={scrolled ? "light-surface" : "dark-surface"}
      className="inline-flex shrink-0 items-center transition-opacity duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#82977E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C1914]"
    >
      <Image
        src={src}
        alt="GENZ DIGITAL"
        width={1017}
        height={217}
        priority
        unoptimized
        className="h-auto w-[144px] max-w-full object-contain select-none transition-opacity duration-300 sm:w-[164px] lg:w-[184px]"
      />
    </Link>
  );
}
