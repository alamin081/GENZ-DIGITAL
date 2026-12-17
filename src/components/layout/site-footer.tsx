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
import { BrandLogo, Container } from "@/components/ui";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer-surface">
      <Container className="pt-16 pb-12 sm:pt-20 sm:pb-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand & Company Introduction */}
          <div className="space-y-5 lg:col-span-4">
            <Link
              href="/"
              aria-label="GENZ DIGITAL — Home"
              className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-[#163768]"
            >
              <BrandLogo variant="dark" />
            </Link>

            <p className="max-w-sm text-[0.9375rem] leading-[1.7] text-[#D8E7FA]">
              {siteConfig.companyProfile.background}
            </p>

            {/* Verified Official Social Channels */}
            <div className="space-y-3 pt-2">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#93C5FD] uppercase">
                Official Channels
              </p>
              <ul
                aria-label="Official social media profiles"
                className="flex flex-wrap gap-2.5"
              >
                {siteConfig.socialLinks.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="site-footer-pill focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Globe
                        className="size-3.5 text-[#93C5FD]"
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
                    className="site-footer-pill focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <MessageCircle
                      className="size-3.5 text-[#4ADE80]"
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
            className="space-y-5 lg:col-span-3"
          >
            <h2 className="site-footer-heading">Service Categories</h2>
            <ul className="space-y-3">
              {navigationConfig.footer.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="site-footer-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
            className="space-y-5 lg:col-span-2"
          >
            <h2 className="site-footer-heading">Navigation</h2>
            <ul className="space-y-3">
              {navigationConfig.footer.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="site-footer-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Verified Contact Information */}
          <div className="space-y-5 lg:col-span-3">
            <h2 className="site-footer-heading">Contact Information</h2>

            <address className="space-y-3.5 text-[0.9375rem] leading-[1.6] not-italic text-[#D8E7FA]">
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="mt-1 size-4 shrink-0 text-[#93C5FD]"
                  aria-hidden="true"
                />
                <span>{siteConfig.address.formatted}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Mail
                  className="mt-1 size-4 shrink-0 text-[#93C5FD]"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.emailHref}
                  className="break-all transition-enterprise hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <Phone
                  className="mt-1 size-4 shrink-0 text-[#93C5FD]"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="tabular-nums transition-enterprise hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <MessageCircle
                  className="mt-1 size-4 shrink-0 text-[#4ADE80]"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums transition-enterprise hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  WhatsApp: {siteConfig.contact.whatsappDisplay}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock
                  className="mt-1 size-4 shrink-0 text-[#93C5FD]"
                  aria-hidden="true"
                />
                <span className="tabular-nums">
                  {siteConfig.contact.businessHours} (BST, UTC+6)
                </span>
              </p>
            </address>

            <div className="pt-2">
              <Link
                href={navigationConfig.cta.href}
                className="group inline-flex items-center gap-2 font-heading text-[0.9375rem] font-medium text-white transition-enterprise hover:text-[#93C5FD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{navigationConfig.cta.title}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>

        <hr className="site-footer-divider" />

        <div className="flex flex-col items-start justify-between gap-4 text-[0.8125rem] tracking-[0.005em] text-[#BBD4F5] sm:flex-row sm:items-center">
          <p>
            &copy; {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <nav
            aria-label="Legal navigation"
            className="flex items-center gap-6"
          >
            {navigationConfig.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-enterprise hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
