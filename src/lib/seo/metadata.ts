import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getAbsoluteUrl, normalizePath } from "@/lib/utils";
import type { PageMetadataInput } from "@/types";

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.legalName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage.url,
        width: siteConfig.ogImage.width,
        height: siteConfig.ogImage.height,
        alt: siteConfig.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [siteConfig.ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export function createPageMetadata(input: PageMetadataInput): Metadata {
  const canonicalPath = normalizePath(input.path);
  const absoluteUrl = getAbsoluteUrl(canonicalPath);
  const openGraphType = input.openGraphType ?? "website";
  const imageObj = input.openGraphImage
    ? {
        url: getAbsoluteUrl(input.openGraphImage.url),
        width: input.openGraphImage.width ?? 1200,
        height: input.openGraphImage.height ?? 630,
        alt: input.openGraphImage.alt,
      }
    : {
        url: getAbsoluteUrl(siteConfig.ogImage.url),
        width: siteConfig.ogImage.width,
        height: siteConfig.ogImage.height,
        alt: siteConfig.ogImage.alt,
      };

  return {
    title: input.title,
    description: input.description,
    keywords: input.keywords ? [...input.keywords] : undefined,
    authors: input.authors
      ? input.authors.map((name) => ({ name }))
      : undefined,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: openGraphType,
      locale: siteConfig.locale,
      url: absoluteUrl,
      siteName: siteConfig.name,
      title: `${input.title} | ${siteConfig.name}`,
      description: input.description,
      images: [imageObj],
      ...(openGraphType === "article"
        ? {
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime,
            authors: input.authors ? [...input.authors] : undefined,
            section: input.section,
            tags: input.tags ? [...input.tags] : undefined,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${input.title} | ${siteConfig.name}`,
      description: input.description,
      images: [imageObj.url],
    },
    robots: input.noIndex
      ? {
          index: false,
          follow: true,
        }
      : undefined,
  };
}
