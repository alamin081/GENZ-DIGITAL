import Link from "next/link";
import {
  ArrowRight,
  Clock,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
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
              {siteConfig.companyProfile.background}
            </p>

            {/* Verified Official Social Channels */}
            <div className="space-y-2.5 pt-2">
              <p className="text-eyebrow text-surface-dark-foreground">
                Official Channels
              </p>
              <ul
                aria-label="Official social media profiles"
                className="flex flex-wrap gap-2"
              >
                {siteConfig.socialLinks.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#82977E]/30 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#F9F7F2] transition-enterprise hover:border-[#19C875]/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#82977E]"
                    >
                      <Globe
                        className="size-3.5 text-[#19C875]"
                        aria-hidden="true"
                      />
                      <span>{social.label}</span>
                      <ExternalLink
                        className="size-3 opacity-70"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#82977E]/30 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#F9F7F2] transition-enterprise hover:border-[#19C875]/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#82977E]"
                  >
                    <MessageCircle
                      className="size-3.5 text-[#19C875]"
                      aria-hidden="true"
                    />
                    <span>WhatsApp</span>
                    <ExternalLink
                      className="size-3 opacity-70"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              </ul>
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

          {/* Column 4: Verified Contact Information */}
          <div className="space-y-4 lg:col-span-3">
            <h2 className="text-eyebrow text-surface-dark-foreground">
              Contact Information
            </h2>

            <address className="space-y-3 text-sm not-italic text-surface-dark-muted">
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-[#82977E]"
                  aria-hidden="true"
                />
                <span>{siteConfig.address.formatted}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-[#82977E]"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.emailHref}
                  className="break-all transition-enterprise hover:text-surface-dark-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-[#82977E]"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-enterprise hover:text-surface-dark-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <MessageCircle
                  className="mt-0.5 size-4 shrink-0 text-[#19C875]"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-enterprise hover:text-surface-dark-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  WhatsApp: {siteConfig.contact.whatsappDisplay}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 size-4 shrink-0 text-[#82977E]"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.businessHours} (BST, UTC+6)</span>
              </p>
            </address>

            <div className="pt-2">
              <Link
                href={navigationConfig.cta.href}
                className="genz-btn-burgundy group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#82977E]"
              >
                <span>{navigationConfig.cta.title}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-150 group-hover:translate-x-1"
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
