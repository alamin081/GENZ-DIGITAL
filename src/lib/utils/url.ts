import { siteConfig } from "@/config/site";

export function normalizePath(path: string): string {
  if (!path || path === "/") {
    return "/";
  }

  const withLeadingSlash = path.startsWith("/") ? path : `/${path}`;
  return withLeadingSlash.replace(/\/+$/, "");
}

export function getAbsoluteUrl(path: string = "/"): string {
  const normalized = normalizePath(path);
  return normalized === "/"
    ? siteConfig.url
    : `${siteConfig.url}${normalized}`;
}
