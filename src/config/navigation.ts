import type { NavigationConfig } from "@/types";

export const navigationConfig: NavigationConfig = {
  primary: [
    { title: "Home", href: "/", exact: true },
    { title: "About", href: "/about" },
    { title: "Services", href: "/services" },
    { title: "Portfolio", href: "/portfolio" },
    { title: "Blog", href: "/blog" },
    { title: "Contact", href: "/contact" },
  ],
  tabletQuickLinks: [
    { title: "Portfolio", href: "/portfolio" },
    { title: "Blog", href: "/blog" },
    { title: "Contact", href: "/contact" },
  ],
  cta: {
    title: "Get a Free Consultation",
    href: "/contact",
  },
  footer: {
    services: [
      { title: "Software Engineering", href: "/services/software-engineering" },
      {
        title: "AI & Intelligent Automation",
        href: "/services/ai-intelligent-automation",
      },
      {
        title: "IT Infrastructure & Networking",
        href: "/services/it-infrastructure-networking",
      },
      {
        title: "Data Center & Infrastructure Solutions",
        href: "/services/data-center-infrastructure",
      },
      {
        title: "Physical Security & Surveillance",
        href: "/services/physical-security-surveillance",
      },
      {
        title: "IoT & Smart Systems",
        href: "/services/iot-smart-automation",
      },
    ],
    company: [
      { title: "Home", href: "/", exact: true },
      { title: "About GENZ DIGITAL", href: "/about" },
      { title: "All Technology Services", href: "/services" },
      { title: "Engineering Portfolio", href: "/portfolio" },
      { title: "Engineering Blog", href: "/blog" },
      { title: "Contact & Consultation", href: "/contact" },
    ],
  },
  legal: [
    { title: "Privacy Policy", href: "/privacy-policy" },
    { title: "Terms and Conditions", href: "/terms" },
  ],
};
