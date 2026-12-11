import { approvedCompanyCapabilities } from "@/config/capabilities";
import type { ServiceLandingPageContent } from "@/components/services/landing";

export const webDevelopmentContent: ServiceLandingPageContent = {
  slug: "web-development",
  canonicalPath: "/services/web-development",
  divisionSlug: "software-engineering",
  divisionTitle: "Software Engineering",
  breadcrumbLabel: "Web Development",
  seo: {
    title: "Enterprise Web Development, Web Applications & Business Portals",
    description:
      "GENZ DIGITAL builds fast, SEO-engineered corporate websites, custom web applications, e-commerce platforms, business portals, and tailored web solutions using modern Next.js and React architecture.",
    keywords: [
      "web development company Bangladesh",
      "corporate website development Bangladesh",
      "custom web application development",
      "e-commerce platform development",
      "business portal development Next.js",
    ],
  },
  hero: {
    eyebrow: "Software Engineering Division • Web Platforms",
    h1: "High-Performance Corporate Websites, Web Applications & Business Portals.",
    subtitle:
      "We engineer responsive, search-optimized web experiences — from authoritative corporate web platforms and customer portals to scalable e-commerce storefronts and custom browser-based applications.",
    highlights: [
      "SEO-First Corporate Websites & Brand Platforms",
      "Interactive SaaS & Operational Web Applications",
      "Custom E-Commerce & Order Platforms",
      "Customer, Partner & Vendor Business Portals",
    ],
    visual: {
      src: "/images/solutions/solution-software-engineering.webp",
      alt: "GENZ DIGITAL modern web application and portal engineering visual",
      captionTitle: "Speed, Accessibility & Technical SEO",
      captionSubtitle: "Next.js App Router • Semantic HTML • Core Web Vitals Focus",
    },
  },
  introduction: {
    eyebrow: "Web Engineering Discipline",
    title:
      "A modern web platform is both your primary commercial storefront and a live operational channel.",
    paragraphs: [
      "Too many corporate sites and web portals suffer from bloated page builders, slow mobile rendering, fragile plugins, and poor search visibility. That technical debt quietly erodes buyer trust and conversion rates long before leadership notices.",
      "GENZ DIGITAL engineers web platforms as real software products. Using modern React and Next.js architecture, clean semantic markup, and disciplined backend APIs, we build corporate websites, e-commerce platforms, and authenticated business portals that load swiftly on every device and scale cleanly as content and traffic grow.",
    ],
    pillars: [
      {
        title: "Technical SEO Built Into the Code",
        description:
          "Server-rendered or statically generated pages, clean URL hierarchies, structured metadata, and Schema.org JSON-LD ensure search engines index every key page cleanly.",
      },
      {
        title: "Mobile-First UX & Accessibility",
        description:
          "Responsive grid discipline, keyboard navigation, readable typography, and accessible UI states deliver a refined experience across phones, tablets, and desktops.",
      },
      {
        title: "Security & Performance Without Bloat",
        description:
          "Minimal third-party dependencies, image and font optimization, and hardened HTTP headers protect both page speed and user trust.",
      },
    ],
  },
  problems: {
    eyebrow: "Web Platform Challenges Solved",
    title: "Eliminating Slow, Fragile & Low-Converting Web Experiences",
    description:
      "We replace plugin-heavy legacy sites and clunky web interfaces with clean, purpose-engineered web platforms.",
    items: [
      {
        number: "01",
        problem: "Sluggish Mobile Load Times & Weak Search Rankings",
        resolution:
          "Adopt Next.js static generation and server rendering, optimized AVIF/WebP imagery, and semantic HTML structure engineered for strong Core Web Vitals.",
      },
      {
        number: "02",
        problem: "Generic Templates That Undermine Enterprise Credibility",
        resolution:
          "Build cohesive, brand-aligned design systems and reusable UI component libraries that present complex B2B offerings with clarity and authority.",
      },
      {
        number: "03",
        problem: "E-Commerce & Catalog Platforms Struggling With Custom Rules",
        resolution:
          "Engineer custom e-commerce flows supporting tiered B2B/B2C pricing, dealer catalogs, inventory sync, and checkout integrations tailored to local and global markets.",
      },
      {
        number: "04",
        problem: "Customers & Partners Still Calling or Emailing for Status Updates",
        resolution:
          "Launch self-service business portals where clients, distributors, or vendors can view orders, download invoices, submit tickets, and manage accounts securely.",
      },
    ],
  },
  capabilities: {
    eyebrow: "Web Development Capabilities",
    title: "Five Core Web Engineering Practices",
    description:
      "From public-facing brand platforms to authenticated commercial portals, every layer is engineered for clarity and speed.",
    items: [
      {
        code: "WEB 01",
        title: "Corporate Websites",
        description:
          "Authoritative, SEO-focused corporate websites designed to communicate enterprise capabilities clearly and convert qualified inquiries.",
        highlights: [
          "Static Site Generation (SSG) & instant page navigation",
          "Structured service hierarchies, mega menus & schema markup",
          "Clean content separation for straightforward updates",
        ],
      },
      {
        code: "WEB 02",
        title: "Web Applications",
        description:
          "Interactive browser-based SaaS products, analytics dashboards, and internal tools built with strict TypeScript and clean API contracts.",
        highlights: [
          "Responsive React & Next.js application architecture",
          "Real-time operational views & structured form workflows",
          "Backed by PostgreSQL, Redis, and Node.js / Python / Go APIs",
        ],
      },
      {
        code: "WEB 03",
        title: "E-Commerce Platforms",
        description:
          "Fast, reliable B2C and B2B digital storefronts engineered around custom catalog structures, order workflows, and ERP/inventory synchronization.",
        highlights: [
          "Faceted product discovery & mobile-optimized checkout flows",
          "Custom B2B wholesale pricing & dealer order management",
          "API-ready integration with payment & inventory backends",
        ],
      },
      {
        code: "WEB 04",
        title: "Business Portals",
        description:
          "Secure customer, supplier, distributor, and employee portals centralizing documents, account status, service requests, and reporting.",
        highlights: [
          "Role-based portal views & authenticated document access",
          "Self-service request tracking & notification hooks",
          "Direct integration with core back-office databases",
        ],
      },
      {
        code: "WEB 05",
        title: "Custom Web Solutions",
        description:
          "Specialized web tools — including interactive calculators, booking platforms, digital directories, and multi-site web architectures.",
        highlights: [
          "Tailored UX engineered for high-intent user journeys",
          "Clean REST & GraphQL integrations with external platforms",
          "Hardened deployment for cloud or Vercel-class edge hosting",
        ],
      },
    ],
  },
  techStack: {
    eyebrow: "Approved Web Technology Stack",
    title: "Modern Frontend Speed Paired With Reliable Backend Engineering",
    description:
      "Every web project is built exclusively on technologies within GENZ DIGITAL's approved capability stack.",
    groups: [
      {
        category: "Frontend & Full-Stack Web",
        role: "Fast static/server rendering, strict type safety, and modular UI systems",
        technologies: ["TypeScript", "Next.js", "React"],
      },
      {
        category: "Backend Services & APIs",
        role: "Portal authentication, e-commerce order logic, and third-party web integrations",
        technologies: [
          "Node.js",
          "Python",
          "Go",
          "REST & GraphQL APIs",
          "Webhook & Event-Driven Integrations",
        ],
      },
      {
        category: "Data & Session Layer",
        role: "Reliable transactional catalogs, user accounts, and high-speed caching",
        technologies: [
          ...approvedCompanyCapabilities.softwareAndWeb.databasesAndCaching,
        ],
      },
      {
        category: "Hosting, Containers & Delivery",
        role: "Edge-ready web deployment, containerized portal workloads, and automated builds",
        technologies: [
          ...approvedCompanyCapabilities.softwareAndWeb.deliveryAndRuntime,
        ],
      },
    ],
  },
  process: {
    eyebrow: "Web Delivery Methodology",
    title: "From Information Architecture to Launch-Ready Performance",
    description:
      "A clear, reviewable workflow ensuring visual polish, SEO structure, and backend reliability progress in lockstep.",
    steps: [
      {
        step: "01",
        title: "Audience, SEO & Sitemap Planning",
        detail:
          "Define buyer journeys, URL hierarchy, target search intent, and portal user roles before wireframing begins.",
      },
      {
        step: "02",
        title: "Design System & UX Prototyping",
        detail:
          "Establish typography, brand tokens, responsive breakpoints, and component layouts tailored for mobile and desktop clarity.",
      },
      {
        step: "03",
        title: "Frontend & Component Engineering",
        detail:
          "Implement reusable Server Components, accessible interactive controls, and optimized media assets with clean semantic HTML.",
      },
      {
        step: "04",
        title: "Portal Logic & API Connectivity",
        detail:
          "Wire e-commerce flows, authentication, search/filtering, and backend integrations where required by the project scope.",
      },
      {
        step: "05",
        title: "Accessibility, SEO & Speed Verification",
        detail:
          "Audit heading hierarchy, canonical tags, structured data, responsive behavior across viewports, and production bundle performance.",
      },
      {
        step: "06",
        title: "Production Launch & Post-Launch Care",
        detail:
          "Deploy with security headers, clean redirects, and sitemap indexing — with ongoing technical support available under agreed terms.",
      },
    ],
  },
  industries: {
    eyebrow: "Web Use Cases Across Industries",
    title: "Built for Commercial Growth & Digital Service Delivery",
    description:
      "How organizations across sectors leverage modern corporate sites, storefronts, and portals.",
    useCases: [
      {
        industry: "B2B Technology & Industrial Firms",
        scenario:
          "Multi-division corporate websites with structured service catalogs, technical resource libraries, and consultation conversion paths.",
        outcomeFocus: "Organic search visibility & qualified B2B leads",
      },
      {
        industry: "Retail & Wholesale Distribution",
        scenario:
          "High-speed e-commerce platforms and B2B dealer ordering portals synchronized with live warehouse stock.",
        outcomeFocus: "Faster ordering & reduced manual sales overhead",
      },
      {
        industry: "Education & Training Institutions",
        scenario:
          "Accessible institutional websites paired with applicant, student, and faculty information portals.",
        outcomeFocus: "Clear public discovery & self-service access",
      },
      {
        industry: "Healthcare & Clinics",
        scenario:
          "Fast mobile-first patient information websites, department directories, and appointment request portals.",
        outcomeFocus: "Frictionless patient discovery on mobile devices",
      },
      {
        industry: "Commercial Real Estate & Smart Properties",
        scenario:
          "Property showcase platforms and tenant service portals integrating maintenance tickets and facility announcements.",
        outcomeFocus: "Premium brand positioning & tenant self-service",
      },
      {
        industry: "Startups & SaaS Ventures",
        scenario:
          "Conversion-engineered marketing sites coupled with scalable React and Next.js web application frontends.",
        outcomeFocus: "Rapid product launch on maintainable architecture",
      },
    ],
  },
  showcase: {
    eyebrow: "Project Showcase — Web Architecture Demonstrations",
    title: "Reference Web Platforms & Portals",
    description:
      "Sample architectural demonstrations illustrating GENZ DIGITAL's web engineering standards.",
    notice:
      "These showcase cards are clearly labeled sample demonstrations depicting representative web architectures. Approved client web projects will be published once authorized.",
    items: [
      {
        title: "B2B Dealer Catalog & Order Management Web Portal",
        domain: "Business Portal",
        summary:
          "A demonstration wholesale portal enabling regional distributors to browse SKU availability, place bulk orders with contract pricing, and download dispatch documentation.",
        keyComponents: [
          "Server-rendered catalog filtering with instant search response",
          "Account-scoped pricing tiers & order approval history",
          "PostgreSQL order ledger synced via REST API",
        ],
        tags: ["Next.js", "TypeScript", "PostgreSQL", "B2B Portal"],
      },
      {
        title: "High-Speed Multi-Category E-Commerce Storefront",
        domain: "E-Commerce Platform",
        summary:
          "A modern digital retail blueprint engineered for fast mobile browsing, structured SEO product metadata, cart persistence, and clean checkout workflows.",
        keyComponents: [
          "Optimized product imagery & static category landing pages",
          "Redis-backed cart & inventory reservation workflow",
          "Modular payment & logistics webhook integration layer",
        ],
        tags: ["Next.js", "React", "Node.js", "Redis"],
      },
      {
        title: "Enterprise Multi-Division Corporate Web Platform",
        domain: "Corporate Website",
        summary:
          "A search-optimized corporate architecture showcasing structured service taxonomies, accessible mega menus, technical case studies, and zero-bloat static performance.",
        keyComponents: [
          "App Router SSG with automated XML sitemap & JSON-LD",
          "Reusable design tokens & WCAG-aligned navigation controls",
          "Separated content layer for effortless page expansion",
        ],
        tags: ["Next.js", "TypeScript", "Technical SEO", "SSG"],
      },
    ],
  },
  faqs: {
    eyebrow: "Web Development FAQ",
    title: "Answers for Marketing, Product & IT Teams",
    description:
      "Clarity on SEO architecture, e-commerce flexibility, portals, and ongoing maintenance.",
    items: [
      {
        question:
          "How does your web development approach support SEO from day one?",
        answer:
          "We build with Next.js static generation and server rendering, semantic HTML landmarks, clean canonical URLs, unique page metadata, automated sitemaps, optimized images, and structured JSON-LD data rather than bolting SEO plugins on afterward.",
      },
      {
        question:
          "Can you build both our public corporate website and a logged-in customer or dealer portal?",
        answer:
          "Yes. We frequently architect a fast public-facing marketing and catalog layer alongside an authenticated business portal sharing one unified design system and backend API.",
      },
      {
        question:
          "Do you build custom e-commerce platforms for B2B wholesale as well as B2C retail?",
        answer:
          "Yes. We engineer custom storefronts and B2B ordering portals when businesses need custom pricing tiers, bulk order workflows, or direct integration with internal ERP and inventory systems.",
      },
      {
        question:
          "Will our website perform well on mobile networks and lower-powered smartphones?",
        answer:
          "Yes. Mobile-first responsive layouts, minimal client-side JavaScript, modern AVIF/WebP image optimization, and font preloading are standard across our web builds.",
      },
      {
        question:
          "Can our team easily add new pages or update content after launch?",
        answer:
          "We separate configuration, content structures, and reusable UI components cleanly so new service pages, articles, or catalog entries can be added safely without restructuring the site.",
      },
    ],
  },
  related: {
    eyebrow: "Related Engineering Services",
    title: "Pair Your Web Platform With Deeper Capabilities",
    description:
      "Connect your website or web portal to custom back-office software, mobile apps, analytics, or security testing.",
    refs: [
      {
        divisionSlug: "software-engineering",
        serviceSlug: "custom-software-development",
      },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "mobile-app-development",
      },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "api-system-integration",
      },
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "business-intelligence",
      },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "api-system-integration",
      },
      {
        divisionSlug: "data-center-infrastructure",
        serviceSlug: "cloud-infrastructure",
      },
    ],
  },
  cta: {
    eyebrow: "Web Platform Scoping",
    title: "Planning a Corporate Website, Web Application, or Business Portal?",
    description:
      "Talk with our web architects about performance, technical SEO, e-commerce workflows, or portal architecture for your organization.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore Software Engineering Division",
    secondaryHref: "/services/software-engineering",
  },
};
