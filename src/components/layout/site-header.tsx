import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { navigationConfig } from "@/config/navigation";
import { MobileNav, NavLink, ServicesMegaMenu } from "@/components/navigation";
import { BrandLogo, Button, Container } from "@/components/ui";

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
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/92 backdrop-blur-md">
      <Container className="flex h-[76px] items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="GENZ DIGITAL — Home"
          className="inline-flex shrink-0 items-center rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <BrandLogo variant="auto" priority />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 md:flex xl:gap-1"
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

        <div className="flex shrink-0 items-center gap-2.5">
          <div className="hidden md:block">
            <Button asChild variant="brand" size="sm">
              <Link href={navigationConfig.cta.href}>
                {navigationConfig.cta.title}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
