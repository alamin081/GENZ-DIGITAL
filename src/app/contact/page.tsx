import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink, MapPin } from "lucide-react";
import { ProjectInquiryForm } from "@/components/contact";
import { JsonLd } from "@/components/seo";
import { Container } from "@/components/ui";
import {
  contactPageContent,
  getContactDeliveryConfig,
} from "@/config/contact";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
} from "@/lib/structured-data";
import { getAbsoluteUrl } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: contactPageContent.seo.title,
  description: contactPageContent.seo.description,
  path: "/contact",
  keywords: contactPageContent.seo.keywords,
});

export default function ContactPage() {
  const deliveryConfig = getContactDeliveryConfig();

  const structuredData = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ]),
    {
      "@context": "https://schema.org" as const,
      "@type": "ContactPage",
      name: contactPageContent.seo.title,
      description: contactPageContent.seo.description,
      url: getAbsoluteUrl("/contact"),
      inLanguage: siteConfig.language,
      mainEntity: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
    buildLocalBusinessSchema(),
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* Reference-Matched Split Blue Hero Contact Stage */}
      <section
        aria-labelledby="contact-hero-heading"
        className="bg-white py-6 sm:py-10 lg:py-12"
      >
        <Container>
          <div className="contact-hero-stage rounded-[28px] p-6 shadow-[0_24px_60px_-24px_rgba(15,37,71,0.38)] sm:p-10 lg:p-14">
            {/* Subtle Architectural Backdrop Photo under GENZ Blue Scrim */}
            <Image
              src="/images/homepage/division-software.webp"
              alt=""
              aria-hidden="true"
              fill
              priority
              sizes="(max-width: 1440px) 100vw, 1336px"
              className="pointer-events-none object-cover object-center opacity-35"
            />
            <div aria-hidden="true" className="contact-hero-scrim" />

            <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
              {/* Left Column: Hero Headline & Clean 2x2 Contact Details */}
              <div className="flex flex-col justify-between lg:col-span-6 lg:py-3">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-white/80 uppercase">
                    {contactPageContent.hero.eyebrow}
                  </p>

                  <h1
                    id="contact-hero-heading"
                    className="mt-3 font-heading text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[52px]"
                  >
                    {contactPageContent.hero.h1Line1}
                    <br />
                    {contactPageContent.hero.h1Line2}
                  </h1>

                  <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/88 sm:text-base">
                    {contactPageContent.hero.description}
                  </p>
                </div>

                {/* Clean 2x2 Editorial Contact Info Grid (Zero Boxed/Colored Icons) */}
                <address className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 not-italic sm:grid-cols-2 lg:mt-16">
                  {/* Location & Hours */}
                  <div className="space-y-2.5">
                    <h2 className="font-heading text-lg font-medium text-white">
                      Location
                    </h2>
                    <div className="space-y-1 text-sm leading-relaxed text-white/82">
                      <p className="font-medium text-white/95">
                        {siteConfig.name}
                      </p>
                      <p>{siteConfig.address.streetAddress}</p>
                      <p>{siteConfig.address.countryName}</p>
                    </div>
                    <p className="pt-1 text-xs leading-relaxed text-white/75">
                      {siteConfig.contact.businessHours}
                      <br />
                      {siteConfig.contact.businessHoursTimezone}
                    </p>
                  </div>

                  {/* Social & Messaging */}
                  <div className="space-y-2.5">
                    <h2 className="font-heading text-lg font-medium text-white">
                      Social Media
                    </h2>
                    <ul className="space-y-2 text-sm text-white/82">
                      {siteConfig.socialLinks.map((social) => (
                        <li key={social.platform}>
                          <a
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block transition-enterprise hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                          >
                            {social.label}
                          </a>
                        </li>
                      ))}
                      <li>
                        <a
                          href={siteConfig.contact.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block transition-enterprise hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                        >
                          WhatsApp
                        </a>
                      </li>
                    </ul>
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <h2 className="font-heading text-lg font-medium text-white">
                      Email
                    </h2>
                    <a
                      href={siteConfig.contact.emailHref}
                      className="inline-block break-all text-sm text-white/85 transition-enterprise hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>

                  {/* Contact Phone */}
                  <div className="space-y-1.5">
                    <h2 className="font-heading text-lg font-medium text-white">
                      Contact
                    </h2>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="inline-block text-sm text-white/85 transition-enterprise hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </address>
              </div>

              {/* Right Column: Floating White Form Card */}
              <div className="lg:col-span-6">
                <ProjectInquiryForm deliveryConfig={deliveryConfig} />
              </div>
            </div>
          </div>

          {/* Office Location — Google Maps Box */}
          <div
            aria-labelledby="contact-map-heading"
            className="relative mt-6 overflow-hidden rounded-[24px] border border-[#DCE8F8] bg-[#EEF5FF] shadow-[0_18px_48px_-22px_rgba(15,37,71,0.16)] sm:mt-8"
          >
            {/* Floating White Location Card (Stacks cleanly on mobile, overlays top-left on tablet/desktop) */}
            <div className="border-b border-[#DCE8F8] bg-white/95 p-5 backdrop-blur-sm sm:absolute sm:top-5 sm:left-5 sm:z-10 sm:max-w-xs sm:rounded-2xl sm:border sm:shadow-[0_14px_34px_-14px_rgba(15,37,71,0.22)]">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-[#0F2547]"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <h2
                    id="contact-map-heading"
                    className="text-sm font-semibold text-[#0F2547]"
                  >
                    {siteConfig.name}
                  </h2>
                  <p className="text-xs leading-relaxed text-[#526071]">
                    {siteConfig.address.formatted}
                  </p>
                  <p className="text-[11px] text-[#64748B]">
                    {siteConfig.contact.businessHours} ({siteConfig.contact.businessHoursTimezone})
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address.formatted)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1668B8] transition-enterprise hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <iframe
              title={`${siteConfig.name} office location on Google Maps`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(siteConfig.address.formatted)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[340px] w-full border-0 sm:h-[400px] lg:h-[440px]"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
