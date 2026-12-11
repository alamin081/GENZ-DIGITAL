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
import { Button, Container, ServiceIcon } from "@/components/ui";
import { cn } from "@/lib/utils";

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
    }, 140);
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
            "text-nav-item inline-flex items-center whitespace-nowrap rounded-l-md py-2 pr-1 pl-3 transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            open || isServicesActive
              ? "text-foreground"
              : "text-foreground/80 hover:bg-black/[0.04] hover:text-foreground",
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
            "inline-flex cursor-pointer items-center rounded-r-md py-2 pr-2 pl-0.5 text-foreground/75 transition-enterprise hover:bg-black/[0.04] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            open && "text-brand-deep",
          )}
        >
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "size-4 transition-transform duration-150",
              open && "rotate-180 text-brand",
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

      {/* Kept in SSR DOM for full search-engine crawlability; inert + invisible when closed */}
      <div
        id={panelId}
        ref={panelRef}
        role="region"
        aria-label="GENZ DIGITAL Services Mega Menu"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "absolute inset-x-0 top-full z-50 pt-2 transition-[opacity,transform,visibility] duration-200 ease-out",
          open
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-1.5 opacity-0",
        )}
      >
        <Container size="default">
          <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-enterprise-mega">
            {/* Compact Top Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-[#F8FAFC] px-5 py-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center rounded-full bg-brand-tint px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-brand-deep uppercase">
                  5 Engineering Divisions
                </span>
                <p className="hidden text-xs text-muted-foreground sm:block">
                  Integrated software, applied AI, infrastructure, surveillance, and IoT systems.
                </p>
              </div>
              <Link
                href="/services"
                onClick={() => setOpen(false)}
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-brand-deep transition-enterprise hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>View all services</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            {/* Balanced 3x2 Executive Grid (5 Divisions + 1 Dark Spotlight Card) */}
            <div className="grid gap-3.5 p-5 md:grid-cols-2 xl:grid-cols-3">
              {servicesConfig.map((service) => (
                <div
                  key={service.slug}
                  className="flex flex-col rounded-xl border border-border/80 bg-[#FAFBFD] p-3.5 transition-enterprise hover:border-brand/45 hover:bg-white hover:shadow-enterprise-xs"
                >
                  <Link
                    href={`/services/${service.slug}`}
                    onClick={() => setOpen(false)}
                    className="group flex items-start gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-brand-border bg-brand-tint text-brand-deep transition-enterprise group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                      <ServiceIcon name={service.icon} className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2 text-sm font-semibold text-foreground transition-enterprise group-hover:text-brand-deep">
                        <span className="truncate">{service.title}</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="size-3.5 shrink-0 text-brand opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:opacity-100"
                        />
                      </span>
                      <span className="mt-0.5 block font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                        {service.category}
                      </span>
                    </span>
                  </Link>

                  <ul
                    aria-label={`${service.title} sub-services`}
                    className="mt-2.5 grid grid-cols-1 gap-0.5 border-t border-border/70 pt-2"
                  >
                    {service.subServices.map((sub) => (
                      <li key={sub.slug}>
                        <Link
                          href={sub.href}
                          onClick={() => setOpen(false)}
                          className="group/sub flex items-center justify-between rounded-md px-2 py-1 text-xs text-muted-foreground transition-enterprise hover:bg-brand-tint/70 hover:text-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <span className="truncate">{sub.title}</span>
                          <ArrowRight
                            aria-hidden="true"
                            className="size-3 shrink-0 opacity-0 transition-all duration-150 group-hover/sub:translate-x-0.5 group-hover/sub:opacity-100"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* 6th Grid Cell: Executive Consultation Spotlight (Balances 3x2 Grid) */}
              <div className="flex flex-col justify-between rounded-xl border border-surface-dark-border bg-surface-dark p-4 text-white">
                <div className="space-y-2">
                  <span className="inline-flex items-center rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-brand uppercase">
                    Architecture Advisory
                  </span>
                  <h3 className="font-heading text-base font-semibold leading-snug text-white">
                    Need a Unified Multi-Division Solution?
                  </h3>
                  <p className="text-xs leading-relaxed text-surface-dark-muted">
                    Scope software, AI, infrastructure, surveillance, or IoT with our engineering leads.
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5 pt-2">
                  <Button
                    asChild
                    variant="brand"
                    size="sm"
                    className="rounded-full px-4 text-xs font-semibold text-white"
                  >
                    <Link
                      href={navigationConfig.cta.href}
                      onClick={() => setOpen(false)}
                    >
                      {navigationConfig.cta.title}
                      <ArrowRight aria-hidden="true" className="size-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
