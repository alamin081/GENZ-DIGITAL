import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Standard robots.txt following Google Search Central guidance.
 * Non-indexable pages (such as /design-system) use `<meta name="robots" content="noindex">`
 * rather than robots.txt Disallow so crawlers can read the noindex directive cleanly.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
