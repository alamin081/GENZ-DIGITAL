import type { NavigationConfig } from "@/types";
import { servicesConfig } from "./services";

export const navigationConfig: NavigationConfig = {
  primary: [
    { title: "Home", href: "/", exact: true },
    { title: "About", href: "/about" },
    { title: "Services", href: "/services" },
    { title: "Industries", href: "/industries" },
    { title: "Portfolio", href: "/portfolio" },
    { title: "Case Studies", href: "/case-studies" },
    { title: "Blog", href: "/blog" },
    { title: "Contact", href: "/contact" },
  ],
  tabletQuickLinks: [
    { title: "Industries", href: "/industries" },
    { title: "Portfolio", href: "/portfolio" },
    { title: "Contact", href: "/contact" },
  ],
  cta: {
    title: "Get a Free Consultation",
    href: "/contact",
  },
  footer: {
    services: servicesConfig.map((service) => ({
      title: service.title,
      href: `/services/${service.slug}`,
    })),
    company: [
      { title: "Home", href: "/", exact: true },
      { title: "About GENZ DIGITAL", href: "/about" },
      { title: "All Technology Services", href: "/services" },
      { title: "Industries We Serve", href: "/industries" },
      { title: "Engineering Portfolio", href: "/portfolio" },
      { title: "Technical Case Studies", href: "/case-studies" },
      { title: "Engineering Blog", href: "/blog" },
      { title: "Contact & Consultation", href: "/contact" },
    ],
  },
  legal: [
    { title: "Privacy Policy", href: "/privacy-policy" },
    { title: "Terms and Conditions", href: "/terms" },
  ],
};
