import type { MetadataRoute } from "next";
import { servicesConfig } from "@/config/services";
import { getAllArticles } from "@/content/articles";
import { getAllBlogCategorySlugs } from "@/content/blog/categories";
import { getAllIndustries } from "@/content/industries";
import { getAllCaseStudies, getAllProjects } from "@/content/projects";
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
  { path: "/industries", changeFrequency: "monthly", priority: 0.8 },
  { path: "/portfolio", changeFrequency: "weekly", priority: 0.8 },
  { path: "/case-studies", changeFrequency: "weekly", priority: 0.8 },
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

  const industryEntries: MetadataRoute.Sitemap = getAllIndustries().map(
    (industry) => ({
      url: getAbsoluteUrl(industry.canonicalPath),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    }),
  );

  const projectEntries: MetadataRoute.Sitemap = getAllProjects().map(
    (project) => ({
      url: getAbsoluteUrl(`/portfolio/${project.slug}`),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  const caseStudyEntries: MetadataRoute.Sitemap = getAllCaseStudies().map(
    (study) => ({
      url: getAbsoluteUrl(`/case-studies/${study.slug}`),
      lastModified: new Date(study.publishedAt),
      changeFrequency: "monthly",
      priority: 0.75,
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

  return [
    ...staticEntries,
    ...serviceEntries,
    ...individualServiceEntries,
    ...industryEntries,
    ...projectEntries,
    ...caseStudyEntries,
    ...articleEntries,
    ...blogCategoryEntries,
  ];
}
