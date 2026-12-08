import type { NavigationConfig } from "@/types";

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
    services: [
      { title: "Software Engineering", href: "/services/software-engineering" },
      {
        title: "AI & Intelligent Automation",
        href: "/services/ai-intelligent-automation",
      },
      {
        title: "IT Infrastructure & Data Center",
        href: "/services/it-infrastructure-data-center",
      },
      {
        title: "Physical Security & Intelligent Surveillance",
        href: "/services/physical-security-surveillance",
      },
      {
        title: "IoT & Smart Automation",
        href: "/services/iot-smart-automation",
      },
      {
        title: "Cybersecurity & IT Consultancy",
        href: "/services/cybersecurity-it-consultancy",
      },
    ],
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
