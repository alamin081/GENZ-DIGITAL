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
import { ServiceIcon } from "@/components/ui";
import type { ServiceIconName, ServiceSlug } from "@/types";
import { cn } from "@/lib/utils";

interface MegaMenuSolutionItem {
  readonly slug: ServiceSlug;
  readonly href: string;
  readonly title: string;
  readonly description: string;
  readonly icon: ServiceIconName;
}

const MEGA_MENU_SOLUTIONS: readonly MegaMenuSolutionItem[] = [
  {
    slug: "software-engineering",
    href: "/services/software-engineering",
    title: "Software Engineering",
    description: "Custom software, web & mobile applications.",
    icon: "code-2",
  },
  {
    slug: "ai-intelligent-automation",
    href: "/services/ai-intelligent-automation",
    title: "Artificial Intelligence & Intelligent Automation",
    description: "AI solutions for smarter business operations.",
    icon: "brain-circuit",
  },
  {
    slug: "it-infrastructure-networking",
    href: "/services/it-infrastructure-networking",
    title: "IT Infrastructure & Networking",
    description: "Reliable and scalable IT infrastructure.",
    icon: "network",
  },
  {
    slug: "data-center-infrastructure",
    href: "/services/data-center-infrastructure",
    title: "Data Center & Infrastructure Solutions",
    description: "Secure, scalable and high-performance data centers.",
    icon: "server",
  },
  {
    slug: "physical-security-surveillance",
    href: "/services/physical-security-surveillance",
    title: "Physical Security & Surveillance",
    description: "Advanced security solutions for greater safety.",
    icon: "shield-alert",
  },
  {
    slug: "iot-smart-automation",
    href: "/services/iot-smart-automation",
    title: "IoT & Smart Systems",
    description: "Smart solutions for a connected future.",
    icon: "cpu",
  },
] as const;

export function ServicesMegaMenu() {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerBtnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const pathname = usePathname();
  const isServicesActive =
    pathname === "/services" || pathname.startsWith("/services/");

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) {
      triggerBtnRef.current?.focus();
    }
  }, []);

  const focusFirstMenuLink = useCallback(() => {
    requestAnimationFrame(() => {
      const firstLink = panelRef.current?.querySelector<HTMLAnchorElement>("a");
      firstLink?.focus();
    });
  }, []);

  const handleTriggerKeyDown = (event: ReactKeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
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

  return (
    <div
      ref={wrapperRef}
      className="static"
      onBlur={handleWrapperBlur}
    >
      {/* Click-only & keyboard-accessible Services Mega Menu trigger (never opens on hover) */}
      <button
        ref={triggerBtnRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="true"
        aria-label="Toggle Core Solutions mega menu"
        data-active={open || isServicesActive ? "true" : "false"}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
        className="genz-services-trigger relative inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-[14px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#82977E] xl:px-3.5 xl:text-[15px]"
      >
        <span>Services</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-3.5 transition-transform duration-150",
            open && "rotate-180",
          )}
        />
        {open || isServicesActive ? (
          <span
            aria-hidden="true"
            className="genz-nav-indicator absolute right-3 bottom-0.5 left-3 h-[1.5px] rounded-full"
          />
        ) : null}
      </button>

      {/* Warm-White Six-Solution Mega Menu — Closed by default, opens only on click */}
      <div
        id={panelId}
        data-megamenu-panel="true"
        data-open={open ? "true" : "false"}
        ref={panelRef}
        role="region"
        aria-label="GENZ DIGITAL Core Solutions Mega Menu"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "absolute inset-x-0 top-full z-50 pt-3.5 transition-[opacity,transform,visibility] duration-200 ease-out",
          open
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-1.5 opacity-0",
        )}
      >
        <div className="mx-auto w-full max-w-[920px] overflow-hidden rounded-[24px] border border-[#82977E]/25 bg-[#F9F7F2] text-[#111A16] shadow-[0_24px_54px_-14px_rgba(17,26,22,0.42),0_0_0_1px_rgba(17,26,22,0.06)]">
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-3 border-b border-[#111A16]/10 px-6 py-5 sm:flex-row sm:items-end sm:px-8">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-5 w-1 rounded-full bg-[#542C38]"
                />
                <p className="font-heading text-lg font-bold tracking-tight text-[#111A16]">
                  Our Core Solutions
                </p>
              </div>
              <p className="text-sm text-[#111A16]/75">
                Integrated technology solutions engineered to help organizations
                innovate, operate, and scale.
              </p>
            </div>

            <Link
              href="/services"
              onClick={() => setOpen(false)}
              className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#542C38]/20 bg-[#E8E9DF] px-3.5 py-1.5 text-xs font-semibold text-[#542C38] transition-colors hover:border-[#542C38]/40 hover:bg-[#542C38] hover:text-[#F9F7F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#542C38]"
            >
              <span>Explore all services</span>
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* 3 Columns × 2 Rows — Six Core Solutions */}
          <div className="grid gap-2 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
            {MEGA_MENU_SOLUTIONS.map((solution) => (
              <Link
                key={solution.slug}
                href={solution.href}
                onClick={() => setOpen(false)}
                className="group flex items-start gap-3.5 rounded-2xl border border-transparent p-3.5 transition-all duration-150 hover:border-[#82977E]/30 hover:bg-[#E8E9DF]/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#542C38]"
              >
                <span className="mt-0.5 inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#E8E9DF] text-[#111A16] transition-colors duration-150 group-hover:bg-[#542C38] group-hover:text-[#F9F7F2]">
                  <ServiceIcon name={solution.icon} className="size-5" />
                </span>

                <span className="min-w-0 flex-1 space-y-1">
                  <span className="flex items-start justify-between gap-1.5 text-sm leading-snug font-bold text-[#111A16] transition-colors group-hover:text-[#542C38]">
                    <span>{solution.title}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-0.5 size-3.5 shrink-0 text-[#542C38]/70 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#542C38]"
                    />
                  </span>
                  <span className="block text-xs leading-relaxed text-[#111A16]/75">
                    {solution.description}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
