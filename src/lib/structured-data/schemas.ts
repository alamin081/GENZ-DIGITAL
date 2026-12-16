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
 * Only verified contact, leadership, address, and social profile data from
 * `siteConfig` are emitted. Unverified future founding dates or ratings are omitted.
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
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneE164,
    founder: {
      "@type": "Person",
      name: siteConfig.companyProfile.founderName,
      jobTitle: siteConfig.companyProfile.founderDesignation,
      image: getAbsoluteUrl("/images/team/md-al-amin-founder-ceo.jpg"),
    },
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      value: siteConfig.companyProfile.teamSize,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressCountry: siteConfig.address.countryCode,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.contact.phoneE164,
        email: siteConfig.contact.email,
        contactType: "customer service",
        areaServed: [siteConfig.address.countryCode, "Worldwide"],
        availableLanguage: ["en", "bn"],
      },
    ],
    sameAs: siteConfig.socialLinks.map((social) => social.href),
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
      "IT Infrastructure & Networking",
      "Data Center & Infrastructure Solutions",
      "Physical Security & Surveillance",
      "IoT & Smart Systems",
    ],
  };
}

/**
 * Builds a factual LocalBusiness (ProfessionalService) JSON-LD entity using
 * strictly verified address, phone, email, and social link fields.
 * Opening days of week, geo coordinates, and ratings are omitted because they
 * have not been verified.
 */
export function buildLocalBusinessSchema(): JsonLdDocument {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#local-business`,
    name: siteConfig.name,
    url: siteConfig.url,
    image: getAbsoluteUrl(siteConfig.ogImage.url),
    logo: getAbsoluteUrl("/images/brand/genz-digital-logo.png"),
    description: siteConfig.description,
    telephone: siteConfig.contact.phoneE164,
    email: siteConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressCountry: siteConfig.address.countryCode,
    },
    sameAs: siteConfig.socialLinks.map((social) => social.href),
    parentOrganization: {
      "@id": `${siteConfig.url}/#organization`,
    },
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
  const totalServices = divisions.reduce(
    (sum, division) => sum + division.services.length,
    0,
  );

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${siteConfig.name} Technology Engineering Services`,
    url: getAbsoluteUrl("/services"),
    description: `Complete catalog of GENZ DIGITAL's ${divisions.length} core solution divisions and ${totalServices} specialized engineering services.`,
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
