"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Mail, Menu, MessageCircle, Phone, X } from "lucide-react";
import { navigationConfig } from "@/config/navigation";
import { servicesConfig } from "@/config/services";
import { siteConfig } from "@/config/site";
import { BrandLogo, Button, Separator, ServiceIcon } from "@/components/ui";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [servicesExpanded, setServicesExpanded] = useState(true);
  const [openDivisionSlug, setOpenDivisionSlug] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const drawerId = useId();
  const pathname = usePathname();

  const closeDrawer = (restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  };

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        requestAnimationFrame(() => triggerRef.current?.focus());
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const isActivePath = (href: string, exact?: boolean) =>
    exact || href === "/"
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="xl:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls={drawerId}
        onClick={() => setOpen(true)}
        className="genz-mobile-nav-trigger inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-3 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#82977E] sm:px-3.5"
      >
        <Menu className="size-4" aria-hidden="true" />
        <span className="hidden sm:inline">Menu</span>
      </button>

      {/* Smooth lightweight drawer overlay */}
      <div
        id={drawerId}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile and tablet navigation"
        aria-hidden={!open}
        inert={!open}
        onClick={() => closeDrawer(true)}
        className={cn(
          "fixed inset-0 z-50 flex justify-end overflow-hidden bg-surface-dark/55 backdrop-blur-xs transition-opacity duration-200",
          open
            ? "visible opacity-100"
            : "pointer-events-none invisible opacity-0",
        )}
      >
        <div
          onClick={(event) => event.stopPropagation()}
          className={cn(
            "flex h-dvh w-full max-w-md flex-col bg-[#F9F7F2] text-[#101C17] shadow-enterprise-lg transition-transform duration-200 ease-out",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-border px-5">
            <Link
              href="/"
              aria-label="GENZ DIGITAL — Home"
              onClick={() => closeDrawer(false)}
              className="inline-flex shrink-0 items-center rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <BrandLogo variant="auto" size="sm" />
            </Link>
            <Button
              ref={closeBtnRef}
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Close navigation menu"
              onClick={() => closeDrawer(true)}
            >
              <X className="size-5" aria-hidden="true" />
            </Button>
          </div>

          <nav
            aria-label="Mobile and tablet primary navigation"
            className="flex-1 overflow-y-auto px-5 py-5"
          >
            <ul className="space-y-1">
              {navigationConfig.primary.map((item) => {
                if (item.href === "/services") {
                  return (
                    <li key={item.href} className="py-1">
                      <div className="flex items-center justify-between rounded-md hover:bg-surface-subtle">
                        <Link
                          href="/services"
                          onClick={() => closeDrawer(false)}
                          aria-current={
                            isActivePath("/services") ? "page" : undefined
                          }
                          className={cn(
                            "flex-1 px-3 py-2.5 text-sm font-semibold transition-enterprise",
                            isActivePath("/services")
                              ? "text-brand"
                              : "text-foreground",
                          )}
                        >
                          Services
                        </Link>
                        <button
                          type="button"
                          aria-expanded={servicesExpanded}
                          aria-label="Toggle service divisions list"
                          onClick={() => setServicesExpanded((prev) => !prev)}
                          className="inline-flex cursor-pointer items-center justify-center rounded-md p-2.5 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <ChevronDown
                            aria-hidden="true"
                            className={cn(
                              "size-4 transition-transform duration-150",
                              servicesExpanded && "rotate-180 text-brand",
                            )}
                          />
                        </button>
                      </div>

                      {servicesExpanded ? (
                        <ul className="mt-1 space-y-1 border-l border-border pl-3 ml-3">
                          {servicesConfig.map((service) => {
                            const isSubOpen = openDivisionSlug === service.slug;

                            return (
                              <li key={service.slug}>
                                <div className="flex items-center justify-between rounded-md hover:bg-surface-subtle">
                                  <Link
                                    href={`/services/${service.slug}`}
                                    onClick={() => closeDrawer(false)}
                                    className="flex flex-1 items-center gap-2.5 px-2.5 py-2 text-sm font-medium text-foreground"
                                  >
                                    <ServiceIcon
                                      name={service.icon}
                                      className="size-4 shrink-0 text-brand"
                                    />
                                    <span>{service.title}</span>
                                  </Link>
                                  <button
                                    type="button"
                                    aria-expanded={isSubOpen}
                                    aria-label={`Toggle ${service.title} sub-services`}
                                    onClick={() =>
                                      setOpenDivisionSlug(
                                        isSubOpen ? null : service.slug,
                                      )
                                    }
                                    className="inline-flex cursor-pointer items-center justify-center rounded-md p-2 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                  >
                                    <ChevronDown
                                      aria-hidden="true"
                                      className={cn(
                                        "size-3.5 transition-transform duration-150",
                                        isSubOpen && "rotate-180 text-brand",
                                      )}
                                    />
                                  </button>
                                </div>

                                {isSubOpen ? (
                                  <ul className="mb-1.5 ml-8 space-y-0.5">
                                    {service.subServices.map((sub) => (
                                      <li key={sub.slug}>
                                        <Link
                                          href={sub.href}
                                          onClick={() => closeDrawer(false)}
                                          className="block rounded-sm px-2 py-1.5 text-xs text-muted-foreground transition-enterprise hover:bg-surface-subtle hover:text-foreground"
                                        >
                                          {sub.title}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                ) : null}
                              </li>
                            );
                          })}
                        </ul>
                      ) : null}
                    </li>
                  );
                }

                const active = isActivePath(item.href, item.exact);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => closeDrawer(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block rounded-md px-3 py-2.5 text-sm font-medium transition-enterprise hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        active
                          ? "bg-brand-tint text-brand"
                          : "text-foreground",
                      )}
                    >
                      {item.title}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Separator className="my-5" />

            <div className="space-y-3 px-3 text-xs text-muted-foreground">
              <div className="space-y-2">
                <p className="font-mono uppercase tracking-wider text-foreground">
                  Direct Contact
                </p>
                <div className="flex flex-col gap-1.5">
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="inline-flex items-center gap-2 text-foreground/90 hover:text-brand"
                  >
                    <Phone className="size-3.5 text-brand" aria-hidden="true" />
                    <span>{siteConfig.contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-foreground/90 hover:text-brand"
                  >
                    <MessageCircle
                      className="size-3.5 text-accent-emerald"
                      aria-hidden="true"
                    />
                    <span>WhatsApp: {siteConfig.contact.whatsappDisplay}</span>
                  </a>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="inline-flex items-center gap-2 break-all text-foreground/90 hover:text-brand"
                  >
                    <Mail className="size-3.5 text-brand" aria-hidden="true" />
                    <span>{siteConfig.contact.email}</span>
                  </a>
                </div>
              </div>

              <div className="space-y-1.5 pt-1">
                <p className="font-mono uppercase tracking-wider text-foreground">
                  Quick Access
                </p>
                <div className="flex flex-wrap gap-4 pt-0.5">
                  {navigationConfig.legal.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => closeDrawer(false)}
                      className="hover:text-foreground"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          <div className="shrink-0 border-t border-[#101C17]/10 bg-[#E8E9DF]/65 p-5">
            <Link
              href={navigationConfig.cta.href}
              onClick={() => closeDrawer(false)}
              className="genz-btn-burgundy flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#542C38]"
            >
              <span>{navigationConfig.cta.title}</span>
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
