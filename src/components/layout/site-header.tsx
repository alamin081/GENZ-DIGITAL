import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { navigationConfig } from "@/config/navigation";
import { MobileNav, NavLink, ServicesMegaMenu } from "@/components/navigation";
import { AdaptiveHeaderLogo } from "./adaptive-header-logo";
import { HeaderShell } from "./header-shell";

const RESPONSIVE_ITEM_VISIBILITY: Record<string, string> = {
  "/": "hidden xl:inline-flex",
  "/about": "hidden xl:inline-flex",
  "/industries": "hidden lg:inline-flex",
  "/portfolio": "hidden lg:inline-flex",
  "/case-studies": "hidden xl:inline-flex",
  "/blog": "hidden xl:inline-flex",
  "/contact": "hidden md:inline-flex",
};

export function SiteHeader() {
  return (
    <HeaderShell>
      {/* Left: Single Background-Adaptive Transparent GENZ DIGITAL PNG Logo */}
      <AdaptiveHeaderLogo />

      {/* Center: Balanced Navigation Links */}
      <nav
        aria-label="Primary navigation"
        className="genz-glass-nav-track hidden items-center justify-center gap-0.5 md:flex xl:gap-1.5"
      >
        {navigationConfig.primary.map((item) => {
          if (item.href === "/services") {
            return <ServicesMegaMenu key={item.href} />;
          }

          return (
            <NavLink
              key={item.href}
              href={item.href}
              exact={item.exact}
              className={RESPONSIVE_ITEM_VISIBILITY[item.href]}
            >
              {item.title}
            </NavLink>
          );
        })}
      </nav>

      {/* Right: Single Burgundy Consultation CTA + Mobile Drawer Trigger */}
      <div className="flex shrink-0 items-center gap-2">
        <Link
          href={navigationConfig.cta.href}
          className="genz-btn-burgundy hidden h-10 items-center gap-2 rounded-[30px] px-4 text-xs font-medium whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#82977E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C1914] md:inline-flex lg:h-[46px] lg:px-6 lg:text-sm"
        >
          <span>{navigationConfig.cta.title}</span>
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>

        <MobileNav />
      </div>
    </HeaderShell>
  );
}
