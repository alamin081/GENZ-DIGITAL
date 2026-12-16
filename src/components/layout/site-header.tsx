import Link from "next/link";
import { navigationConfig } from "@/config/navigation";
import { MobileNav, NavLink, ServicesMegaMenu } from "@/components/navigation";
import { BrandLogo, Button, Container } from "@/components/ui";

const RESPONSIVE_ITEM_VISIBILITY: Record<string, string> = {
  "/": "hidden xl:inline-flex",
  "/about": "hidden xl:inline-flex",
  "/portfolio": "hidden lg:inline-flex",
  "/blog": "hidden lg:inline-flex",
  "/contact": "hidden lg:inline-flex",
};

export function SiteHeader() {
  return (
    <header className="site-header-glass sticky top-0 z-40">
      <Container className="flex h-[88px] items-center justify-between gap-3 lg:h-[96px] xl:gap-5">
        <Link
          href="/"
          aria-label="GENZ DIGITAL — Home"
          className="inline-flex shrink-0 items-center rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <BrandLogo variant="light" size="lg" priority />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1.5 md:flex xl:gap-3"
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

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden md:block">
            <Button
              asChild
              size="xl"
              className="h-11 rounded-full bg-brand-deep px-5 font-heading text-sm font-medium text-white shadow-enterprise-xs transition-enterprise hover:-translate-y-px hover:bg-[#0F2547] hover:shadow-enterprise-md xl:h-12 xl:px-7 xl:text-[1.03125rem]"
            >
              <Link href={navigationConfig.cta.href}>
                {navigationConfig.cta.title}
              </Link>
            </Button>
          </div>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
