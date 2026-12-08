# GENZ DIGITAL — Corporate Website & Engineering Platform

[![Next.js](https://img.shields.io/badge/Next.js-16.5.0-000000?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.1-149ECA?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.5-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Rendering](https://img.shields.io/badge/Rendering-100%25_Static_%2F_SSG-006B35)](#10-system-architecture)
[![Hosting](https://img.shields.io/badge/Hosting-Vercel_Ready-000000?logo=vercel)](https://vercel.com/)

> **Engineering Resilient Digital & Physical Systems.**
> Official static/SSG corporate website and engineering showcase for **GENZ DIGITAL**, a Bangladesh-based IT, software development, AI, infrastructure, physical security, IoT, and cybersecurity technology engineering company.

---

## Table of Contents

- [1. Project Title & Overview](#1-project-title--overview)
- [2. Company Introduction](#2-company-introduction)
- [3. About GENZ DIGITAL](#3-about-genz-digital)
- [4. Vision & Mission](#4-vision--mission)
- [5. Company Objectives](#5-company-objectives)
- [6. Core Services](#6-core-services)
- [7. Brand Identity](#7-brand-identity)
- [8. Website Overview](#8-website-overview)
- [9. Technology Stack](#9-technology-stack)
- [10. System Architecture](#10-system-architecture)
- [11. Project Folder Structure](#11-project-folder-structure)
- [12. Website Pages & Routes](#12-website-pages--routes)
- [13. Component Documentation](#13-component-documentation)
- [14. Design System](#14-design-system)
- [15. SEO Implementation](#15-seo-implementation)
- [16. Performance Optimization](#16-performance-optimization)
- [17. Security Overview](#17-security-overview)
- [18. Accessibility](#18-accessibility)
- [19. Installation Guide](#19-installation-guide)
- [20. Development Guide](#20-development-guide)
- [21. Build & Deployment](#21-build--deployment)
- [22. Environment Variables](#22-environment-variables)
- [23. Project Configuration](#23-project-configuration)
- [24. Future Roadmap](#24-future-roadmap)
- [25. Known Limitations](#25-known-limitations)
- [26. Contribution Guidelines](#26-contribution-guidelines)
- [27. License Information](#27-license-information)

---

## 1. Project Title & Overview

**Project Name:** `genz-digital` (`v0.1.0`)
**Repository Purpose:** Production corporate web platform for **GENZ DIGITAL**, built with the Next.js App Router (`16.5.0`), React `19`, strict TypeScript `5.9`, Tailwind CSS `4`, and a zero-database local TypeScript + `.mdx` content architecture.

This document separates **Company Profile & Business Positioning** (Sections 2–7) from **Verified Technical Documentation of the Implemented Codebase** (Sections 8–27). Where a business capability is part of company plans but not yet published as a standalone website service route, or where corporate profile fields await official details, it is explicitly labeled.

---

## 2. Company Introduction

| Attribute | Details |
| --- | --- |
| **Company Name** | GENZ DIGITAL |
| **Company Type** | IT, Software Development & Digital Technology Solution Company |
| **Primary Market** | Bangladesh (on-site physical infrastructure, security, IoT & full-stack software delivery) |
| **Secondary Market** | International customers (remote software engineering, AI automation, cloud & IT consultancy) |
| **Official Tagline** | *Engineering Resilient Digital & Physical Systems* |
| **Editable Corporate Fields** | Founding year, team headcount, verified street address(es), leadership bios, trade registration, and official contact channels are maintained as editable placeholders in `src/config/site.ts` and `src/content/about/index.ts` until finalized. |

**GENZ DIGITAL** operates as a multidisciplinary technology engineering partner serving startups, SMEs, enterprises, manufacturing plants, healthcare campuses, educational institutions, retail chains, financial organizations, public institutions, and international clients.

---

## 3. About GENZ DIGITAL

Modern organizations rarely fail because of a single isolated tool; they fail because business software, AI workflows, network backbones, server rooms, surveillance systems, and building sensors are procured from disconnected contractors who do not share one architectural standard.

GENZ DIGITAL bridges that divide inside a single engineering organization:

- **Unified Digital & Physical Engineering:** Software developers, applied AI specialists, network and data center architects, physical security integrators, IoT engineers, and cybersecurity advisors work under shared architecture, security, and documentation standards.
- **Open Standards & Client Ownership:** Standardization on TypeScript, Next.js, Node.js, Python, Go, PostgreSQL, Linux, ONVIF, Modbus, BACnet, and MQTT avoids unnecessary vendor lock-in.
- **Honest Engineering Discipline:** The organization emphasizes pilot-validated AI/vision deployments, life-safety-compliant access control, privacy-conscious analytics, and realistic security architecture without exaggerated guarantees or fabricated certifications.

---

## 4. Vision & Mission

### Company Vision
To be recognized as a benchmark Bangladesh-based engineering partner for unified digital and physical technology systems — raising the standard of full-stack systems integration, responsible applied AI, resilient infrastructure, and transparent enterprise engineering across Bangladesh and international markets.

### Company Mission
To deliver practical, security-minded technology engineering that directly strengthens how organizations operate — scoping every solution around verified operational requirements, embedding network segmentation and access governance from day one, and communicating technical trade-offs honestly.

---

## 5. Company Objectives

### Core Objectives
1. **Eliminate Operational Silos:** Replace disconnected software and infrastructure patches with cohesive, documented systems engineered to interoperate cleanly.
2. **Deliver Maintainer-Ready Systems:** Provide clean codebases, normalized schemas, labeled cabling, rack elevations, and operational runbooks so client teams retain full institutional control.
3. **Champion Pilot-Validated Innovation:** Validate AI workflows, computer vision stations, and industrial IoT telemetry against real site conditions before full-scale capital commitment.
4. **Serve Dual Markets Effectively:** Execute on-site engineering across Bangladesh while scaling remote digital engineering and consultancy for international clients.

### Core Values
- **Systems Thinking Over Silos** — Every application, server, camera, and sensor is evaluated as part of one connected environment.
- **Security by Architecture** — VLAN/DMZ segmentation, RBAC, encrypted transport, and least privilege are designed into initial blueprints.
- **Calibrated Pragmatism** — Proven, maintainable open technologies over fragile hype.
- **Transparency & Verification** — Zero fabricated clients, zero artificial uptime/accuracy claims, and clear labeling of reference demonstrations.

### Long-Term Goals
- Expand verified client portfolios and measurable production case studies across all eight target sectors.
- Grow the local MDX technical knowledge base into a trusted regional reference for enterprise engineering in Bangladesh.
- Deepen specialized applied AI, industrial telemetry, and vendor-neutral advisory practices for both regional and global enterprises.

---

## 6. Core Services

### 6.1 Strategic Business Plan Services (Mapped to Website Status)

| Service Area | Website Status | Live Route(s) |
| --- | --- | --- |
| **Website Design & Development** | **Published on Website** | `/services/web-development` |
| **Custom Software Development** | **Published on Website** | `/services/software-development`, `/services/software-engineering` |
| **AI & Artificial Intelligence Solutions** | **Published on Website** | `/services/ai-solutions`, `/services/computer-vision`, `/services/video-analytics` |
| **IoT (Internet of Things)** | **Published on Website** | `/services/iot-solutions`, `/services/iot-smart-automation/industrial-iot` |
| **Digital Automation** | **Published on Website** | `/services/ai-automation`, `/services/smart-automation` |
| **SEO & Digital Optimization** | **Company Planned Service** *(not yet published as a standalone service route; technical SEO is built into web engineering deliverables)* | Planned (`/services/seo-digital-optimization`) |
| **Technology Consulting** | **Published on Website** | `/services/it-consultancy`, `/services/cybersecurity-it-consultancy` |
| **Business Digitalization** | **Published on Website** | `/services/cybersecurity-it-consultancy/digital-transformation`, `/services/software-engineering/enterprise-software-solutions` |

#### Detailed Service Breakdown

1. **Website Design & Development** *(Published)*
   - **Overview:** High-speed corporate websites, modern Next.js web applications, B2B distributor portals, and custom e-commerce platforms.
   - **What We Offer:** Responsive UI/UX engineering, static/hybrid Next.js App Router builds, technical SEO architecture, accessibility compliance, and API-connected portals.
   - **Business Benefits:** Fast rendering on mobile connections, credible enterprise presentation, maintainable codebases, and higher lead conversion readiness.
   - **Use Cases:** Corporate headquarters websites, B2B wholesale ordering portals, institutional portals, and multi-branch catalogs.

2. **Custom Software Development** *(Published)*
   - **Overview:** Tailored internal business applications, operational workflow systems, management portals, and ERP/API integration middleware.
   - **What We Offer:** Full-stack TypeScript, Next.js, Node.js, Python, Go, PostgreSQL, and Redis engineering with RBAC and containerized on-premise or cloud deployment.
   - **Business Benefits:** Eliminates spreadsheet/email bottlenecks, enforces audit trails, and avoids restrictive per-seat SaaS lock-in.
   - **Use Cases:** Multi-branch approval platforms, procurement/asset tracking, hospital/education portals, and ERP/HR API bridges.

3. **AI & Artificial Intelligence Solutions** *(Published)*
   - **Overview:** Practical applied AI applications, retrieval-augmented knowledge systems (RAG), computer vision inspection pilots, and privacy-conscious video analytics.
   - **What We Offer:** Python, PyTorch, OpenCV, ONNX Runtime, LLM/RAG integration, schema-validated outputs, and local edge/on-premise inference.
   - **Business Benefits:** Accelerates document lookup, inspection assistance, and operational visibility without sacrificing data confidentiality.
   - **Use Cases:** Permission-aware SOP assistants, packaging label verification pilots, anonymous retail footfall/queue counting, and perimeter alerts.

4. **IoT (Internet of Things)** *(Published)*
   - **Overview:** Connected device integration, environmental and utility sensing, Industrial IoT (IIoT) telemetry, and real-time monitoring dashboards.
   - **What We Offer:** Non-invasive current transformers, Modbus RTU/TCP, BACnet, TLS-secured MQTT, Linux industrial edge gateways, and isolated OT/IT dashboards.
   - **Business Benefits:** Continuous equipment and energy visibility without replacing existing machinery or voiding PLC safety interlocks.
   - **Use Cases:** Factory substation/machine sub-metering, cold-room temperature/humidity alerts, server-room rack thermal/leak probes, and utility pump monitoring.

5. **Digital Automation** *(Published)*
   - **Overview:** Intelligent business workflow automation, OCR document extraction pipelines, AI support assistants, and smart building control automation.
   - **What We Offer:** Human-in-the-loop review queues, deterministic math/business-rule validation, webhook orchestration, and BMS HVAC/lighting scheduling with manual overrides.
   - **Business Benefits:** Cuts repetitive manual transcription errors and reduces after-hours building utility waste while preserving human oversight.
   - **Use Cases:** Supplier invoice/challan OCR verification, support ticket routing, commercial tower lighting/HVAC automation, and shift attendance sync.

6. **SEO & Digital Optimization** *(Company Planned Service — Not Yet Published as a Standalone Service Page)*
   - **Overview:** Structured technical SEO, keyword architecture, Core Web Vitals optimization, and conversion-focused digital performance services.
   - **Planned Offerings:** Technical SEO audits, Next.js metadata/schema engineering, site-speed tuning, and editorial content cluster strategy.
   - **Business Benefits:** Stronger organic discoverability across Bangladesh and international search markets without relying solely on paid ads.
   - **Use Cases:** Corporate website SEO overhauls, B2B search architecture, and technical migration audits.

7. **Technology Consulting** *(Published)*
   - **Overview:** Vendor-neutral IT strategy, infrastructure readiness assessments, software architecture reviews, and multi-system integration roadmapping.
   - **What We Offer:** Discovery audits, capacity sizing, open-standard RFP technical specifications, and phased modernization blueprints.
   - **Business Benefits:** Prevents costly procurement mistakes, eliminates vendor lock-in, and aligns software spend with infrastructure reality.
   - **Use Cases:** Pre-procurement data center sizing, legacy software modernization reviews, and cross-division integration scoping.

8. **Business Digitalization** *(Published)*
   - **Overview:** Phased transformation of paper-based and disconnected operational processes into unified, auditable digital workflows.
   - **What We Offer:** Process discovery, custom departmental portals, hardware-to-software bridging, staff onboarding, and full technical handover.
   - **Business Benefits:** Faster operational turnaround, auditable records, and scalable multi-branch visibility.
   - **Use Cases:** Multi-site corporate administration, dispatch/gatehouse digitization, and public-sector institutional portals.

### 6.2 Additional Published Engineering Divisions in Current Codebase

In addition to the business-plan overview above, the live website actively publishes **6 comprehensive business divisions** encompassing **38 individual catalog services** (`src/content/services/catalog.ts`), including:

- **Mobile App Development** (`/services/mobile-app-development`) — Android, iOS, and cross-platform business mobile apps.
- **IT Infrastructure & Data Center** (`/services/it-infrastructure`, `/services/data-center-solutions`, `/services/network-infrastructure`, `/services/cloud-infrastructure`) — Enterprise IT, server rooms, optical fiber, structured Cat6A, wireless, and hybrid cloud.
- **Physical Security & Intelligent Surveillance** (`/services/cctv-solutions`, `/services/custom-cctv-solutions`, `/services/access-control-systems`, `/services/biometric-access-control`) — ONVIF IP CCTV, custom dashboards, RFID/biometric access, turnstiles, and fire-safe door integration.
- **Cybersecurity** (`/services/cybersecurity`, `/services/cybersecurity-it-consultancy/network-security`) — VLAN/DMZ segmentation, Linux/server hardening, structured configuration assessments, and security monitoring integration.

---

## 7. Brand Identity

| Element | Verified Specification |
| --- | --- |
| **Brand Name** | `GENZ DIGITAL` |
| **Official Tagline** | `Engineering Resilient Digital & Physical Systems` (`src/config/site.ts`) |
| **Brand Positioning** | Multidisciplinary Bangladesh-based technology engineering partner bridging software intelligence and physical infrastructure for startups, SMEs, enterprises, industries, and international clients. |
| **Brand Voice** | Authoritative, technically grounded, pragmatic, honest, and transparent — avoids generic corporate buzzwords, exaggerated security guarantees, or unverified claims. |
| **Brand Personality** | Precision-engineered, architectural, trustworthy, standards-driven, calm under complexity. |
| **Target Audience** | CTOs, IT Directors, Plant & Operations Managers, Facility Engineers, Founders, Procurement Committees, and International B2B Engineering Buyers. |
| **Core Brand Messaging** | *"Precision Infrastructure meets Applied Intelligence"* — one engineering partner replacing fragmented vendors across code, AI, networks, data centers, surveillance, IoT, and security. |
| **Official Logo Assets** | Horizontal full logo: `public/images/brand/genz-digital-logo.png` (`1017×217`, 143.3 KB)<br>Square brand emblem: `public/images/brand/genz-digital-mark.png` (`1024×1024`, 385.2 KB)<br>Open Graph social banner: `public/images/brand/genz-digital-og.png` (`1200×630`, 126.8 KB)<br>App icons: `src/app/icon.png` and `src/app/apple-icon.png`<br>Component wrapper: `src/components/ui/brand-logo.tsx` (automatically mounts full-color logo on a porcelain plate on dark surfaces for contrast). |

---

## 8. Website Overview

The GENZ DIGITAL website is a **100% static / SSG corporate platform** compiling **37 App Router `page.tsx` entrypoints** into **106 prerendered routes** (`99` canonical public indexable URLs in `/sitemap.xml`, `1` non-indexed internal `/design-system` specimen, plus `/robots.txt`, `/sitemap.xml`, `/_not-found`, and icons).

Key platform capabilities:
- **Zero Backend / Zero Database:** All structured data lives in typed local TypeScript modules (`src/content/`, `src/config/`) and local `.mdx` files (`content/blog/`).
- **6-Division Services Mega Menu & Responsive Drawer:** Crawlable desktop mega-menu, tablet quick navigation, and keyboard-accessible mobile drawer.
- **38-Service Catalog + 19 Dedicated Canonical Service Landing Pages:** Backed by 21 permanent `HTTP 308` redirects consolidating nested aliases.
- **8 Dedicated Industry Pages:** Domain-specific engineering blueprints across Corporate, Manufacturing, Healthcare, Education, Retail, Banking & Finance, Government, and Smart Buildings.
- **11-Category Portfolio & 8-Type Case Studies:** Clearly labeled reference/hypothetical demonstrations with zero fabricated clients or results, ready to accept verified client entries.
- **Zero-DB MDX Blog & Insights:** Custom TypeScript frontmatter/MDX parser, automatic reading time, sticky Table of Contents, 12 category archive pages, search/filter browser, and Article Open Graph + JSON-LD.
- **Accessible, Spam-Conscious Contact Interface:** 11 service checkboxes, conditional validation, honeypot/dwell/cooldown guards, and transparent delivery modes (`external-endpoint`, `mailto`, or honest `draft-only`).

---

## 9. Technology Stack

All versions below are verified directly against `package.json`:

| Category | Technology | Version | Purpose & Justification |
| --- | --- | --- | --- |
| **Frontend Framework** | Next.js (App Router) | `^16.5.0` | Static Site Generation (SSG), built-in `next/image`, `next/font`, Metadata API, `robots.ts`, `sitemap.ts`, and Turbopack builds. |
| **UI Library** | React & React DOM | `^19.3.1` | React Server Components (RSC) by default with minimal client hydration islands. |
| **Language** | TypeScript | `^5.9.3` | Strict type safety (`strict`, `noUncheckedIndexedAccess`, `allowJs: false`) across all components, configs, and content catalogs. |
| **Styling Framework** | Tailwind CSS & `@tailwindcss/postcss` | `^4.3.5` | CSS-first `@theme inline` OKLCH design tokens, utility styling, and a tiny `13.7 KB gzip` single compiled CSS bundle. |
| **UI Primitives** | `radix-ui`, `class-variance-authority`, `clsx`, `tailwind-merge` | `^1.8.3` / `^0.7.1` / `^2.1.1` / `^3.7.3` | Accessible headless primitives (`Slot`), composable component variants, and conflict-free Tailwind class merging (shadcn `new-york` pattern via `components.json`). |
| **Icon Library** | `lucide-react` | `^1.88.0` | Tree-shakable inline SVG enterprise iconography. |
| **Animation** | CSS Transitions + `tw-animate-css` | `^1.4.0` | Zero-JS hardware-composited transitions (`transform`, `opacity`) with full `prefers-reduced-motion` support. |
| **Content / MDX Engine** | Custom Zero-DB Parser (`src/lib/blog/`) | Built-in | Native Node `fs` loader + YAML frontmatter & MDX block parser emitting pure React elements (zero `eval`, zero extra runtime dependencies). |
| **SEO Tooling** | Next.js Metadata API + Custom JSON-LD Builders | Built-in | Type-safe `createPageMetadata`, `JsonLd`, `robots.ts`, `sitemap.ts`, and Google Search Central schema builders. |
| **Linting & Build** | ESLint `^9.39.5`, `eslint-config-next`, Turbopack | `^16.5.0` | Core Web Vitals + TypeScript ESLint rules and fast production bundling. |
| **Package Manager** | `npm` (`package-lock.json`) | Node `>=20.9.0` | Deterministic dependency resolution. |
| **Hosting Platform** | Vercel (`vercel.json`) | Native | Zero-config Next.js edge CDN deployment with `cleanUrls: true`. |

---

## 10. System Architecture

```mermaid
flowchart TB
    subgraph ContentLayer["Local Static Content & Config Layer (Zero DB)"]
        Config["src/config/*\n(site, services, capabilities, contact, navigation, design-tokens)"]
        TSContent["src/content/*\n(homepage, about, services/catalog + 19 pages,\n8 industries, 11 portfolio demos, 8 case studies)"]
        MDXFiles["content/blog/*.mdx\n(6 original educational MDX guides)"]
    end

    subgraph LibLayer["Core Engine & SEO Layer (src/lib/*)"]
        MDXEngine["src/lib/blog/\n(mdx-parser.ts, loader.ts)"]
        SEOLib["src/lib/seo/ & src/lib/structured-data/\n(createPageMetadata, JSON-LD builders)"]
    end

    subgraph AppLayer["Next.js 16 App Router (106 Static / SSG Routes)"]
        RootLayout["src/app/layout.tsx\n(Fonts, SiteHeader, SiteFooter, Skip Link)"]
        Routes["37 page.tsx Entrypoints\n(○ Static & ● SSG via generateStaticParams)"]
        CrawlFiles["robots.ts • sitemap.ts • not-found.tsx • 21 HTTP 308 Redirects"]
    end

    subgraph UILayer["Component Architecture (72 .tsx Files)"]
        RSC["63 Server Components\n(Templates, Cards, Diagrams, MdxRenderer)"]
        ClientIslands["9 'use client' Leaf Components\n(MegaMenu, MobileNav, NavLink, FaqAccordion,\nFilters, Search, ShareBar, InquiryForm)"]
    end

    Config --> Routes
    TSContent --> Routes
    MDXFiles --> MDXEngine --> Routes
    SEOLib --> Routes
    RootLayout --> Routes
    Routes --> RSC
    Routes --> ClientIslands
```

### Architectural Characteristics
- **Rendering Strategy:** 100% Static (`○`) and Static Site Generation (`●` via `generateStaticParams` with `dynamicParams = false`). Zero server-side runtime database calls.
- **Routing System:** Next.js App Router file-system routing with top-level canonical URLs for flagship services (`/services/software-development`, etc.) and dynamic SSG segments for division hubs (`/services/[slug]`), remaining catalog items (`/services/[slug]/[service]`), industries (`/industries/[slug]`), portfolio (`/portfolio/[slug]`), case studies (`/case-studies/[slug]`), blog articles (`/blog/[slug]`), and blog categories (`/blog/category/[category]`).
- **Component Architecture:** Strict Server-Component-first model; `"use client"` is isolated exclusively to 9 interactive leaf components.
- **Asset Management:** Optimized static visuals in `public/images/` served through `next/image` with AVIF/WebP negotiation and immutable 1-year `Cache-Control`.
- **Styling Architecture:** Single global Tailwind CSS v4 entry (`src/styles/globals.css`) defining OKLCH semantic tokens, fluid typography utilities, blueprint grid overlays, and reduced-motion overrides.

---

## 11. Project Folder Structure

Verified directly against the live workspace directory tree:

```text
GENZ DIGITAL/
├── .env.example                       # Documented public environment variables (domain & contact delivery)
├── .gitignore                         # Git exclusions (.next, node_modules, local env files)
├── AGENTS.md                          # Next.js agent upgrade & doc guidance
├── components.json                    # shadcn/ui (new-york, RSC, Lucide) configuration
├── eslint.config.mjs                  # ESLint 9 flat config (core-web-vitals + TypeScript)
├── next.config.ts                     # CSP, HSTS, security headers, caching, AVIF/WebP, 21 HTTP 308 redirects
├── package.json                       # Project manifest, dependencies, and npm scripts
├── package-lock.json                  # Deterministic npm lockfile
├── postcss.config.mjs                 # Tailwind CSS v4 PostCSS plugin
├── tsconfig.json                      # Strict TypeScript 5.9 compiler configuration
├── vercel.json                        # Vercel deployment configuration (cleanUrls: true)
├── README.md                          # Project & company documentation (this file)
├── content/
│   └── blog/                          # 6 local educational .mdx blog articles
│       ├── ai-video-analytics-on-enterprise-cctv.mdx
│       ├── designing-resilient-sme-and-enterprise-server-rooms.mdx
│       ├── human-in-the-loop-ai-document-automation-guide.mdx
│       ├── ot-it-network-segmentation-for-iot-and-cctv.mdx
│       ├── unified-software-and-infrastructure-architecture.mdx
│       └── zoned-access-control-and-life-safety-integration.mdx
├── public/
│   └── images/
│       ├── brand/                     # Official logo PNGs (full logo, emblem mark, 1200x630 OG image)
│       ├── homepage/                  # 7 high-res hero & 6-division visuals
│       └── services/                  # 6 infrastructure & physical security visuals
└── src/
    ├── app/                           # Next.js App Router (37 page.tsx files + layout, icons, robots, sitemap, 404)
    │   ├── layout.tsx                 # Root layout, self-hosted Google Fonts, SiteHeader, SiteFooter
    │   ├── page.tsx                   # Homepage (13 sections + Organization & WebSite JSON-LD)
    │   ├── not-found.tsx              # Custom 404 page (noindex, follow + recovery links)
    │   ├── robots.ts                  # Standard Google Search Central robots.txt generator
    │   ├── sitemap.ts                 # Dynamic XML sitemap emitting all 99 canonical indexable URLs
    │   ├── icon.png & apple-icon.png  # App favicon and Apple touch icon
    │   ├── about/                     # /about (12-section editorial About Us page)
    │   ├── blog/                      # /blog, /blog/[slug], /blog/category/[category] (12 categories)
    │   ├── case-studies/              # /case-studies, /case-studies/[slug] (8 project types)
    │   ├── contact/                   # /contact (accessible form + placeholders + FAQs)
    │   ├── design-system/             # /design-system (noindex internal visual specimen)
    │   ├── industries/                # /industries, /industries/[slug] (8 industries)
    │   ├── portfolio/                 # /portfolio, /portfolio/[slug] (11 category demos)
    │   ├── privacy-policy/            # /privacy-policy (static legal privacy notice)
    │   ├── services/                  # /services, /services/[slug], /services/[slug]/[service] + 19 dedicated routes
    │   └── terms/                     # /terms (website terms and conditions)
    ├── components/
    │   ├── about/                     # 7 modular About page section components
    │   ├── blog/                      # MdxRenderer, ArticleCard, BlogIndexBrowser, SocialShareBar, ArticleDetailTemplate
    │   ├── case-studies/              # CaseStudyCard, CaseStudyBrowser, 14-section CaseStudyTemplate
    │   ├── contact/                   # Accessible spam-conscious ProjectInquiryForm
    │   ├── industries/                # IndustryIcon, IndustryCard, IndustryDetailTemplate
    │   ├── layout/                    # SiteHeader, SiteFooter, PagePlaceholder (unused on live pages)
    │   ├── navigation/                # ServicesMegaMenu, MobileNav, NavLink
    │   ├── portfolio/                 # ProjectCard, PortfolioGridBrowser, ProjectDetailTemplate
    │   ├── sections/home/             # 14 modular homepage section components + FaqAccordion
    │   ├── seo/                       # Escaped JsonLd script component
    │   ├── services/                  # 5 specialized division templates (landing, infra, security, iot, advisory) + SVGs
    │   └── ui/                        # 16 design-system primitives (Button, Card, Panel, Badge, Section, BrandLogo, inputs)
    ├── config/                        # Central registries (site, navigation, services, capabilities, contact, design-tokens)
    ├── content/                       # Strongly typed static content modules (homepage, about, services, industries, projects, case-studies, blog, articles)
    ├── lib/
    │   ├── blog/                      # Zero-DB frontmatter parser, MDX AST parser, reading-time estimator, file loader
    │   ├── seo/                       # rootMetadata & createPageMetadata factory
    │   ├── structured-data/           # Organization, WebSite, Service, ServiceCatalog, Breadcrumb, FAQ JSON-LD builders
    │   └── utils/                     # cn() class merger and canonical URL helpers
    ├── styles/
    │   └── globals.css                # Tailwind v4 theme tokens, OKLCH palette, typography scale, motion & reduced-motion
    └── types/                         # Strict TypeScript interfaces (site, navigation, service, industry, content, case-study, blog, seo)
```

---

## 12. Website Pages & Routes

All routes below exist in `src/app/` and were verified via `next build` (`106` total routes; `99` indexable public URLs):

| Page / Route Group | URL Pattern | Route Count | Purpose & Main Sections | Key Components | SEO Purpose |
| --- | --- | --- | --- | --- | --- |
| **Homepage** | `/` | 1 | Flagship positioning: Hero, Company Intro, 6 Divisions, Featured Solutions, Why Choose, 8 Industries, Tech Stack, Demo Projects, 7-Stage Process, Integrated Stack, Insights, FAQs, CTA. | `src/components/sections/home/*` | Brand & multidisciplinary Bangladesh positioning (`Organization` + `WebSite` + `FAQPage` JSON-LD). |
| **About Us** | `/about` | 1 | 12 editorial sections: Hero, Intro + Editable Corporate Facts, Purpose, Mission/Vision, 6 Divisions, Engineering Philosophy, Innovation, 7-Stage Process, Why Choose, Capabilities, 8 Industries, CTA. | `src/components/about/*` | Corporate authority & trust (`Organization` + `AboutPage` + `BreadcrumbList`). |
| **Services Overview** | `/services` | 1 | Master directory of all 6 divisions and 38 services, Integrated Stack, Industries, Process, FAQs, CTA. | `ServicesHero`, `ServiceDivisionSection`, `ServiceCard` | High-level commercial service hub (`CollectionPage` / `OfferCatalog` + `BreadcrumbList`). |
| **Division Hubs** | `/services/[slug]` | 6 | Dedicated division landing pages for all 6 business divisions (`software-engineering`, `ai-intelligent-automation`, `it-infrastructure-data-center`, `physical-security-surveillance`, `iot-smart-automation`, `cybersecurity-it-consultancy`). | `ServiceCard`, `ActionLink` | Division-level topic hubs linking to all sub-services (`Service` + `BreadcrumbList`). |
| **Dedicated Service Pages** | `/services/<canonical-slug>` | 19 | Deep conversion landing pages covering Software (`3`), AI (`4`), Infrastructure (`4`), Physical Security (`4`), IoT (`2`), and Cybersecurity/Consultancy (`2`) with architecture diagrams, capabilities, process, FAQs, and cluster cross-links. | `ServiceLandingTemplate`, `InfrastructureServiceTemplate`, `PhysicalSecurityServiceTemplate`, `IotServiceTemplate`, `AdvisoryServiceTemplate` | Primary commercial landing pages targeting all 6 topic clusters (`Service` + `FAQPage` + `BreadcrumbList`). |
| **Catalog Sub-Services** | `/services/[slug]/[service]` | 19 | SSG pages for the remaining 19 specialized services in the 38-service catalog (`hasDedicatedPage` items skipped to avoid duplicates). | `ServiceCard`, `Panel` | Long-tail commercial service capture (`Service` + `BreadcrumbList`). |
| **Industries Hub & Sector Pages** | `/industries`, `/industries/[slug]` | 9 (1 + 8) | Hub + 8 distinct sector pages (`corporate-business`, `manufacturing`, `healthcare`, `education`, `retail`, `banking-finance`, `government`, `smart-buildings`) with challenges, mapped solutions, 6 live service cards, scenarios, process, FAQs. | `IndustryCard`, `IndustryDetailTemplate` | Vertical industry intent capture without doorway city pages (`CollectionPage`, `WebPage`, `FAQPage`, `BreadcrumbList`). |
| **Portfolio Hub & Demos** | `/portfolio`, `/portfolio/[slug]` | 12 (1 + 11) | Filterable showcase across 11 engineering categories + 11 clearly labeled **Demonstration Project** detail pages with objectives, layered architecture, deliverables, and related services. | `PortfolioGridBrowser`, `ProjectCard`, `ProjectDetailTemplate` | Proof of engineering methodology (`CollectionPage`, `CreativeWork`, `BreadcrumbList`). |
| **Case Studies Hub & Studies** | `/case-studies`, `/case-studies/[slug]` | 9 (1 + 8) | Filterable hub across 8 project types + 8 clearly labeled **Hypothetical Demonstration** studies following a reusable 14-section technical template (including KPI verification framework & 3-image gallery). | `CaseStudyBrowser`, `CaseStudyCard`, `CaseStudyTemplate` | Deep technical validation & commercial investigation (`CollectionPage`, `TechArticle`, `BreadcrumbList`). |
| **Blog Hub, Articles & Categories** | `/blog`, `/blog/[slug]`, `/blog/category/[category]` | 19 (1 + 6 + 12) | Featured spotlight, search/filter index, 6 original educational `.mdx` guides with sticky Table of Contents & social share bar, and 12 populated topic archive pages. | `BlogIndexBrowser`, `MdxRenderer`, `ArticleDetailTemplate`, `SocialShareBar` | Informational search acquisition funneling into commercial service pages (`Blog`, `Article`, `CollectionPage`, `BreadcrumbList`). |
| **Contact** | `/contact` | 1 | Hero, Company Intro, 11-service accessible inquiry form, editable contact/social placeholders, consultation FAQs. | `ProjectInquiryForm`, `FaqAccordion` | Lead conversion (`ContactPage` + `FAQPage` + `BreadcrumbList`). |
| **Privacy Policy & Terms** | `/privacy-policy`, `/terms` | 2 | Static legal governance pages with explicit editable effective-date and legal-review notices. | `Section`, `Panel`, `JsonLd` | Compliance & crawl trust (`BreadcrumbList`). |
| **Design System** | `/design-system` | 1 | Internal design token & component specimen (`noIndex: true`, excluded from `sitemap.xml`). | All `src/components/ui/*` | Non-indexed internal documentation (`noindex, follow`). |
| **System / Meta Routes** | `/robots.txt`, `/sitemap.xml`, `/_not-found`, icons | 6 | Crawl directives, XML sitemap, custom 404 (`noindex, follow`), and app icons. | `robots.ts`, `sitemap.ts`, `not-found.tsx` | Crawl hygiene & error recovery. |

---

## 13. Component Documentation

The codebase contains **72 `.tsx` component files** under `src/components/`. Only **9 interactive leaves** use `"use client"`:

| Client Component (`"use client"`) | Location | Responsibility |
| --- | --- | --- |
| `ServicesMegaMenu` | `src/components/navigation/services-mega-menu.tsx` | Accessible 6-division hover/click/keyboard mega-menu with `Escape` close and SSR-crawlable links. |
| `MobileNav` | `src/components/navigation/mobile-nav.tsx` | Mobile/tablet navigation drawer with expandable Services accordion and `Escape` close. |
| `NavLink` | `src/components/navigation/nav-link.tsx` | Active route state highlighting via `usePathname()`. |
| `FaqAccordion` | `src/components/sections/home/faq-accordion.tsx` | Accessible expandable FAQ disclosure list (`aria-expanded`, `aria-controls`). |
| `PortfolioGridBrowser` | `src/components/portfolio/portfolio-grid-browser.tsx` | Interactive 11-category client filter over SSR-rendered project cards. |
| `CaseStudyBrowser` | `src/components/case-studies/case-study-browser.tsx` | Interactive 8-project-type client filter over SSR-rendered case study cards. |
| `BlogIndexBrowser` | `src/components/blog/blog-index-browser.tsx` | Real-time keyword search and 12-category filter on `/blog`. |
| `SocialShareBar` | `src/components/blog/social-share-bar.tsx` | Zero-tracker share intent links (LinkedIn, X, Facebook) + clipboard copy button. |
| `ProjectInquiryForm` | `src/components/contact/project-inquiry-form.tsx` | Multi-service inquiry form with validation, honeypot/dwell/cooldown spam checks, and honest delivery states. |

### Key Server Component Families (`63` Files)
- **Design Primitives (`src/components/ui/`):** `Button` (9 variants, 5 sizes), `Card` (6 surface variants), `Panel` (4 variants), `Badge` (10 semantic variants), `Section` (5 surfaces + blueprint grid/radial patterns), `SectionHeader`, `Container` (4 width tiers), `ActionLink`, `BrandLogo`, `ServiceIcon`, `Separator`, and form controls (`FormField`, `Input`, `Select`, `Textarea`, `Checkbox`, `Label`).
- **Domain Page Templates:** 5 specialized service templates (`ServiceLandingTemplate`, `InfrastructureServiceTemplate`, `PhysicalSecurityServiceTemplate`, `IotServiceTemplate`, `AdvisoryServiceTemplate` with custom inline SVG architecture diagrams), `IndustryDetailTemplate`, `ProjectDetailTemplate`, `CaseStudyTemplate`, and `ArticleDetailTemplate` + `MdxRenderer`.

---

## 14. Design System

Tokens are defined in `src/styles/globals.css` (OKLCH color space) and documented programmatically in `src/config/design-tokens.ts` and `/design-system`.

### Brand & Semantic Palette
| Token | CSS Variable | Approx. Hex | Role |
| --- | --- | --- | --- |
| **Obsidian Command** | `--brand-navy-950` / `--surface-dark` | `#04152E` | Dark hero canvas, architectural showcase bands, footer |
| **GENZ Deep Navy** | `--brand-navy-900` / `--primary` | `#062750` | Primary buttons, authority structural anchors |
| **Precision Cobalt** | `--brand-cobalt-600` / `--brand` | `#2563EB` | Interactive brand accent, links, focus rings |
| **Cobalt Tint** | `--brand-cobalt-50` / `--color-brand-tint` | `#F4F8FE` | Icon wells, active filter highlights, accent panels |
| **DIGITAL Emerald** | `--accent-emerald-600` / `--status-success` | `#006B35` | WCAG AA (`>= 5.4:1`) verified indicators & checkmarks |
| **Signal Cyan** | `--accent-cyan-600` / `--accent-cyan-400` | `#0284C7` / `#38BDF8` | AI/telemetry accents and dark-band eyebrow tags |
| **Alert Amber** | `--status-warning` | `#9A5B04` | WCAG AA calibrated demonstration & notice badges |
| **Critical Crimson** | `--destructive` / `--brand-crimson` | `#E21713` | Form validation alerts & heritage accent |
| **Porcelain / Subtle / Card** | `--background` / `--surface-subtle` / `--card` | `#FAFBFD` / `#F2F5FA` / `#FFFFFF` | Alternating light editorial bands & elevated surfaces |

### Typography & Font Loading (`next/font/google`, Self-Hosted `.woff2`, `display: "swap"`)
- **Headings:** `Plus Jakarta Sans` (`--font-heading`) — fluid utilities `.text-display-2xl` (`38px → 68px`), `.text-display-xl` (`32px → 54px`), `.text-heading-lg` (`28px → 42px`), `.text-heading-md` (`22px → 32px`), `.text-heading-sm` (`18px → 22px`).
- **Body:** `Inter` (`--font-sans`) — `.text-body-lg` (`18px / 1.68`), `.text-body-md` (`16px / 1.65`), `.text-body-sm` (`14px / 1.58`).
- **Technical / Eyebrow:** `JetBrains Mono` (`--font-mono`) — `.text-eyebrow` (`12px uppercase +0.12em`), badges, metrics, code blocks.

### Spacing, Radii, Shadows, Containers & Breakpoints
- **Base Unit:** `4px` (`0.25rem`). Section vertical rhythm: `compact` (`py-12 md:py-16`), `default` (`py-16 md:py-24`), `spacious` (`py-20 md:py-28 lg:py-32`).
- **Radii:** Default `--radius: 0.5rem` (`8px`) with `xs` (`4px`), `sm` (`6px`), `md` (`8px`), `lg` (`12px`), `xl` (`16px`).
- **Shadows:** 5 layered slate elevation tokens (`--shadow-enterprise-xs` through `--shadow-enterprise-mega`).
- **Containers:** `prose` (`768px`), `narrow` (`1024px`), `default` (`1280px`), `wide` (`1440px`).
- **Responsive Breakpoints:** `base` (`0px`), `sm` (`640px`), `md` (`768px`), `lg` (`1024px` — desktop mega-menu & 3-col grids), `xl` (`1280px` — full primary nav), `2xl` (`1536px`).
- **Motion:** Fast (`150ms`), Base (`220ms`), Slow (`360ms`) cubic-bezier curves; automatically disabled under `@media (prefers-reduced-motion: reduce)`.

---

## 15. SEO Implementation

Every status below was empirically audited against the compiled `.next/server/app` build output and live `next start` HTTP responses:

| # | SEO Feature | Status | Verified Codebase Evidence |
| --- | --- | --- | --- |
| 1 | **Technical SEO Foundation** | **Implemented** | Next.js App Router SSG (`106` routes), `cleanUrls: true`, `trailingSlash: false`, `21` permanent `HTTP 308` canonical redirects (`next.config.ts`), custom `HTTP 404` (`noindex, follow`). |
| 2 | **On-Page SEO** | **Implemented** | Natural Bangladesh + international keyword targeting across all service, industry, portfolio, case-study, and blog routes; zero city doorway pages. |
| 3 | **Semantic HTML** | **Implemented** | `<header>`, `<nav>`, `<main id="main-content">`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`/`<figcaption>`, semantic lists and tables. |
| 4 | **Meta Titles** | **Implemented** | `100 / 100` unique `<title>` tags, `0` duplicates, `0` double-brand titles (`title.template: "%s | GENZ DIGITAL"`). |
| 5 | **Meta Descriptions** | **Implemented** | `100 / 100` unique `<meta name="description">` tags via `createPageMetadata`. |
| 6 | **Canonical URLs** | **Implemented** | `100 / 100` self-referencing absolute `<link rel="canonical">` tags driven by configurable `NEXT_PUBLIC_SITE_URL`. |
| 7 | **XML Sitemap** | **Implemented** | `src/app/sitemap.ts` generates valid `sitemaps.org/schemas/sitemap/0.9` XML containing `99` unique HTTPS canonical URLs (`0` `noindex` URLs). |
| 8 | **Robots.txt** | **Implemented** | `src/app/robots.ts` serves `User-Agent: *`, `Allow: /`, and `Sitemap: <domain>/sitemap.xml`. |
| 9 | **Open Graph Metadata** | **Implemented** | `og:type` (`website` / `article`), `og:title`, `og:description`, `og:url`, `og:site_name`, `og:image`, plus `article:published_time`, `article:modified_time`, `authors`, `section`, `tags` on blog posts. |
| 10 | **Twitter / X Cards** | **Implemented** | `summary_large_image` card with title, description, and image across all pages. |
| 11 | **Structured Data (JSON-LD)** | **Implemented** | Valid JSON-LD across all pages (`0` parse errors) via escaped `JsonLd` component. |
| 12 | **Schema Markup Coverage** | **Implemented** *(with intentional omissions)* | `Organization` (`/` & `/about`), `WebSite` (`/`), `BreadcrumbList` (`98` pages), `Service` (`44`), `Article` (`6`), `FAQPage` (`30`), `TechArticle` (`8`), `CreativeWork` (`11`), `CollectionPage` (`16`), `Blog` (`1`), `AboutPage` (`1`), `ContactPage` (`1`), `WebPage` (`8`). `LocalBusiness`, `Review`, and `AggregateRating` are intentionally **Not Implemented** until verified street address/review profiles exist. |
| 13 | **Internal Linking** | **Implemented** | `0` broken internal links across `100` pages; `100%` bidirectional sibling body linking across all 6 core topic clusters (Software, AI, Infrastructure, Physical Security, IoT, Cybersecurity). |
| 14 | **Image Alt Text** | **Implemented** | `0` images missing `alt` attributes across all `100` pages. |
| 15 | **Heading Hierarchy** | **Implemented** | `100 / 100` pages have exactly `1` `<h1>` with logical `<h2>` → `<h3>` hierarchy. |
| 16 | **URL Structure** | **Implemented** | Clean, lowercase, hyphenated, descriptive paths (`/services/software-development`, `/industries/manufacturing`, `/blog/[slug]`). |
| 17 | **Mobile SEO** | **Implemented** | Verified `0` horizontal overflows across `360px`–`1920px` viewports and `100/100` Mobile SEO score in Google Lighthouse. |
| 18 | **Core Web Vitals Optimization** | **Implemented** *(Field CrUX Needs Verification Post-Launch)* | Lab Mobile Lighthouse verified `LCP = 0.9–2.5 s`, `TBT = 20–40 ms`, `CLS = 0`. Real-user field CrUX metrics require verification in Google Search Console after production launch. |
| 19 | **Page Speed Optimization** | **Implemented** | Static prerendering, `next/image` AVIF/WebP, self-hosted fonts, `13.7 KB gzip` CSS, `compress: true`, immutable image caching. |
| 20 | **Indexability & Live Search Console** | **Partially Implemented / Needs Verification** | Local build & `robots`/`sitemap`/`noindex` rules verified (`100%` crawlable); live domain verification, sitemap submission, and Google Rich Results Test remain pending until final production DNS deployment. |

---

## 16. Performance Optimization

Measured directly from the production build (`next build`) and headless Google Chrome Mobile Lighthouse audits against `next start`:

### Production Bundle Analysis (`.next/static/`)
- **Compiled CSS (Entire Site):** `1` stylesheet — **`13.7 KB gzip`** (`80.8 KB raw`).
- **Total Client JS (All 106 Routes):** `15` chunks — **`216.1 KB gzip`** (`698.2 KB raw`).
- **Homepage First-Load JS:** `11` chunks — **`202.1 KB gzip`** (`652.0 KB raw`, primarily React 19 + Next.js App Router runtime).
- **Fonts:** Self-hosted `.woff2` subsets via `next/font/google` (`display: "swap"`), zero external font network requests.

### Live Google Lighthouse Mobile Benchmarks

| Audited Route | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | **97** | **100** | **100** | **100** | `1.1 s` | `2.5 s` | `20 ms` | `0` |
| `/services/software-development` | **100** | **100** | **100** | **100** | `0.9 s` | `1.1 s` | `20 ms` | `0` |
| `/industries/manufacturing` | **100** | **100** | **100** | **100** | `0.9 s` | `1.2 s` | `40 ms` | `0` |
| `/blog/unified-software-and-infrastructure-architecture` | **100** | **100** | **100** | **100** | `0.9 s` | `1.1 s` | `20 ms` | `0` |
| `/contact` | **100** | **100** | **100** | **100** | `0.9 s` | `0.9 s` | `20 ms` | `0` |

### Key Techniques Implemented
- **100% `next/image`:** `0` raw `<img>` tags; AVIF/WebP auto-format negotiation, `minimumCacheTTL: 2592000` (30 days), explicit `sizes` attributes, `priority` strictly on above-the-fold hero visuals and header logo, native lazy-loading on all below-the-fold imagery.
- **Zero Third-Party Scripts:** No external ad trackers, tag managers, or heavy animation bundles.
- **Static Caching:** `Cache-Control: public, max-age=31536000, immutable` on `/images/:path*`.

---

## 17. Security Overview

- **HTTP Security Headers (`next.config.ts`):** Verified live on `next start`:
  - `Content-Security-Policy`: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' https:; object-src 'none'; base-uri 'self'; form-action 'self' https:; frame-ancestors 'self'; upgrade-insecure-requests`
  - `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload`
  - `X-Content-Type-Options`: `nosniff`
  - `X-Frame-Options`: `SAMEORIGIN`
  - `Referrer-Policy`: `strict-origin-when-cross-origin`
  - `Permissions-Policy`: `camera=(), microphone=(), geolocation=(), interest-cohort=()`
  - `Cross-Origin-Opener-Policy`: `same-origin`
  - `Cross-Origin-Resource-Policy`: `same-origin`
  - `X-Powered-By`: disabled (`poweredByHeader: false`)
- **Dependency Security:** `npm audit --omit=dev` verified **0 vulnerabilities**.
- **Secrets & Env Safety:** Zero server secrets, API keys, or credentials exist in the codebase; only 3 safe `NEXT_PUBLIC_*` variables are referenced.
- **Safe HTML & Links:** Zero `eval()` or unsafe HTML rendering. `JsonLd` escapes `<`, `>`, `&`, `\u2028`, and `\u2029`. `MdxRenderer` builds pure React elements and validates external URLs strictly against `/^(https?:\/\/|mailto:)/i`. Every `target="_blank"` link enforces `rel="noopener noreferrer"`.
- **Contact Form Abuse Controls:** Client-side honeypot field (`companyWebsite`), `1.8s` human dwell check, `8s` rate cooldown, max length caps, and zero hardcoded emails to deter scraping. *(Enable server-side rate limiting on the external form provider once configured.)*

---

## 18. Accessibility

Verified at **100 / 100** Accessibility across all 5 Lighthouse mobile audits and live Chrome testing:

- **Semantic Landmarks:** Skip-to-main-content link (`#main-content`), semantic `<header>`, `<nav>` with descriptive `aria-label`s, single `<main>`, `<article>`, `<aside>`, and `<footer>`.
- **Keyboard Navigation:** Full Tab/Enter/Space/Escape support across the desktop Services mega-menu (`ArrowDown` focus entry, `Escape` close + focus restore), mobile drawer, filter buttons (`aria-pressed`), and FAQ accordions (`aria-expanded`, `aria-controls`).
- **Visible Focus Indicators:** Global `:where(a, button, input, select, textarea, summary, [tabindex]):focus-visible` `2px` cobalt outline (`outline-offset: 2px`) in `src/styles/globals.css`.
- **WCAG AA Color Contrast:** Verified `>= 4.5:1` across light porcelain surfaces, subtle mineral bands, dark obsidian sections, and emerald/amber/info badges.
- **Form Accessibility:** Semantic `<fieldset>`/`<legend>`, explicit `<label htmlFor>`, `aria-invalid`, `aria-describedby`, `role="alert"` inline errors, and `aria-live="polite"` submission outcome announcements.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables smooth scroll, animations, transitions, and card hover lift.

---

## 19. Installation Guide

### Prerequisites
- **Node.js:** `>= 20.9.0` (verified with Node `v24.22.3`; enforced in `package.json` `engines`).
- **npm:** Bundled with Node.js (`package-lock.json` is the committed lockfile).
- **Git:** For cloning and version control.

### Setup Steps
```bash
# 1. Clone the repository
git clone <repository-url>
cd "GENZ DIGITAL"

# 2. Install exact locked dependencies
npm ci

# 3. Create your local environment file from the template
cp .env.example .env.local
```

> On Windows PowerShell: `Copy-Item .env.example .env.local`

---

## 20. Development Guide

All commands below match `package.json` verbatim:

| Script | Exact Command | Purpose |
| --- | --- | --- |
| **Start Dev Server** | `npm run dev` | Launches Next.js dev server with Turbopack (`next dev --turbopack`) at `http://localhost:3000`. |
| **TypeScript Check** | `npm run typecheck` | Runs strict type verification (`tsc --noEmit`). |
| **ESLint Check** | `npm run lint` | Runs Next.js Core Web Vitals + TypeScript lint rules (`eslint .`). |
| **Production Build** | `npm run build` | Compiles and prerenders all `106` static/SSG routes (`next build`). |
| **Production Preview** | `npm run start` | Serves the compiled production build locally (`next start`). |

### Adding Content (Zero-DB Workflow)
- **New Blog Article:** Add a `.mdx` file with YAML frontmatter to `content/blog/<slug>.mdx`. Reading time, Table of Contents, `/blog/[slug]`, category archives, and `/sitemap.xml` update automatically on the next build.
- **Update Corporate/Contact Placeholders:** Edit `src/config/site.ts` (contact/social placeholders) and `src/content/about/index.ts` (`editableCompanyProfileFacts`).
- **Publish Verified Client Case Studies / Projects:** Add verified entries to `src/content/case-studies/` (with `publicationStatus: "verified-client"`) or `src/content/projects/`.

### Troubleshooting
- **TypeScript stale `.next/types` errors:** Delete `.next/` and rerun `npm run typecheck` or `npm run build`.
- **Contact form shows "Delivery Endpoint Pending Configuration":** Expected behavior until `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` or `NEXT_PUBLIC_CONTACT_EMAIL` is defined in `.env.local` or hosting environment variables.
- **Canonical URLs point to default domain locally:** Set `NEXT_PUBLIC_SITE_URL` in `.env.local` and rebuild.

---

## 21. Build & Deployment

### Pre-Deployment Verification Checklist
```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

### Deploying to Vercel (Configured via `vercel.json`)
1. Connect the repository to **Vercel** (auto-detects `framework: "nextjs"` and `cleanUrls: true` from `vercel.json`).
2. Configure Environment Variables in the Vercel Project Settings (`NEXT_PUBLIC_SITE_URL`, plus optional `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` or `NEXT_PUBLIC_CONTACT_EMAIL`).
3. Deploy — Vercel builds and caches all `106` static/SSG pages on its global edge network and enforces HTTPS automatically.
4. Post-deploy: Verify `/robots.txt` and `/sitemap.xml` on the live domain, submit `/sitemap.xml` in **Google Search Console**, and run Google's **Rich Results Test** on representative pages.

---

## 22. Environment Variables

Defined in `.env.example` (no sensitive server secrets are required or stored):

| Variable | Required | Default Behavior | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended for production | Falls back to `https://genzdigital.com.bd` (`src/config/site.ts`) | Canonical base URL (no trailing slash) used for `metadataBase`, canonicals, OG URLs, JSON-LD `@id`s, `robots.txt`, and `sitemap.xml`. |
| `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` | Optional | Unset (`draft-only` mode) | Explicit HTTPS endpoint of an external static form service (e.g., Formspree/Web3Forms). Enables live JSON `POST` submission on `/contact`. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Unset (`draft-only` mode) | Verified corporate email used for `mailto:` handoff on `/contact` when no external form endpoint is configured. |

---

## 23. Project Configuration

| File | Verified Configuration Summary |
| --- | --- |
| `next.config.ts` | `reactStrictMode: true`, `poweredByHeader: false`, `compress: true`, `trailingSlash: false`, AVIF/WebP image optimization (`minimumCacheTTL: 2592000`), full security headers + CSP, immutable `/images/:path*` cache headers, and `21` permanent `HTTP 308` canonical redirects. |
| `tsconfig.json` | Target `ES2022`, `strict: true`, `allowJs: false`, `noUncheckedIndexedAccess: true`, `noFallthroughCasesInSwitch: true`, `noImplicitOverride: true`, path alias `@/* -> ./src/*`. |
| `eslint.config.mjs` | Flat ESLint 9 config combining `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`. |
| `postcss.config.mjs` | Enables `@tailwindcss/postcss` for Tailwind CSS v4. |
| `components.json` | shadcn/ui (`new-york`, `rsc: true`, `tsx: true`, `iconLibrary: "lucide"`, CSS variables enabled). |
| `vercel.json` | Declares `framework: "nextjs"` and `cleanUrls: true`. |

---

## 24. Future Roadmap

All items below are **Planned** or **Recommended** and are **not** currently implemented in code:

| Area | Status | Initiative |
| --- | --- | --- |
| **Pre-Launch Business Config** | **Planned** | Set live `NEXT_PUBLIC_SITE_URL`, configure live contact form provider (`NEXT_PUBLIC_CONTACT_FORM_ENDPOINT`), and replace editable corporate/legal/contact placeholders. |
| **SEO & Local Schema Expansion** | **Recommended** | Add `sameAs` social URLs to `Organization` JSON-LD and optionally add `LocalBusiness` schema once a verified street address & operating hours are published; validate live pages in Google Search Console & Rich Results Test. |
| **New Service Page** | **Planned** | Publish standalone `/services/seo-digital-optimization` page once SEO & Digital Optimization service offerings are formalized. |
| **Portfolio & Case Studies** | **Planned** | Replace demonstration blueprints with client-authorized projects and verified post-deployment KPI results (`publicationStatus: "verified-client"`). |
| **Blog & Knowledge Base** | **Recommended** | Expand `content/blog/` with the next 18 topic-cluster MDX guides and optionally add an RSS feed (`/blog/rss.xml`). |
| **Performance & Security Tightening** | **Recommended** | Narrow CSP `connect-src` and `form-action` from `https:` to the exact external form provider origin once selected; monitor real-user Core Web Vitals (CrUX INP/LCP) post-launch. |
| **Accessibility** | **Recommended** | Run periodic manual screen-reader passes (NVDA / VoiceOver) whenever new interactive widgets are introduced. |
| **AI & Software Platform Evolution** | **Planned** | Interactive architecture scoping wizards or optional client portal integrations if future business phases introduce authenticated backend services. |

---

## 25. Known Limitations

1. **Editable Corporate & Legal Placeholders:** Founding year, team count, street address, official email/phone, social profile URLs, and effective legal dates remain marked as editable placeholders until verified company information is provided.
2. **Demonstration Portfolio & Case Studies:** All 11 portfolio entries and 8 case studies are clearly labeled reference/hypothetical demonstrations rather than disclosed client contracts.
3. **Static Contact Delivery Default:** Until `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` or `NEXT_PUBLIC_CONTACT_EMAIL` is set, `/contact` operates honestly in `draft-only` validation/copy mode without transmitting or storing inquiries.
4. **Static CSP `'unsafe-inline'`:** Because all 106 routes are statically prerendered without per-request middleware nonces, `script-src` and `style-src` allow `'unsafe-inline'` to support Next.js hydration scripts, JSON-LD, and Tailwind inline styles.
5. **Unused Scaffold Component:** `src/components/layout/page-placeholder.tsx` remains in the repository from initial scaffolding (no live page imports it).
6. **Division 4 Video Analytics Catalog Overlap:** Both `/services/video-analytics` (primary canonical landing page) and `/services/physical-security-surveillance/ai-powered-video-analytics` exist in the catalog; monitor Google Search Console post-launch and consolidate via `308` redirect if query overlap occurs.

---

## 26. Contribution Guidelines

1. **Branching:** Create focused feature or content branches from `main` (e.g., `content/blog-modbus-guide`, `feat/update-contact-config`).
2. **Architecture Rules:**
   - Keep pages and templates as **React Server Components** by default; add `"use client"` strictly to small interactive leaf components.
   - Do not introduce databases, unapproved dependencies, raw `<img>` tags, `eval()`, or unsanitized HTML rendering.
   - Maintain **100% factual accuracy** — never fabricate client names, metrics, awards, certifications, or contact details.
3. **Mandatory Verification Before Merging:**
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```
   Confirm `0` TypeScript errors, `0` ESLint warnings/errors, clean static prerendering, and accessible WCAG AA contrast on any UI change.

---

## 27. License Information

This repository is marked `"private": true` in `package.json`, and no open-source `LICENSE` file is currently included in the project root. All source code, technical documentation, architectural copy, and official **GENZ DIGITAL** brand assets (`public/images/brand/*`) are proprietary and **All Rights Reserved © GENZ DIGITAL** unless an explicit license agreement is added by the company.
