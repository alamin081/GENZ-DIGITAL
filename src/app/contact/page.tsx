import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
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
import { companyPhotographyContent } from "@/content/company-photography";
import { createPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
} from "@/lib/structured-data";
import { getAbsoluteUrl } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: contactPageContent.seo.title,
  description: contactPageContent.seo.description,
  path: "/contact",
  keywords: contactPageContent.seo.keywords,
});

const channelIconMap = {
  office: MapPin,
  email: Mail,
  phone: Phone,
  whatsapp: MessageCircle,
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
    buildLocalBusinessSchema(),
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
            <p className="text-eyebrow text-brand">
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

      {/* 3–11. Project Inquiry Form & Verified Direct Contact Channels */}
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

          {/* Verified Contact Information Sidebar */}
          <aside
            aria-labelledby="contact-details-heading"
            className="space-y-6 lg:col-span-4"
          >
            <Panel variant="subtle" className="space-y-5 p-6">
              <div className="space-y-2 border-b border-border pb-4">
                <Badge variant="brand">Official Channels</Badge>
                <h2
                  id="contact-details-heading"
                  className="text-lg font-semibold text-foreground"
                >
                  Direct Contact Details
                </h2>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Reach {siteConfig.name} directly by email, phone, or WhatsApp
                  during business hours.
                </p>
              </div>

              <ul className="space-y-4">
                {contactPageContent.directChannels.map((item) => {
                  const Icon = channelIconMap[item.id];
                  const isWhatsApp = item.id === "whatsapp";

                  return (
                    <li key={item.id} className="flex items-start gap-3">
                      <span
                        className={
                          isWhatsApp
                            ? "inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-card text-accent-emerald"
                            : "inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-card text-brand"
                        }
                      >
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.external ? "_blank" : undefined}
                            rel={
                              item.external ? "noopener noreferrer" : undefined
                            }
                            className="inline-flex items-center gap-1.5 break-all text-sm font-medium text-brand hover:underline"
                          >
                            <span>{item.value}</span>
                            {item.external ? (
                              <ExternalLink
                                className="size-3 shrink-0"
                                aria-hidden="true"
                              />
                            ) : null}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-foreground">
                            {item.value}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground">
                          {item.sublabel}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="border-t border-border pt-4">
                <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                  <Globe className="size-4 text-brand" aria-hidden="true" />
                  <span>Official Social Profile</span>
                </div>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {siteConfig.socialLinks.map((social) => (
                    <li key={social.platform}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-enterprise hover:border-brand/50 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span>{social.label}</span>
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Panel>

            <Panel variant="default" className="space-y-4 p-6">
              <div className="flex items-center gap-3.5">
                {companyPhotographyContent.executive.photo ? (
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-lg border border-border bg-surface-dark">
                    <Image
                      src={companyPhotographyContent.executive.photo.src}
                      alt={companyPhotographyContent.executive.photo.alt}
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : null}
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-brand">
                    Executive Leadership
                  </p>
                  <p className="truncate text-sm font-semibold text-foreground">
                    {companyPhotographyContent.executive.name}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {companyPhotographyContent.executive.designation}
                  </p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Meet GENZ DIGITAL&apos;s leadership, team structure, and
                Bangladesh operating base before your consultation.
              </p>
              <ActionLink href="/about#about-executive-heading" withArrow size="sm">
                View leadership &amp; workspace
              </ActionLink>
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
