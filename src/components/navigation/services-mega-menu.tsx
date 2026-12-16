"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import { navigationConfig } from "@/config/navigation";
import { servicesConfig } from "@/config/services";
import { Container } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { ServiceSlug } from "@/types";

function MegaMenuIcon({ slug }: { readonly slug: ServiceSlug }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#111827",
    strokeWidth: 1.65,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className: "mt-0.5 size-6 shrink-0",
  };

  switch (slug) {
    /* Software Engineering — clean terminal prompt & modular architecture layers */
    case "software-engineering":
      return (
        <svg {...props}>
          <path d="M12 3L3 7.5L12 12L21 7.5L12 3Z" />
          <path d="M3 12L12 16.5L21 12" />
          <path d="M3 16.5L12 21L21 16.5" />
        </svg>
      );

    /* AI & Intelligent Automation — neural network topology with central intelligence node */
    case "ai-intelligent-automation":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2.75" />
          <circle cx="5" cy="6" r="1.75" />
          <circle cx="19" cy="6" r="1.75" />
          <circle cx="5" cy="18" r="1.75" />
          <circle cx="19" cy="18" r="1.75" />
          <path d="M6.4 7.2L9.9 10.2M17.6 7.2L14.1 10.2M6.4 16.8L9.9 13.8M17.6 16.8L14.1 13.8" />
        </svg>
      );

    /* IT Infrastructure & Networking — structured enterprise network topology */
    case "it-infrastructure-networking":
      return (
        <svg {...props}>
          <rect x="9" y="3.5" width="6" height="4.5" rx="1" />
          <rect x="3" y="16" width="6" height="4.5" rx="1" />
          <rect x="15" y="16" width="6" height="4.5" rx="1" />
          <path d="M12 8V12M6 16V12H18V16" />
        </svg>
      );

    /* Data Center & Infrastructure Solutions — enterprise server racks & cloud bus */
    case "data-center-infrastructure":
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="6.5" rx="1.5" />
          <rect x="4" y="13.5" width="16" height="6.5" rx="1.5" />
          <circle cx="8" cy="7.25" r="0.9" fill="#111827" stroke="none" />
          <circle cx="8" cy="16.75" r="0.9" fill="#111827" stroke="none" />
          <path d="M11.5 7.25H16.5M11.5 16.75H16.5" />
        </svg>
      );

    /* Physical Security & Surveillance — architectural CCTV camera & mount */
    case "physical-security-surveillance":
      return (
        <svg {...props}>
          <path d="M3 16.5V20.5" />
          <path d="M3 18.5H8.5L10.5 15" />
          <path d="M5.5 9.5L18 5.5L20.5 12L8 16L5.5 9.5Z" />
          <path d="M19.2 8.8L21.5 8.1L22.3 10.4L20 11.1" />
        </svg>
      );

    /* IoT & Smart Automation — wireless connected edge sensor & telemetry waves */
    case "iot-smart-automation":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2.25" />
          <path d="M8.5 8.5A5 5 0 0 0 8.5 15.5" />
          <path d="M15.5 8.5A5 5 0 0 1 15.5 15.5" />
          <path d="M5.6 5.6A9 9 0 0 0 5.6 18.4" />
          <path d="M18.4 5.6A9 9 0 0 1 18.4 18.4" />
        </svg>
      );
  }
}

export function ServicesMegaMenu() {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelId = useId();
  const pathname = usePathname();
  const isServicesActive =
    pathname === "/services" || pathname.startsWith("/services/");

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openMenu = useCallback(() => {
    clearCloseTimer();
    setOpen(true);
  }, [clearCloseTimer]);

  const closeMenu = useCallback(
    (restoreFocus = false) => {
      clearCloseTimer();
      setOpen(false);
      if (restoreFocus) {
        toggleBtnRef.current?.focus();
      }
    },
    [clearCloseTimer],
  );

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpen(false);
    }, 150);
  }, [clearCloseTimer]);

  const focusFirstMenuLink = useCallback(() => {
    requestAnimationFrame(() => {
      const firstLink = panelRef.current?.querySelector<HTMLAnchorElement>("a");
      firstLink?.focus();
    });
  }, []);

  const handleTriggerKeyDown = (event: ReactKeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openMenu();
      focusFirstMenuLink();
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      closeMenu(true);
    }
  };

  const handleWrapperBlur = (event: FocusEvent<HTMLDivElement>) => {
    const nextFocused = event.relatedTarget as Node | null;
    if (wrapperRef.current && !wrapperRef.current.contains(nextFocused)) {
      setOpen(false);
    }
  };

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [open, closeMenu]);

  useEffect(() => {
    return () => {
      clearCloseTimer();
    };
  }, [clearCloseTimer]);

  return (
    <div
      ref={wrapperRef}
      className="static"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
      onBlur={handleWrapperBlur}
    >
      <div className="relative inline-flex items-center">
        <Link
          href="/services"
          aria-current={isServicesActive ? "page" : undefined}
          onKeyDown={handleTriggerKeyDown}
          onClick={() => setOpen(false)}
          className={cn(
            "text-nav-item inline-flex items-center whitespace-nowrap rounded-l-lg py-2.5 pr-1.5 pl-3.5 transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            open || isServicesActive
              ? "text-brand-deep"
              : "text-foreground/85 hover:bg-[#0F2547]/[0.06] hover:text-brand-deep",
          )}
        >
          Services
        </Link>

        <button
          ref={toggleBtnRef}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-haspopup="true"
          aria-label="Toggle Services mega menu"
          onClick={() => setOpen((prev) => !prev)}
          onKeyDown={handleTriggerKeyDown}
          className={cn(
            "inline-flex cursor-pointer items-center rounded-r-lg py-2.5 pr-2.5 pl-0.5 text-foreground/80 transition-enterprise hover:bg-[#0F2547]/[0.06] hover:text-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            open && "text-brand-deep",
          )}
        >
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "size-[1.125rem] transition-transform duration-150",
              open && "rotate-180 text-brand-deep",
            )}
          />
        </button>

        {isServicesActive ? (
          <span
            aria-hidden="true"
            className="absolute inset-x-2.5 -bottom-px h-0.5 rounded-full bg-brand"
          />
        ) : null}
      </div>

      {/* Compact full-width mega menu flush directly beneath the header */}
      <div
        id={panelId}
        ref={panelRef}
        role="region"
        aria-label="GENZ DIGITAL Services Mega Menu"
        aria-hidden={!open}
        inert={!open}
        data-open={open ? "true" : "false"}
        className="mega-menu-panel"
      >
        <div className="mega-menu-surface">
          <Container className="mega-menu-body">
            <div className="mega-menu-columns">
              {servicesConfig.map((service) => (
                <div key={service.slug} className="mega-menu-col">
                  <Link
                    href={`/services/${service.slug}`}
                    onClick={() => setOpen(false)}
                    className="mega-menu-heading-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <MegaMenuIcon slug={service.slug} />
                    <span className="mega-menu-heading-text">
                      {service.title}
                    </span>
                  </Link>

                  <ul
                    aria-label={`${service.title} sub-services`}
                    className="mt-4 space-y-1.5"
                  >
                    {service.subServices.map((sub) => (
                      <li key={sub.slug}>
                        <Link
                          href={sub.href}
                          onClick={() => setOpen(false)}
                          className="mega-menu-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {sub.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Container>

          <div className="mega-menu-footer-bar">
            <Container className="mega-menu-footer-inner flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#6B7280] sm:text-sm">
                Six integrated engineering divisions — Software, AI, Networking,
                Data Center, Security &amp; IoT.
              </p>

              <div className="flex items-center gap-6">
                <Link
                  href="/services"
                  onClick={() => setOpen(false)}
                  className="mega-menu-footer-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Explore All Services</span>
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>

                <Link
                  href={navigationConfig.cta.href}
                  onClick={() => setOpen(false)}
                  className="mega-menu-footer-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>{navigationConfig.cta.title}</span>
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </div>
            </Container>
          </div>
        </div>
      </div>
    </div>
  );
}
