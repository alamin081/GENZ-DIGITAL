"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const HeaderScrolledContext = createContext(false);

export function useHeaderScrolled(): boolean {
  return useContext(HeaderScrolledContext);
}

export interface HeaderShellProps {
  readonly children: ReactNode;
}

/**
 * Smart scroll navigation shell:
 * - Page top (scrollY <= 64): Floating rounded glass pill (#0C1914/82 + blur) with warm-white links.
 * - Scrolled down (scrollY > 64): Glides up cleanly to top of viewport as a 100% opaque
 *   SOLID WHITE (#FFFFFF) sticky pill with dark graphite (#111A16) links and #E8E5DF border.
 * - Exposes `useHeaderScrolled()` so the single header logo adapts cleanly between light-text
 *   and dark-text PNG variants without duplicate DOM elements or flicker.
 */
export function HeaderShell({ children }: HeaderShellProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled((prev) => {
        if (prev) return y > 36;
        return y > 64;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <HeaderScrolledContext.Provider value={scrolled}>
      {/* Preload light-surface PNG variant so scrolled transition swaps instantaneously without flicker */}
      <link
        rel="preload"
        as="image"
        href="/images/brand/genz-digital-logo.png"
      />

      {!isHome ? (
        <div
          aria-hidden="true"
          className="h-[84px] w-full bg-[#111A16] sm:h-[96px] lg:h-[108px]"
        />
      ) : null}

      <header
        data-scrolled={scrolled ? "true" : "false"}
        className="fixed inset-x-0 top-0 z-50 w-full overflow-visible"
      >
        <div
          data-scrolled={scrolled ? "true" : "false"}
          className="genz-nav-stage mx-auto w-[92%] max-w-[1600px]"
        >
          <div
            data-scrolled={scrolled ? "true" : "false"}
            className={cn(
              "genz-glass-nav relative flex items-center justify-between gap-2 rounded-[42px] px-3.5 sm:gap-3 sm:px-5 lg:px-6",
              scrolled
                ? "h-[58px] min-h-[58px] sm:h-[64px] sm:min-h-[64px] lg:h-[70px] lg:min-h-[70px]"
                : "h-[60px] min-h-[60px] sm:h-[68px] sm:min-h-[68px] lg:h-[76px] lg:min-h-[76px]",
            )}
          >
            {children}
          </div>
        </div>
      </header>
    </HeaderScrolledContext.Provider>
  );
}
