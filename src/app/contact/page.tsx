import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  Globe,
  Info,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { ProjectInquiryForm } from "@/components/contact";
import { FaqAccordion } from "@/components/sections/home/faq-accordion";
import { JsonLd } from "@/components/seo";
import {
  ActionLink,
  Badge,
  Panel,
  Section,
  SectionHeader,
} from "@/components/ui";
import {
  contactPageContent,
  getContactDeliveryConfig,
} from "@/config/contact";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/lib/structured-data";
import { getAbsoluteUrl } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: contactPageContent.seo.title,
  description: contactPageContent.seo.description,
  path: "/contact",
  keywords: contactPageContent.seo.keywords,
});

const placeholderIconMap = {
  office: MapPin,
  email: Mail,
  phone: Phone,
  hours: Clock,
} as const;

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
    buildFaqSchema(contactPageContent.faqs),
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* 1. Contact Hero */}
      <Section
        surface="dark"
        pattern="grid-radial"
        spacing="default"
        bordered="bottom"
        aria-labelledby="contact-hero-heading"
      >
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-surface-dark-muted"
        >
          <Link
            href="/"
            className="transition-enterprise hover:text-surface-dark-foreground"
          >
            Home
          </Link>
          <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
          <span className="text-surface-dark-foreground" aria-current="page">
            Contact
          </span>
        </nav>

        <div className="max-w-3xl">
          <div className="mb-5">
            <Badge variant="dark-tech">{contactPageContent.hero.eyebrow}</Badge>
          </div>
          <h1
            id="contact-hero-heading"
            className="text-balance text-3xl font-semibold tracking-tight text-surface-dark-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]"
          >
            {contactPageContent.hero.h1}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-surface-dark-muted sm:text-lg">
            {contactPageContent.hero.description}
          </p>
        </div>
      </Section>

      {/* 2. Short Company Introduction */}
      <Section
        surface="subtle"
        spacing="compact"
        bordered="bottom"
        aria-labelledby="contact-company-intro-heading"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-2.5 lg:col-span-7">
            <p className="eyebrow-label">
              {contactPageContent.companyIntro.eyebrow}
            </p>
            <h2
              id="contact-company-intro-heading"
              className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
            >
              {contactPageContent.companyIntro.title}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {contactPageContent.companyIntro.description}
            </p>
          </div>

          <ul className="space-y-2.5 lg:col-span-5">
            {contactPageContent.companyIntro.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-md border border-border bg-card p-3.5 text-xs leading-relaxed text-foreground/90"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-accent-emerald"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 3–11. Project Inquiry Form & Editable Contact Placeholders */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-label="Project inquiry form and contact details"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Inquiry Form */}
          <div className="lg:col-span-8">
            <ProjectInquiryForm deliveryConfig={deliveryConfig} />
          </div>

          {/* Contact Information Placeholders Sidebar */}
          <aside
            aria-labelledby="contact-details-heading"
            className="space-y-6 lg:col-span-4"
          >
            <Panel variant="subtle" className="space-y-5 p-6">
              <div className="space-y-2 border-b border-border pb-4">
                <Badge variant="tech">Editable Placeholders</Badge>
                <h2
                  id="contact-details-heading"
                  className="text-lg font-semibold text-foreground"
                >
                  Direct Contact Details
                </h2>
                <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                  <Info
                    aria-hidden="true"
                    className="mt-0.5 size-3.5 shrink-0 text-brand"
                  />
                  <span>
                    Official contact details are shown as editable placeholders
                    until finalized and published by GENZ DIGITAL.
                  </span>
                </p>
              </div>

              <ul className="space-y-4">
                {contactPageContent.contactPlaceholders.map((item) => {
                  const Icon = placeholderIconMap[item.id];
                  const isConfiguredEmail =
                    item.id === "email" && deliveryConfig.mailtoAddress;

                  return (
                    <li key={item.id} className="flex items-start gap-3">
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-card text-brand">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <div className="space-y-0.5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                          {item.label}
                        </p>
                        <p className="text-sm font-medium text-foreground">
                          {isConfiguredEmail ? (
                            <a
                              href={`mailto:${deliveryConfig.mailtoAddress}`}
                              className="text-brand hover:underline"
                            >
                              {deliveryConfig.mailtoAddress}
                            </a>
                          ) : (
                            <span className="italic text-muted-foreground">
                              {item.value}
                            </span>
                          )}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="border-t border-border pt-4">
                <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                  <Globe className="size-4 text-brand" aria-hidden="true" />
                  <span>Social Channels (Placeholders)</span>
                </div>
                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                  {siteConfig.socialPlaceholders.map((social) => (
                    <li key={social.platform}>
                      <Badge variant="outline">
                        {social.label} — {social.statusLabel}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </Panel>

            <Panel variant="default" className="space-y-3 p-6">
              <h3 className="text-sm font-semibold text-foreground">
                Helpful Resources Before Your Call
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <ActionLink href="/services" withArrow size="sm">
                    Browse all 6 service divisions
                  </ActionLink>
                </li>
                <li>
                  <ActionLink href="/industries" withArrow size="sm">
                    Explore industry-specific solutions
                  </ActionLink>
                </li>
                <li>
                  <ActionLink href="/case-studies" withArrow size="sm">
                    Review technical architecture case studies
                  </ActionLink>
                </li>
              </ul>
            </Panel>
          </aside>
        </div>
      </Section>

      {/* 12. Frequently Asked Questions */}
      <Section
        surface="subtle"
        spacing="default"
        aria-labelledby="contact-faq-heading"
      >
        <div className="mx-auto max-w-4xl">
          <SectionHeader
            eyebrow="Consultation FAQ"
            title="Frequently Asked Questions Before Reaching Out"
            description="Straightforward answers on engagement scope, NDA availability, Bangladesh on-site work, and static form delivery."
            titleId="contact-faq-heading"
            className="mb-10"
          />

          <FaqAccordion items={contactPageContent.faqs} />
        </div>
      </Section>
    </>
  );
}
