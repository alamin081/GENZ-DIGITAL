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
            "inline-flex items-center whitespace-nowrap rounded-l-md py-2 pr-1 pl-2.5 text-sm font-medium transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            open || isServicesActive
              ? "text-foreground"
              : "text-muted-foreground hover:bg-surface-subtle hover:text-foreground",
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
            "inline-flex cursor-pointer items-center rounded-r-md py-2 pr-2 pl-0.5 text-muted-foreground transition-enterprise hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            open && "text-brand",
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
          "absolute inset-x-0 top-full z-50 pt-2 transition-[opacity,transform,visibility] duration-150 ease-out",
          open
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-1 opacity-0",
        )}
      >
        <Container size="default">
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-enterprise-mega">
            <div className="flex items-center justify-between border-b border-border/80 bg-surface-subtle/60 px-6 py-3.5">
              <div>
                <p className="text-eyebrow text-brand">Six Business Divisions</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Integrated software, AI, infrastructure, physical security,
                  IoT, and cybersecurity practices.
                </p>
              </div>
              <Link
                href="/services"
                onClick={() => setOpen(false)}
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-brand transition-enterprise hover:text-brand-cobalt-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>Explore all services</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            <div className="grid gap-5 p-6 md:grid-cols-2 xl:grid-cols-3">
              {servicesConfig.map((service) => (
                <div
                  key={service.slug}
                  className="flex flex-col rounded-lg border border-border/70 bg-background/60 p-4 transition-enterprise hover:border-brand/30 hover:bg-card"
                >
                  <Link
                    href={`/services/${service.slug}`}
                    onClick={() => setOpen(false)}
                    className="group flex items-start gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-brand-tint text-brand transition-enterprise group-hover:border-brand/30 group-hover:bg-brand group-hover:text-brand-foreground">
                      <ServiceIcon name={service.icon} className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2 text-sm font-semibold text-foreground transition-enterprise group-hover:text-brand">
                        <span>{service.title}</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="size-3.5 shrink-0 opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:opacity-100"
                        />
                      </span>
                      <span className="mt-0.5 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        {service.category}
                      </span>
                    </span>
                  </Link>

                  <ul
                    aria-label={`${service.title} sub-services`}
                    className="mt-3 space-y-1 border-t border-border/70 pt-2.5"
                  >
                    {service.subServices.map((sub) => (
                      <li key={sub.slug}>
                        <Link
                          href={sub.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-sm px-2 py-1 text-xs text-muted-foreground transition-enterprise hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {sub.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start justify-between gap-3 border-t border-border bg-surface-dark px-6 py-4 text-surface-dark-foreground sm:flex-row sm:items-center">
              <p className="text-xs text-surface-dark-muted">
                Planning a multi-disciplinary software, AI, infrastructure, or
                security initiative in Bangladesh?
              </p>
              <Button asChild variant="brand" size="sm">
                <Link
                  href={navigationConfig.cta.href}
                  onClick={() => setOpen(false)}
                >
                  {navigationConfig.cta.title}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
