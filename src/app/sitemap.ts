import type { MetadataRoute } from "next";
import { servicesConfig } from "@/config/services";
import { getAllArticles } from "@/content/articles";
import { getAllBlogCategorySlugs } from "@/content/blog/categories";
import { getAllProjects } from "@/content/projects";
import { getAllIndividualServices } from "@/content/services";
import { getAbsoluteUrl } from "@/lib/utils";

const STATIC_ROUTES: ReadonlyArray<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services", changeFrequency: "weekly", priority: 0.9 },
  { path: "/portfolio", changeFrequency: "weekly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: getAbsoluteUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const serviceEntries: MetadataRoute.Sitemap = servicesConfig.map(
    (service) => ({
      url: getAbsoluteUrl(`/services/${service.slug}`),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    }),
  );

  const individualServiceEntries: MetadataRoute.Sitemap =
    getAllIndividualServices().map((service) => ({
      url: getAbsoluteUrl(service.href),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    }));

  const projectEntries: MetadataRoute.Sitemap = getAllProjects().map(
    (project) => ({
      url: getAbsoluteUrl(`/portfolio/${project.slug}`),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  const articleEntries: MetadataRoute.Sitemap = getAllArticles().map(
    (article) => ({
      url: getAbsoluteUrl(`/blog/${article.slug}`),
      lastModified: new Date(article.updatedAt ?? article.publishedAt),
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  const blogCategoryEntries: MetadataRoute.Sitemap =
    getAllBlogCategorySlugs().map((categorySlug) => ({
      url: getAbsoluteUrl(`/blog/category/${categorySlug}`),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.65,
    }));

  const combinedEntries: MetadataRoute.Sitemap = [
    ...staticEntries,
    ...serviceEntries,
    ...individualServiceEntries,
    ...projectEntries,
    ...articleEntries,
    ...blogCategoryEntries,
  ];

  const seenUrls = new Set<string>();
  return combinedEntries.filter((entry) => {
    if (seenUrls.has(entry.url)) {
      return false;
    }
    seenUrls.add(entry.url);
    return true;
  });
}
