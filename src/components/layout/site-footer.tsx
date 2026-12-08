import Link from "next/link";
import { ArrowRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { navigationConfig } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { BrandLogo, Container, Separator } from "@/components/ui";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-surface-dark-border bg-surface-dark text-surface-dark-foreground">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Column 1: Brand & Company Introduction */}
          <div className="space-y-5 lg:col-span-4">
            <Link
              href="/"
              aria-label="GENZ DIGITAL — Home"
              className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark"
            >
              <BrandLogo variant="dark" />
            </Link>

            <p className="max-w-sm text-body-sm text-surface-dark-muted">
              {siteConfig.description}
            </p>

            {/* Social Media Placeholders (No invented external accounts) */}
            <div className="space-y-2.5 pt-2">
              <p className="text-eyebrow text-surface-dark-foreground">
                Social Channels
              </p>
              <ul
                aria-label="Official social media placeholders"
                className="flex flex-wrap gap-2"
              >
                {siteConfig.socialPlaceholders.map((social) => (
                  <li key={social.platform}>
                    <span
                      title={`${social.label} — official profile placeholder`}
                      className="inline-flex items-center gap-1.5 rounded-md border border-surface-dark-border bg-white/4 px-2.5 py-1 text-xs text-surface-dark-muted"
                    >
                      <Globe
                        className="size-3 text-accent-cyan-bright"
                        aria-hidden="true"
                      />
                      <span>{social.label}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="font-mono text-[11px] text-surface-dark-muted/80">
                Official social profile links will be added upon publication.
              </p>
            </div>
          </div>

          {/* Column 2: Service Categories */}
          <nav
            aria-label="Service categories"
            className="space-y-4 lg:col-span-3"
          >
            <h2 className="text-eyebrow text-surface-dark-foreground">
              Service Categories
            </h2>
            <ul className="space-y-2.5">
              {navigationConfig.footer.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-surface-dark-muted transition-enterprise hover:text-surface-dark-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Important Navigation */}
          <nav
            aria-label="Important navigation"
            className="space-y-4 lg:col-span-2"
          >
            <h2 className="text-eyebrow text-surface-dark-foreground">
              Navigation
            </h2>
            <ul className="space-y-2.5">
              {navigationConfig.footer.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-surface-dark-muted transition-enterprise hover:text-surface-dark-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Contact Information Placeholders */}
          <div className="space-y-4 lg:col-span-3">
            <h2 className="text-eyebrow text-surface-dark-foreground">
              Contact Information
            </h2>

            <address className="space-y-3 text-sm not-italic text-surface-dark-muted">
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-accent-cyan-bright"
                  aria-hidden="true"
                />
                <span>{siteConfig.contactPlaceholders.officePlaceholder}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-accent-cyan-bright"
                  aria-hidden="true"
                />
                <span>{siteConfig.contactPlaceholders.emailPlaceholder}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-accent-cyan-bright"
                  aria-hidden="true"
                />
                <span>{siteConfig.contactPlaceholders.phonePlaceholder}</span>
              </p>
            </address>

            <div className="pt-2">
              <Link
                href={navigationConfig.cta.href}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-surface-dark-foreground transition-enterprise hover:text-accent-cyan-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{navigationConfig.cta.title}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-150 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>

        <Separator tone="dark" className="my-10" />

        <div className="flex flex-col items-start justify-between gap-4 text-xs text-surface-dark-muted sm:flex-row sm:items-center">
          <p>
            &copy; {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <nav aria-label="Legal navigation" className="flex items-center gap-6">
            {navigationConfig.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-enterprise hover:text-surface-dark-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
