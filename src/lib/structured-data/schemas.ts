import { siteConfig } from "@/config/site";
import { getAbsoluteUrl } from "@/lib/utils";
import type { BreadcrumbItem, ServiceDefinition } from "@/types";

export interface JsonLdDocument {
  readonly "@context": "https://schema.org";
  readonly "@type": string;
  readonly [key: string]: unknown;
}

/**
 * Builds the primary Organization JSON-LD entity per Google Search Central.
 * LocalBusiness is intentionally omitted until a verified physical street
 * address and operating hours are published (never fabricate an address).
 */
export function buildOrganizationSchema(): JsonLdDocument {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: getAbsoluteUrl("/images/brand/genz-digital-logo.png"),
    },
    description: siteConfig.description,
    areaServed: [
      {
        "@type": "Country",
        name: siteConfig.address.countryName,
      },
      {
        "@type": "Place",
        name: "International",
      },
    ],
    knowsAbout: [
      "Software Engineering",
      "Artificial Intelligence & Intelligent Automation",
      "Computer Vision & Video Analytics",
      "IT Infrastructure & Data Center Solutions",
      "Physical Security, CCTV & Access Control",
      "IoT & Smart Automation",
      "Cybersecurity & IT Consultancy",
    ],
  };
}

export function buildWebSiteSchema(): JsonLdDocument {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function buildServiceSchema(service: ServiceDefinition): JsonLdDocument {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    serviceType: service.category,
    url: getAbsoluteUrl(`/services/${service.slug}`),
    provider: {
      "@id": `${siteConfig.url}/#organization`,
    },
    areaServed: {
      "@type": "Country",
      name: siteConfig.address.countryName,
    },
  };
}

export function buildBreadcrumbSchema(
  items: readonly BreadcrumbItem[],
): JsonLdDocument {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: getAbsoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema(
  items: ReadonlyArray<{ readonly question: string; readonly answer: string }>,
): JsonLdDocument {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildServiceCatalogSchema(
  divisions: ReadonlyArray<{
    readonly title: string;
    readonly slug: string;
    readonly summary: string;
    readonly services: ReadonlyArray<{
      readonly title: string;
      readonly shortSummary: string;
      readonly href: string;
    }>;
  }>,
): JsonLdDocument {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${siteConfig.name} Technology Engineering Services`,
    url: getAbsoluteUrl("/services"),
    description:
      "Complete catalog of GENZ DIGITAL's six business divisions and thirty-eight specialized engineering services.",
    mainEntity: {
      "@type": "OfferCatalog",
      name: "GENZ DIGITAL Service Divisions",
      itemListElement: divisions.map((division) => ({
        "@type": "OfferCatalog",
        name: division.title,
        url: getAbsoluteUrl(`/services/${division.slug}`),
        description: division.summary,
        itemListElement: division.services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.shortSummary,
            url: getAbsoluteUrl(service.href),
          },
        })),
      })),
    },
  };
}
