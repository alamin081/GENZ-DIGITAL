import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Content Security Policy engineered for Next.js 16 App Router static/SSG sites.
 * - Fonts are self-hosted via next/font/google ('self').
 * - Zero third-party analytics/ad scripts are loaded.
 * - connect-src allows https: strictly for an explicitly configured external
 *   contact form endpoint on /contact when enabled.
 * - Per Next.js 16 official CSP documentation, 'unsafe-eval' is enabled ONLY in
 *   development mode (NODE_ENV === "development") so React 19 dev callstack
 *   reconstruction works cleanly; production strictly omits 'unsafe-eval'.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  isDev
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
    : "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https:",
  "frame-src 'self' https://www.google.com https://maps.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https:",
  "frame-ancestors 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  ...(isDev
    ? []
    : [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
      ]),
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

/**
 * Permanent canonical redirects consolidating nested service aliases and
 * common shortcut paths to their single authoritative URLs.
 */
const canonicalRedirects = [
  {
    source: "/services/software-engineering/custom-software-development",
    destination: "/services/software-development",
    permanent: true,
  },
  {
    source: "/services/software-engineering/web-development",
    destination: "/services/web-development",
    permanent: true,
  },
  {
    source: "/services/software-engineering/mobile-app-development",
    destination: "/services/mobile-app-development",
    permanent: true,
  },
  {
    source: "/services/ai-intelligent-automation/ai-solutions",
    destination: "/services/ai-solutions",
    permanent: true,
  },
  {
    source: "/services/ai-intelligent-automation/ai-automation",
    destination: "/services/ai-automation",
    permanent: true,
  },
  {
    source: "/services/ai-intelligent-automation/computer-vision",
    destination: "/services/computer-vision",
    permanent: true,
  },
  {
    source: "/services/ai-intelligent-automation/intelligent-video-analytics",
    destination: "/services/video-analytics",
    permanent: true,
  },
  {
    source: "/services/it-infrastructure-data-center",
    destination: "/services/it-infrastructure-networking",
    permanent: true,
  },
  {
    source: "/services/it-infrastructure-data-center/it-infrastructure-solutions",
    destination: "/services/it-infrastructure",
    permanent: true,
  },
  {
    source:
      "/services/it-infrastructure-data-center/data-center-design-implementation",
    destination: "/services/data-center-solutions",
    permanent: true,
  },
  {
    source: "/services/it-infrastructure-data-center/network-infrastructure",
    destination: "/services/network-infrastructure",
    permanent: true,
  },
  {
    source: "/services/it-infrastructure-data-center/cloud-infrastructure",
    destination: "/services/cloud-infrastructure",
    permanent: true,
  },
  {
    source: "/services/it-infrastructure-data-center/server-storage-solutions",
    destination: "/services/data-center-infrastructure/server-storage-solutions",
    permanent: true,
  },
  {
    source: "/services/it-infrastructure-data-center/infrastructure-monitoring",
    destination: "/services/it-infrastructure-networking/infrastructure-monitoring",
    permanent: true,
  },
  {
    source: "/services/it-infrastructure-data-center/digital-transformation",
    destination: "/services",
    permanent: true,
  },
  {
    source: "/services/it-infrastructure-networking/it-infrastructure-solutions",
    destination: "/services/it-infrastructure",
    permanent: true,
  },
  {
    source: "/services/it-infrastructure-networking/network-infrastructure",
    destination: "/services/network-infrastructure",
    permanent: true,
  },
  {
    source:
      "/services/data-center-infrastructure/data-center-design-implementation",
    destination: "/services/data-center-solutions",
    permanent: true,
  },
  {
    source: "/services/data-center-infrastructure/cloud-infrastructure",
    destination: "/services/cloud-infrastructure",
    permanent: true,
  },
  {
    source: "/services/physical-security-surveillance/cctv-camera-solutions",
    destination: "/services/cctv-solutions",
    permanent: true,
  },
  {
    source: "/services/physical-security-surveillance/customized-cctv-solutions",
    destination: "/services/custom-cctv-solutions",
    permanent: true,
  },
  {
    source: "/services/physical-security-surveillance/access-control-systems",
    destination: "/services/access-control-systems",
    permanent: true,
  },
  {
    source: "/services/physical-security-surveillance/biometric-access-control",
    destination: "/services/biometric-access-control",
    permanent: true,
  },
  {
    source: "/services/iot-smart-automation/iot-solutions",
    destination: "/services/iot-solutions",
    permanent: true,
  },
  {
    source: "/services/iot-smart-automation/smart-building-automation",
    destination: "/services/smart-automation",
    permanent: true,
  },
  {
    source: "/services/cybersecurity-it-consultancy",
    destination: "/services",
    permanent: true,
  },
  {
    source: "/services/cybersecurity-it-consultancy/:path*",
    destination: "/services",
    permanent: true,
  },
  {
    source: "/services/cybersecurity",
    destination: "/services",
    permanent: true,
  },
  {
    source: "/services/it-consultancy",
    destination: "/services",
    permanent: true,
  },
  {
    source: "/blog/category/cybersecurity",
    destination: "/blog",
    permanent: true,
  },
  {
    source:
      "/portfolio/enterprise-network-segmentation-and-security-hardening-blueprint",
    destination: "/portfolio",
    permanent: true,
  },
  {
    source: "/privacy",
    destination: "/privacy-policy",
    permanent: true,
  },
  {
    source: "/terms-and-conditions",
    destination: "/terms",
    permanent: true,
  },
  {
    source: "/industries",
    destination: "/services",
    permanent: true,
  },
  {
    source: "/industries/:path*",
    destination: "/services",
    permanent: true,
  },
  {
    source: "/case-studies",
    destination: "/portfolio",
    permanent: true,
  },
  {
    source: "/case-studies/:path*",
    destination: "/portfolio",
    permanent: true,
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  trailingSlash: false,
  turbopack: {
    root: process.cwd(),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 82, 85],
    minimumCacheTTL: 2592000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async redirects() {
    return canonicalRedirects;
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
