# GENZ DIGITAL — Corporate Website & Engineering Platform

[![Next.js](https://img.shields.io/badge/Next.js-16.5.0-000000?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.1-149ECA?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.5-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Rendering](https://img.shields.io/badge/Rendering-100%25_Static_%2F_SSG-006B35)](#11-system-architecture)
[![Hosting](https://img.shields.io/badge/Hosting-Vercel_Ready-000000?logo=vercel)](https://vercel.com/)

> **Engineering Resilient Digital & Physical Systems.**  
> Official static/SSG corporate website and technical showcase for **GENZ DIGITAL** ([https://genzdigital.me](https://genzdigital.me)) — a digital-focused technology solutions company based in Bangladesh.

---

## Status Legend Used in This Documentation

To guarantee strict factual accuracy and zero fabricated claims, every corporate and technical item in this document is explicitly tagged:

| Status Tag | Meaning |
| --- | --- |
| `VERIFIED` | Confirmed and officially supplied by GENZ DIGITAL leadership. |
| `PENDING` | Provided or flagged, awaiting formal verification before publishing as final historical/legal fact. |
| `NOT PROVIDED` | Not yet supplied by GENZ DIGITAL; intentionally omitted rather than invented. |
| `EXISTING` | Actively implemented and verified directly in the live codebase. |
| `DEMO` | Clearly labeled reference architecture or hypothetical demonstration content (not real client contracts). |
| `REQUIRES APPROVAL` | Drafted or planned content/policy requiring explicit owner or legal approval prior to commercial reliance. |

---

## Table of Contents

1. [Project Title & Overview](#1-project-title--overview)
2. [Company Introduction](#2-company-introduction)
3. [About GENZ DIGITAL](#3-about-genz-digital)
4. [Founder & Leadership](#4-founder--leadership)
5. [Vision & Mission](#5-vision--mission)
6. [Company Objectives](#6-company-objectives)
7. [Core Services](#7-core-services)
8. [Brand Identity](#8-brand-identity)
9. [Website Overview](#9-website-overview)
10. [Technology Stack](#10-technology-stack)
11. [System Architecture](#11-system-architecture)
12. [Project Folder Structure](#12-project-folder-structure)
13. [Website Pages & Routes](#13-website-pages--routes)
14. [Component Documentation](#14-component-documentation)
15. [Design System](#15-design-system)
16. [SEO Implementation](#16-seo-implementation)
17. [Performance Optimization](#17-performance-optimization)
18. [Security Overview](#18-security-overview)
19. [Accessibility](#19-accessibility)
20. [Installation Guide](#20-installation-guide)
21. [Development Guide](#21-development-guide)
22. [Build & Deployment](#22-build--deployment)
23. [Environment Variables](#23-environment-variables)
24. [Project Configuration](#24-project-configuration)
25. [Future Roadmap](#25-future-roadmap)
26. [Known Limitations](#26-known-limitations)
27. [Contribution Guidelines](#27-contribution-guidelines)
28. [License Information](#28-license-information)

---

## 1. Project Title & Overview

| Field | Value | Status |
| --- | --- | --- |
| **Project Title** | GENZ DIGITAL Corporate Website (`genz-digital`, `v0.1.0`) | `EXISTING` |
| **Official Brand & Legal Name** | GENZ DIGITAL | `VERIFIED` |
| **Official Production Domain** | [https://genzdigital.me](https://genzdigital.me) | `VERIFIED` |
| **Project Type** | Corporate Digital Solutions & Technology Engineering Website | `EXISTING` |
| **Project Status** | Production-grade static/SSG build (`106` routes); core company & contact details integrated; real client portfolio, legal counsel sign-off, and external form endpoint optional/pending | `EXISTING` / `PENDING` |

**Project Purpose:** Provide a fast, accessible, SEO-structured, zero-database corporate platform presenting GENZ DIGITAL's identity, service divisions, target industries, technical architecture demonstrations, engineering blog, and direct consultation channels across Bangladesh and international markets.

---

## 2. Company Introduction

All official business details below are centralized in `src/config/site.ts` and `src/config/contact.ts` as the single source of truth across Header, Footer, Contact, About, SEO metadata, and JSON-LD structured data:

| Attribute | Official Value | Status |
| --- | --- | --- |
| **Official Company Name** | GENZ DIGITAL | `VERIFIED` |
| **Legal Company Name** | GENZ DIGITAL | `VERIFIED` |
| **Company Type** | Digital Solutions & Technology Engineering Company | `VERIFIED` |
| **Official Website** | [https://genzdigital.me](https://genzdigital.me) | `VERIFIED` |
| **Company Registration Status** | Pending Verification *(trade license / formal registration details not yet verified)* | `PENDING` |
| **Founding Year** | `2027` *(future year relative to current date `2026-12-09` — kept as Pending Verification and not published as completed past history)* | `PENDING` |
| **Total Team Members** | `5` | `VERIFIED` |
| **Official Business Address** | Kuril Moishan Bari Road, Home 01, Bangladesh | `VERIFIED` |
| **Official Email** | [genzdigital081@gmail.com](mailto:genzdigital081@gmail.com) | `VERIFIED` |
| **Official Phone** | [01755081727](tel:+8801755081727) (`+8801755081727`) | `VERIFIED` |
| **Official WhatsApp** | [01755081727](https://wa.me/8801755081727) (`https://wa.me/8801755081727`) | `VERIFIED` |
| **Business Hours** | `9:00 AM – 7:00 PM` (Bangladesh Standard Time, UTC+6) *(operating days of week not specified)* | `VERIFIED` |
| **Official Facebook** | [Facebook Profile](https://www.facebook.com/profile.php?id=100063862760266) | `VERIFIED` |
| **LinkedIn / Instagram / YouTube / GitHub / Other Socials** | Not Provided | `NOT PROVIDED` |

**Company Background (`VERIFIED`):**  
> GENZ DIGITAL is a digital-focused company established to help businesses build, improve, and grow their digital presence through modern technology and creative digital solutions.

---

## 3. About GENZ DIGITAL

GENZ DIGITAL combines modern digital solutions with structured engineering across software and infrastructure layers (`src/content/about/index.ts`, `src/app/about/page.tsx`):

- **Business Identity (`VERIFIED`):** A Bangladesh-based digital-focused company (`Kuril Moishan Bari Road, Home 01`) committed to helping businesses build, improve, and grow through modern technology, creative digital execution, and practical systems engineering.
- **Website Engineering Positioning (`EXISTING`):** The current website is structured around six engineering divisions — spanning custom software, applied AI and automation, IT infrastructure and data centers, physical security and surveillance, IoT and smart automation, and cybersecurity consultancy — designed to serve organizations locally in Bangladesh and remotely worldwide.
- **Governance Transparency (`VERIFIED` / `PENDING`):** The Corporate Profile card on `/about` displays verified facts (`GENZ DIGITAL`, Founder & CEO `MD AL AMIN`, `5 Team Members`, verified address, website, and business hours) while transparently labeling `Company Registration Status`, future `Founding Year (2027)`, and `Accreditations & Certifications` as `Pending Verification`.

---

## 4. Founder & Leadership

| Role / Attribute | Information | Status |
| --- | --- | --- |
| **Founder Name** | **MD AL AMIN** | `VERIFIED` |
| **Official Designation** | **Founder & Chief Executive Officer (CEO)** | `VERIFIED` |
| **Current Industry Role** | System Designer, Dream Technology(s) Ltd. (Bangladesh) | `VERIFIED` |
| **Founder Biography** | Published on `/about` (`src/content/company-photography/index.ts`) | `VERIFIED` |
| **Founder Core Strengths** | System Design, Technical Planning, IT Solutions, Problem-Solving | `VERIFIED` |
| **Founder Portrait Photo** | `public/images/team/md-al-amin-founder-ceo.jpg` (`960 × 958`) — published on `/about`, `/contact`, and `Organization` JSON-LD | `VERIFIED` |
| **Total Team Size** | `5` Team Members | `VERIFIED` |
| **Other Team Member Profiles & Photos** | Not Provided *(4 upload-ready team cards on `/about`; no names or stock faces invented)* | `NOT PROVIDED` |

*Structured Data Integration:* `MD AL AMIN` (`Founder & Chief Executive Officer (CEO)`) and `numberOfEmployees: 5` are emitted cleanly inside `Organization` JSON-LD (`src/lib/structured-data/schemas.ts`).

---

## 5. Vision & Mission

### Company Vision (`VERIFIED`)
> To become a trusted and recognized digital solutions company, delivering quality, innovation, and measurable value to businesses worldwide.

### Company Mission (`VERIFIED`)
> To empower businesses through innovative digital solutions, modern technology, and creative strategies that drive sustainable growth.

### Core Values (`VERIFIED` — Published on `/about`)
1. **Innovation**
2. **Creativity**
3. **Integrity**
4. **Quality**
5. **Transparency**
6. **Customer Satisfaction**
7. **Continuous Learning**
8. **Professionalism**

---

## 6. Company Objectives

| Category | Current Details | Status |
| --- | --- | --- |
| **Verified Brand Objective** | Help businesses build, improve, and grow their digital presence through modern technology, creative strategies, and reliable digital solutions (`siteConfig.companyProfile`). | `VERIFIED` |
| **Existing Editorial Objectives** | Eliminate fragmented vendor silos, maintain open technical standards (`TypeScript`, `Next.js`, `PostgreSQL`, `Linux`, `ONVIF`, `MQTT`, `Modbus`), apply security by architecture, and provide clear handover documentation (`src/content/about/index.ts`). | `EXISTING` / `REQUIRES APPROVAL` |
| **Formal Main Business Objectives & KPIs** | Specific quantified commercial/operational targets have not yet been supplied by leadership. | `NOT PROVIDED` |
| **Business Model, Pricing Model, Starting Price, Payment Methods & Support Policy** | No public pricing tiers, starting prices, payment terms, or SLA guarantees have been provided; website operates strictly on free consultation / custom scoping. | `NOT PROVIDED` |

---

## 7. Core Services

> **Source-of-Truth Note:** Formal user-supplied Primary Services, Additional Services, Target Customers, Service Delivery Method, and Pricing Models are currently `NOT PROVIDED`. The service catalog below documents the **6 divisions and 38 services already implemented (`EXISTING`)** in `src/config/services.ts` and `src/content/services/catalog.ts`, preserved intact without adding unapproved services or invented pricing.

| # | Existing Service Division (`EXISTING`) | Category | Key Published Services | Verified Website Routes |
| :---: | --- | --- | --- | --- |
| 1 | **Software Engineering** | Digital Platforms | Custom Software Development, Web Development, Mobile App Development, Enterprise Software, API & System Integration | `/services/software-engineering`, `/services/software-development`, `/services/web-development`, `/services/mobile-app-development` (+ sub-services) |
| 2 | **AI & Intelligent Automation** | Applied Intelligence | AI Solutions, AI Automation, Computer Vision, Intelligent Video Analytics, Business Intelligence | `/services/ai-intelligent-automation`, `/services/ai-solutions`, `/services/ai-automation`, `/services/computer-vision`, `/services/video-analytics` (+ sub-services) |
| 3 | **IT Infrastructure & Data Center** | Core Infrastructure | IT Infrastructure Solutions, Data Center Design & Implementation, Server & Storage, Network Infrastructure, Cloud Infrastructure | `/services/it-infrastructure-data-center`, `/services/it-infrastructure`, `/services/data-center-solutions`, `/services/network-infrastructure`, `/services/cloud-infrastructure` (+ sub-services) |
| 4 | **Physical Security & Intelligent Surveillance** | Smart Security | CCTV Camera Solutions, Customized CCTV Solutions, Access Control Systems, Biometric Access Control, Integrated Security Management | `/services/physical-security-surveillance`, `/services/cctv-solutions`, `/services/custom-cctv-solutions`, `/services/access-control-systems`, `/services/biometric-access-control` (+ sub-services) |
| 5 | **IoT & Smart Automation** | Connected Systems | IoT Solutions, Industrial IoT, Smart Building Automation, Smart Monitoring Systems, Hardware & Software Integration | `/services/iot-smart-automation`, `/services/iot-solutions`, `/services/smart-automation` (+ sub-services) |
| 6 | **Cybersecurity & IT Consultancy** | Advisory & Assurance | Cybersecurity Solutions, Network Security, Infrastructure Security, Security Assessment, IT Consultancy, Digital Transformation | `/services/cybersecurity-it-consultancy`, `/services/cybersecurity`, `/services/it-consultancy` (+ sub-services) |

- **Master Services Directory:** `/services` (`EXISTING` — `6` divisions, `38` total catalog items: `19` dedicated canonical landing pages + `19` dynamic catalog sub-service pages).
- **Existing Target Industries (`/industries` — `EXISTING`):** Corporate & Commercial, Manufacturing, Healthcare, Education, Retail & Shopping Centers, Banking & Financial Services, Government & Public Infrastructure, Smart Buildings *(awaiting formal owner confirmation against commercial focus)*.

---

## 8. Brand Identity

Every item below is verified directly against `src/config/site.ts`, `src/styles/globals.css`, `src/app/layout.tsx`, and `public/images/brand/`:

| Brand Element | Verified Value / File | Status |
| --- | --- | --- |
| **Company Name** | `GENZ DIGITAL` | `VERIFIED` |
| **Official Domain** | `https://genzdigital.me` | `VERIFIED` |
| **Tagline** | `Engineering Resilient Digital & Physical Systems` (`src/config/site.ts`) | `EXISTING` |
| **Primary Horizontal Logo (Light)** | `public/images/brand/genz-digital-logo.png` (`1017 × 217`) & `.svg` | `VERIFIED` |
| **Dark Background Horizontal Logo** | `public/images/brand/genz-digital-logo-dark.png` (`1017 × 217`) & `.svg` *(navy → crisp white; original green & red preserved)* | `EXISTING` |
| **Square Brand Icon (Light / Dark / Universal)** | `genz-digital-mark.png/.svg`, `genz-digital-mark-dark.png/.svg`, `genz-digital-mark-universal.png/.svg` (`1024 × 1024`) | `VERIFIED` / `EXISTING` |
| **Default Open Graph Banner** | `public/images/brand/genz-digital-og.png` (`1200 × 630`, `126.8 KB`) | `EXISTING` |
| **Favicon & Apple Touch Icon** | `src/app/icon.png` (`512 × 512`) & `src/app/apple-icon.png` (`180 × 180`) | `EXISTING` |
| **Background-Adaptive Logo Component** | `src/components/ui/brand-logo.tsx` (`variant="light" \| "dark" \| "auto" \| "universal"`, transparent background, `object-contain`) | `EXISTING` |
| **Brand Colors (Verified from `src/styles/globals.css`)** | Obsidian Command `#04152E` (`--brand-navy-950`), Deep Navy `#062750` (`--brand-navy-900`), Precision Cobalt `#2563EB` (`--brand-cobalt-600`), Luminous Cobalt `#3B82F6` (`--brand-cobalt-500`), Signal Cyan `#0284C7` / `#38BDF8`, DIGITAL Emerald `#006B35` / `#22C572`, Heritage Crimson `#E21713`, Porcelain Canvas `#FAFBFD`, Subtle Mineral `#F2F5FA` | `EXISTING` |
| **Brand Typography (Verified from `src/app/layout.tsx`)** | Headings: `Plus Jakarta Sans` (`--font-heading`) • Body: `Inter` (`--font-sans`) • Technical / Eyebrows: `JetBrains Mono` (`--font-mono`) | `EXISTING` |
| **Real Company Photography (Office / Team / Projects)** | Not Provided *(all `13` imagery files in `public/images/homepage/` and `public/images/services/` are conceptual technical visuals — never captioned as real GENZ DIGITAL staff or offices)* | `NOT PROVIDED` |

---

## 9. Website Overview

- **Purpose (`EXISTING`):** Present GENZ DIGITAL's corporate identity, multidisciplinary engineering capabilities, domain demonstrations, educational technical guides, and direct consultation pathways without requiring a backend database.
- **Main Features (`EXISTING`):**
  - Flagship Systems Architecture Command Frame Hero with inline SVG telemetry backdrop (`HeroArchitectureBackdrop`)
  - Desktop 6-division Services Mega Menu, tablet quick nav, and keyboard-accessible Mobile Drawer with direct click-to-call, WhatsApp, and click-to-email links
  - Complete 6-division / 38-service catalog (`19` canonical landing pages + `19` dynamic sub-service pages + `21` permanent `HTTP 308` alias redirects)
  - 8 dedicated industry blueprints (`/industries/[slug]`)
  - Filterable 11-category Portfolio (`DEMO`) and 8-archetype Technical Case Studies (`DEMO`)
  - Local MDX Engineering Blog (`/blog`, `6` original `.mdx` articles, `12` category archives, search/filter, automatic reading time, sticky Table of Contents, zero-tracker share bar)
  - Accessible Contact Page (`/contact`) with verified direct channels (Address, Click-to-Email, Click-to-Call, WhatsApp, Business Hours, Facebook) and honest static form delivery (`mailto` client handoff by default to `genzdigital081@gmail.com` or optional external HTTPS endpoint)
- **User Experience & Responsive Design (`EXISTING`):** Alternating light porcelain and deep obsidian dark showcase bands; verified `0` horizontal overflows across `360px`, `390px`, `768px`, `1280px`, `1440px`, and `1920px` viewports.

---

## 10. Technology Stack

Every dependency and version below is verified directly from `package.json`:

| Category | Package / Technology | Version | Role |
| --- | --- | --- | --- |
| **Framework** | `next` (App Router + Turbopack) | `^16.5.0` | Static Site Generation (`106` routes), `next/image`, `next/font`, Metadata API, `robots.ts`, `sitemap.ts` |
| **UI Runtime** | `react`, `react-dom` | `^19.3.1` | React Server Components (RSC) by default with `10` targeted `"use client"` leaves |
| **Language** | `typescript` | `^5.9.3` | Strict typing (`strict`, `noUncheckedIndexedAccess`, `allowJs: false`) |
| **Styling** | `tailwindcss`, `@tailwindcss/postcss` | `^4.3.5` | CSS-first `@theme inline` OKLCH design tokens, custom fluid typography scale |
| **Primitives & Class Utils** | `radix-ui`, `class-variance-authority`, `clsx`, `tailwind-merge` | `^1.8.3` / `^0.7.1` / `^2.1.1` / `^3.7.3` | Headless `Slot`, variant composition, custom `extendTailwindMerge` preserving custom typography utilities |
| **Icons** | `lucide-react` | `^1.88.0` | Tree-shakable inline SVG UI icons |
| **Motion** | Native CSS + `tw-animate-css` + `IntersectionObserver` | `^1.4.0` | Zero heavy animation libraries (no GSAP/Framer Motion/Three.js); GPU-composited transitions & SVG `stroke-dashoffset` |
| **Content / MDX Engine** | Built-in TypeScript Parser (`src/lib/blog/`) | Built-in | Native `node:fs` loader + YAML frontmatter & MDX block parser rendering pure React elements (zero `eval`) |
| **Linting** | `eslint`, `eslint-config-next` | `^9.39.5` / `^16.5.0` | Core Web Vitals + TypeScript flat ESLint rules |
| **Runtime & Hosting** | Node.js `>=20.9.0`, `npm`, Vercel (`vercel.json`) | Native | Deterministic builds (`package-lock.json`) and global edge static caching |

---

## 11. System Architecture

```mermaid
flowchart TB
    subgraph DataLayer["Single-Source Config & Local Content Layer (Zero DB)"]
        SiteCfg["src/config/site.ts & contact.ts\n(Verified Domain, Contact, Founder, Mission/Vision/Values)"]
        ServiceCfg["src/config/services.ts & capabilities.ts\n(6 Divisions, 38 Services, Tech Stack)"]
        TSContent["src/content/*\n(homepage, about, services/pages, industries,\nportfolio demos, case study demos)"]
        MDXContent["content/blog/*.mdx\n(6 Local Engineering Articles)"]
    end

    subgraph CoreLib["Core Libraries (src/lib/*)"]
        BlogEngine["src/lib/blog/\n(loader.ts, mdx-parser.ts)"]
        SeoEngine["src/lib/seo/ & src/lib/structured-data/\n(createPageMetadata, Organization, LocalBusiness,\nWebSite, Service, FAQ, Breadcrumb JSON-LD)"]
        Utils["src/lib/utils/cn.ts & url.ts\n(extendTailwindMerge typography-safe cn)"]
    end

    subgraph AppRouter["Next.js 16.5 App Router (106 Static / SSG Routes)"]
        Layout["src/app/layout.tsx\n(Self-hosted Fonts, SiteHeader, SiteFooter, Skip Link)"]
        Pages["37 page.tsx Entrypoints\n(○ Static & ● SSG via generateStaticParams)"]
        Crawl["robots.ts • sitemap.ts (99 URLs) • not-found.tsx • 21 HTTP 308 Redirects"]
    end

    subgraph Components["Component Architecture (74 .tsx Files)"]
        RSC["64 Server Components\n(Templates, Cards, HeroBackdrop, Architecture SVGs, MdxRenderer)"]
        Islands["10 'use client' Leaf Components\n(MegaMenu, MobileNav, NavLink, FaqAccordion, RevealOnScroll,\nFilters, Search, ShareBar, InquiryForm)"]
    end

    SiteCfg --> Pages
    SiteCfg --> SeoEngine
    ServiceCfg --> Pages
    TSContent --> Pages
    MDXContent --> BlogEngine --> Pages
    SeoEngine --> Pages
    Utils --> Components
    Layout --> Pages
    Pages --> RSC
    Pages --> Islands
```

- **Application & Rendering Strategy:** 100% Static (`○`) and Static Site Generation (`●` with `generateStaticParams` and `dynamicParams = false`). Zero runtime database calls or server state.
- **Content Architecture:** All official company/contact metadata is centralized in `src/config/site.ts` and `src/config/contact.ts`, eliminating duplicated hardcoded contact values across pages. Long-form editorial guides live in `content/blog/*.mdx`.
- **SEO Architecture:** Unified `createPageMetadata` factory + escaped `<JsonLd />` script injector tied to `siteConfig.url` (`https://genzdigital.me`).
- **Component Architecture:** Strict Server-Component-first boundary — `64` Server Components and only `10` small interactive `"use client"` leaves.

---

## 12. Project Folder Structure

Verified directly against the repository tree:

```text
GENZ DIGITAL/
├── .agents/skills/                    # Workspace engineering & visual craft skills
├── .env.example                       # Public environment variable template (https://genzdigital.me)
├── .gitignore                         # Exclusions (.next, node_modules, local env files)
├── AGENTS.md                          # Next.js 16 agent rules & local docs pointer
├── components.json                    # shadcn/ui (new-york, RSC, Lucide) config
├── eslint.config.mjs                  # ESLint 9 flat config (core-web-vitals + TS)
├── next.config.ts                     # Security headers, CSP, AVIF/WebP, caching, 21 HTTP 308 redirects
├── package.json & package-lock.json   # Manifest, scripts, and locked dependency tree
├── postcss.config.mjs                 # Tailwind CSS v4 PostCSS plugin
├── tsconfig.json                      # Strict TypeScript 5.9 compiler settings
├── vercel.json                        # Vercel deployment config (cleanUrls: true)
├── README.md                          # Master company & technical documentation (this file)
├── PROJECT_*.md                       # 6 comprehensive project audit & asset requirement docs
├── content/
│   └── blog/                          # 6 original educational .mdx articles
├── public/
│   └── images/
│       ├── brand/                     # genz-digital-logo.png, genz-digital-mark.png, genz-digital-og.png
│       ├── homepage/                  # 7 hero & 6-division conceptual visuals (1376x768)
│       └── services/                  # 6 infrastructure & physical security visuals (1376x768)
└── src/
    ├── app/                           # 37 page.tsx routes + layout, icons, robots.ts, sitemap.ts, not-found.tsx
    │   ├── about/                     # /about (12-section company, leadership, mission/vision/values)
    │   ├── blog/                      # /blog, /blog/[slug] (6), /blog/category/[category] (12)
    │   ├── case-studies/              # /case-studies, /case-studies/[slug] (8 labeled demos)
    │   ├── contact/                   # /contact (inquiry form + verified direct channels + FAQs)
    │   ├── design-system/             # /design-system (noindex internal visual specimen)
    │   ├── industries/                # /industries, /industries/[slug] (8 sectors)
    │   ├── portfolio/                 # /portfolio, /portfolio/[slug] (11 labeled demos)
    │   ├── privacy-policy/            # /privacy-policy (draft pending legal review)
    │   ├── services/                  # /services, [slug] (6), [slug]/[service] (19), 19 dedicated pages
    │   └── terms/                     # /terms (draft pending legal review)
    ├── components/                    # 74 .tsx files (64 Server Components + 10 Client Islands)
    │   ├── about/                     # 7 About page section modules
    │   ├── blog/                      # MdxRenderer, ArticleCard, BlogIndexBrowser, SocialShareBar, Template
    │   ├── case-studies/              # CaseStudyCard, CaseStudyBrowser, CaseStudyTemplate
    │   ├── contact/                   # ProjectInquiryForm
    │   ├── industries/                # IndustryIcon, IndustryCard, IndustryDetailTemplate
    │   ├── layout/                    # SiteHeader, SiteFooter, PagePlaceholder (unused scaffold)
    │   ├── navigation/                # ServicesMegaMenu, MobileNav, NavLink
    │   ├── portfolio/                 # ProjectCard, PortfolioGridBrowser, ProjectDetailTemplate
    │   ├── sections/home/             # 14 homepage modules incl. HeroArchitectureBackdrop & FaqAccordion
    │   ├── seo/                       # JsonLd
    │   ├── services/                  # 5 specialized division templates + IoT & Advisory inline SVGs
    │   └── ui/                        # 17 primitives incl. BrandLogo, Section, SectionHeader, RevealOnScroll
    ├── config/                        # site.ts, contact.ts, navigation.ts, services.ts, capabilities.ts, design-tokens.ts
    ├── content/                       # Typed static content catalogs (homepage, about, services, industries, projects, case-studies, blog)
    ├── lib/                           # blog/, seo/, structured-data/, utils/ (extendTailwindMerge cn)
    ├── styles/globals.css             # OKLCH palette, fluid typography, CSS-first motion & reduced-motion
    └── types/                         # Strict TypeScript interfaces (site, navigation, service, industry, content, case-study, blog, seo)
```

---

## 13. Website Pages & Routes

Verified via `next build` (`106` prerendered static/SSG routes; `99` canonical URLs emitted in `/sitemap.xml`):

| Route Group | URL Pattern | Count | Status & Highlights |
| --- | --- | :---: | --- |
| **Homepage** | `/` | `1` | `EXISTING` — 13 sections: Systems Architecture Hero, Company Intro, 6 Divisions, Featured Solutions, Why Choose, 8 Industries, Tech Stack, 3 Demo Projects, 7-Stage Process, Integrated Stack, Insights, FAQs, CTA. |
| **About Us** | `/about` | `1` | `EXISTING` — 12 sections: Hero, Company Intro + Corporate Profile (Founder `MD AL AMIN`, `5` team members, verified address/domain/hours + pending registration/2027 founding year), Purpose, Mission/Vision + **8 Core Values**, 6 Divisions, Philosophy, Innovation, Process, Why Choose, Capabilities, Industries, CTA. |
| **Services Hub** | `/services` | `1` | `EXISTING` — Master directory of all 6 divisions & 38 services (`CollectionPage` / `OfferCatalog` JSON-LD). |
| **Division Hubs** | `/services/[slug]` | `6` | `EXISTING` — Dedicated hub per business division. |
| **Dedicated Service Pages** | `/services/<canonical>` | `19` | `EXISTING` — Canonical landing pages for flagship services backed by `21` permanent `HTTP 308` redirects in `next.config.ts`. |
| **Catalog Sub-Services** | `/services/[slug]/[service]` | `19` | `EXISTING` — Remaining 19 catalog sub-services. |
| **Industries** | `/industries`, `/industries/[slug]` | `9` | `EXISTING` — Hub + 8 sector pages. |
| **Portfolio** | `/portfolio`, `/portfolio/[slug]` | `12` | `DEMO` — Hub + 11 clearly labeled **Reference Demonstration** projects (no fabricated clients). |
| **Case Studies** | `/case-studies`, `/case-studies/[slug]` | `9` | `DEMO` — Hub + 8 clearly labeled **Hypothetical Demonstration** studies (`publicationStatus: "hypothetical-demonstration"`). |
| **Blog & Insights** | `/blog`, `/blog/[slug]`, `/blog/category/[category]` | `19` | `EXISTING` — Hub + 6 original `.mdx` articles + 12 category archive pages. |
| **Contact** | `/contact` | `1` | `EXISTING` — Inquiry form (`mailto` handoff to `genzdigital081@gmail.com` or optional external endpoint) + verified clickable Address, Email, Phone, WhatsApp, Business Hours, Facebook + FAQs + `LocalBusiness` JSON-LD. |
| **Legal Pages** | `/privacy-policy`, `/terms` | `2` | `REQUIRES APPROVAL` — Static drafts with verified privacy contact email (`genzdigital081@gmail.com`) and explicit `Pending Verification` / not-yet-legally-reviewed notices. |
| **Design System** | `/design-system` | `1` | `EXISTING` — Internal UI specimen (`robots: noindex, follow`, excluded from sitemap). |
| **System / Meta** | `/robots.txt`, `/sitemap.xml`, `/_not-found`, `/icon.png`, `/apple-icon.png` | `6` | `EXISTING` — Standard crawl directives, XML sitemap, 404 recovery, and app icons. |

---

## 14. Component Documentation

Total components under `src/components/`: **`74` `.tsx` files** (`64` React Server Components + `10` `"use client"` leaf islands).

### Interactive Client Components (`10` Files)

| Component | Location | Responsibility |
| --- | --- | --- |
| `ServicesMegaMenu` | `src/components/navigation/services-mega-menu.tsx` | Accessible 6-division desktop mega-menu with keyboard `Escape` close & crawlable links. |
| `MobileNav` | `src/components/navigation/mobile-nav.tsx` | Slide-over mobile/tablet drawer with Services accordion and direct click-to-call, WhatsApp & email quick links. |
| `NavLink` | `src/components/navigation/nav-link.tsx` | Active pathname styling via `usePathname()`. |
| `FaqAccordion` | `src/components/sections/home/faq-accordion.tsx` | Expandable accessible FAQ disclosures (`aria-expanded`, `aria-controls`). |
| `RevealOnScroll` | `src/components/ui/reveal.tsx` | SSR-safe, zero-CLS `IntersectionObserver` scroll-reveal boundary (renders visible in initial HTML; reduced-motion compliant). |
| `PortfolioGridBrowser` | `src/components/portfolio/portfolio-grid-browser.tsx` | Client-side 11-category filter over SSR portfolio cards. |
| `CaseStudyBrowser` | `src/components/case-studies/case-study-browser.tsx` | Client-side 8-archetype filter over SSR case study cards. |
| `BlogIndexBrowser` | `src/components/blog/blog-index-browser.tsx` | Keyword search & 12-category filter on `/blog`. |
| `SocialShareBar` | `src/components/blog/social-share-bar.tsx` | Zero-tracker LinkedIn, X, Facebook share links + clipboard copy. |
| `ProjectInquiryForm` | `src/components/contact/project-inquiry-form.tsx` | Multi-service validated form with honeypot, dwell/cooldown guards, and transparent delivery states (`external-endpoint`, `mailto`, or `draft-only`). |

### Core Server Component Families (`64` Files)
- **Layout (`src/components/layout/`):** `SiteHeader` (sticky navigation + CTA), `SiteFooter` (verified address, click-to-email, click-to-call, WhatsApp, business hours, official Facebook link, navigation & copyright).
- **UI Primitives (`src/components/ui/`):** `Button`, `Card`, `Panel`, `Badge`, `Section`, `SectionHeader`, `Container`, `ActionLink`, `BrandLogo`, `ServiceIcon`, `Separator`, `FormField`, `Input`, `Select`, `Textarea`, `Checkbox`, `Label`.
- **Technical Visuals & Templates:** `HeroArchitectureBackdrop`, `IotArchitectureSvg`, `AdvisoryFrameworkSvg`, `MdxRenderer`, plus specialized templates for Services (`5`), Industries, Portfolio, Case Studies, About (`7`), and Homepage (`14`).

---

## 15. Design System

Defined in `src/styles/globals.css` and mirrored in `src/config/design-tokens.ts` (previewable at `/design-system`):

- **Color Architecture (OKLCH):** Light porcelain (`#FAFBFD`) and subtle mineral (`#F2F5FA`) reading bands alternating with obsidian-navy (`#04152E` / `#062750`) showcase bands; cobalt (`#2563EB`), cyan (`#0284C7` / `#38BDF8`), emerald (`#006B35` / `#22C572`), amber (`#9A5B04`), and crimson (`#E21713`) accents calibrated for WCAG 2.1 AA contrast.
- **Typography Scale:** Fluid `clamp()` utilities (`.text-display-2xl`, `.text-display-xl`, `.text-heading-lg`, `.text-heading-md`, `.text-heading-sm`, `.text-eyebrow`, `.text-body-lg`, `.text-body-md`, `.text-body-sm`). `src/lib/utils/cn.ts` uses `extendTailwindMerge` to register these utilities in `classGroups["font-size"]` so pairing them with `text-*` color utilities never strips font sizing.
- **Spacing & Containers:** `4px` base grid; section spacing presets (`none`, `compact`, `default`, `spacious`); container widths `prose` (`768px`), `narrow` (`1024px`), `default` (`1280px`), `wide` (`1440px`).
- **Responsive Breakpoints:** `sm` (`640px`), `md` (`768px`), `lg` (`1024px`), `xl` (`1280px`), `2xl` (`1536px`).
- **CSS-First Animations:** GPU-composited transitions (`transform`, `opacity`, SVG `stroke-dashoffset` via `.animate-signal-flow`, `.animate-pulse-subtle`, `.hover-lift`, `.genz-reveal`), all automatically neutralized under `@media (prefers-reduced-motion: reduce)`.

---

## 16. SEO Implementation

All canonical URLs, Open Graph URLs, JSON-LD `@id`s, `robots.txt`, and `sitemap.xml` now resolve to **`https://genzdigital.me`** (configurable via `NEXT_PUBLIC_SITE_URL`):

| SEO Layer | Status | Verified Implementation |
| --- | --- | --- |
| **Metadata & Titles** | `EXISTING` | Unique `<title>` (`title.template: "%s | GENZ DIGITAL"`) and `<meta name="description">` on every page via `createPageMetadata`. |
| **Canonical URLs** | `EXISTING` | Self-referencing canonical links on all pages pointing to `https://genzdigital.me/...` + `21` permanent `HTTP 308` redirects in `next.config.ts`. |
| **Open Graph & Twitter Cards** | `EXISTING` | `summary_large_image`, `og:type` (`website` / `article`), `og:url`, `og:image`, plus article timestamps/tags/authors on blog posts. |
| **XML Sitemap & Robots** | `EXISTING` | `src/app/sitemap.ts` emits `99` canonical HTTPS URLs (`0` `noindex` pages); `src/app/robots.ts` allows `/` and declares `Sitemap: https://genzdigital.me/sitemap.xml`. |
| **Structured Data (JSON-LD)** | `EXISTING` | `Organization` (with verified email, phone, address, Founder `MD AL AMIN`, `5` employees, Facebook `sameAs`, `ContactPoint`), `ProfessionalService` (`LocalBusiness` on `/contact` using strictly verified fields — zero fake ratings/hours), `WebSite`, `BreadcrumbList`, `Service`, `OfferCatalog`, `Article`, `TechArticle`, `CreativeWork`, `FAQPage`, `AboutPage`, `ContactPage`. |
| **Live Search Console Indexing** | `PENDING` | Post-deployment step: verify `https://genzdigital.me` in Google Search Console, submit `/sitemap.xml`, and validate with Google Rich Results Test. |

---

## 17. Performance Optimization

Verified against clean production builds (`next build` + `next start`) in headless Chrome Lighthouse:

| Route & Preset | Perf | A11y | Best Practices | SEO | FCP | LCP | TBT | CLS |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` **Mobile** | **100** | **100** | **100** | **100** | `1.1 s` | `1.5 s` | `60 ms` | `0` |
| `/` **Desktop** | **100** | **100** | **100** | **100** | `0.3 s` | `0.3 s` | `0 ms` | `0` |
| `/services/software-development` **Mobile** | **100** | **100** | **100** | **100** | `0.9 s` | `1.3 s` | `50 ms` | `0` |
| `/contact` **Mobile** | **100** | **100** | **100** | **100** | `0.9 s` | `0.9 s` | `20 ms` | `0` |

- **Image Optimization:** `100%` `next/image` (zero raw `<img>`), automatic AVIF/WebP negotiation (`minimumCacheTTL: 2592000`), `loading="eager"` + `fetchPriority="high"` on the hero LCP image (eliminating Next.js 16 deprecated `priority` competition on navbar logo), responsive `sizes`, and lazy loading below the fold.
- **Code Splitting & Caching:** Minimal client JS (`10` small islands), self-hosted `.woff2` fonts via `next/font/google`, `compress: true`, and `Cache-Control: public, max-age=31536000, immutable` on `/images/:path*`.

---

## 18. Security Overview

- **HTTP Security Headers (`next.config.ts`):** `Content-Security-Policy` (`default-src 'self'`, `object-src 'none'`, `frame-ancestors 'self'`, `upgrade-insecure-requests`), `Strict-Transport-Security` (`max-age=63072000; includeSubDomains; preload`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, and `poweredByHeader: false`.
- **Environment & Secret Hygiene:** Zero server secrets, database credentials, or private API keys exist in the repository; only 3 public `NEXT_PUBLIC_*` configuration variables are used.
- **Form & Content Safety:** Client-side validation, honeypot field (`companyWebsite`), `1.8s` dwell guard, `8s` submit cooldown, max length caps, escaped `<JsonLd />` serialization, safe React-element MDX rendering (zero `eval`), and `rel="noopener noreferrer"` on every `target="_blank"` link (Facebook, WhatsApp, share intents).

---

## 19. Accessibility

Verified at **100 / 100** Google Lighthouse Accessibility across audited desktop and mobile routes:

- **Semantic HTML:** Skip-to-main-content link (`#main-content`), single `<h1>` per page, logical `<h2>` → `<h3>` heading hierarchy, `<header>`, `<nav aria-label="...">`, `<main>`, `<section>`, `<article>`, `<aside>`, `<address>`, and `<footer>`.
- **Keyboard & Focus:** Full keyboard navigation across mega-menu, mobile drawer (`Escape` + focus restore), FAQ accordions, filter buttons (`aria-pressed`), and global `2px` `:focus-visible` cobalt rings.
- **ARIA & Forms:** `<fieldset>`/`<legend>`, `<label htmlFor>`, `aria-invalid`, `aria-describedby`, `role="alert"` errors, `aria-live="polite"` feedback, and full `prefers-reduced-motion` compliance.
- **Color Contrast:** WCAG 2.1 AA (`>= 4.5:1` body text, `>= 3:1` UI/large text) verified on both porcelain light and obsidian dark surfaces.

---

## 20. Installation Guide

### Prerequisites
- **Node.js:** `>= 20.9.0` (`package.json` `engines`)
- **npm:** Included with Node.js (`package-lock.json` committed)
- **Git**

### Setup
```bash
# 1. Clone the repository
git clone <repository-url>
cd "GENZ DIGITAL"

# 2. Install locked dependencies
npm ci

# 3. Copy the environment variable template
cp .env.example .env.local
# Windows PowerShell: Copy-Item .env.example .env.local

# 4. Run local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 21. Development Guide

Exact scripts verified from `package.json`:

| Task | Command | Description |
| --- | --- | --- |
| **Development Server** | `npm run dev` | Starts Next.js 16.5 with Turbopack (`next dev --turbopack`). |
| **Type Checking** | `npm run typecheck` | Strict TypeScript validation (`tsc --noEmit`). |
| **Linting** | `npm run lint` | ESLint 9 Core Web Vitals + TypeScript rules (`eslint .`). |
| **Production Build** | `npm run build` | Compiles and prerenders all `106` static/SSG routes (`next build`). |
| **Production Preview** | `npm run start` | Serves the compiled production build locally (`next start`). |

**Centralized Content Maintenance:**
- Update verified company/contact/social info in **one place**: `src/config/site.ts` (automatically propagates to Footer, Contact, About, Privacy Policy, Terms, Mobile Nav, SEO metadata, and JSON-LD).
- Add blog posts by placing `.mdx` files in `content/blog/<slug>.mdx`.

---

## 22. Build & Deployment

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

### Vercel Deployment (`vercel.json`)
1. Connect the repository to **Vercel** (`framework: "nextjs"`, `cleanUrls: true`).
2. Attach custom production domain **`genzdigital.me`** (`https://genzdigital.me`) and enable automatic HTTPS redirect.
3. Set Environment Variables in Vercel Project Settings:
   - `NEXT_PUBLIC_SITE_URL=https://genzdigital.me`
   - Optional: `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=<https-provider-url>` (for automatic backend-less form delivery; otherwise `/contact` cleanly uses `mailto:` handoff to `genzdigital081@gmail.com`).
4. Post-deploy verification: Check `https://genzdigital.me/robots.txt`, `https://genzdigital.me/sitemap.xml`, click-to-call (`01755081727`), WhatsApp (`https://wa.me/8801755081727`), email (`genzdigital081@gmail.com`), and submit sitemap to Google Search Console.

---

## 23. Environment Variables

Defined in `.env.example` (zero secrets or private keys are stored in code):

| Variable | Required | Default | Purpose |
| --- | :---: | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | `https://genzdigital.me` (`src/config/site.ts`) | Canonical domain (no trailing slash) for `metadataBase`, canonicals, OG/Twitter URLs, JSON-LD `@id`s, `robots.txt`, and `sitemap.xml`. |
| `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` | Optional | Unset (falls back to `mailto:` handoff) | External HTTPS endpoint (e.g., Formspree / Web3Forms) to enable automatic JSON `POST` form submission on `/contact`. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | `genzdigital081@gmail.com` (`src/config/site.ts`) | Overrides the recipient email used by the `/contact` `mailto:` handoff mode when no external endpoint is configured. |

---

## 24. Project Configuration

| File | Verified Configuration |
| --- | --- |
| `package.json` | Next.js `16.5.0`, React `19.3.1`, TypeScript `5.9.3`, Tailwind CSS `4.3.5`, `private: true`, Node `>=20.9.0`. |
| `next.config.ts` | `reactStrictMode: true`, `poweredByHeader: false`, `compress: true`, `trailingSlash: false`, AVIF/WebP images, strict CSP & security headers, immutable `/images/:path*` caching, `21` HTTP `308` redirects. |
| `tsconfig.json` | `target: ES2022`, `strict: true`, `allowJs: false`, `noUncheckedIndexedAccess: true`, `noFallthroughCasesInSwitch: true`, `noImplicitOverride: true`, `@/* -> ./src/*`. |
| `src/styles/globals.css` & `postcss.config.mjs` | Tailwind CSS v4 CSS-first `@theme inline` configuration + `@tailwindcss/postcss`. |
| `eslint.config.mjs` | Flat ESLint 9 with `eslint-config-next/core-web-vitals` & `eslint-config-next/typescript`. |
| `components.json` | shadcn/ui (`new-york`, `rsc: true`, `tsx: true`, `lucide`). |
| `vercel.json` | `framework: "nextjs"`, `cleanUrls: true`. |

---

## 25. Future Roadmap

| Area | Status | Next Steps |
| --- | --- | --- |
| **Company Governance Verification** | `PENDING` | Verify formal Company Registration / Trade License status and confirm official Founding Year (`2027` future date). |
| **Contact Form Automation** | `PENDING` | Optionally connect `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` (e.g., Formspree/Web3Forms) for one-click server-side email delivery without opening a local mail client, then narrow CSP `connect-src` / `form-action`. |
| **Team & Leadership Profiles** | `NOT PROVIDED` | Add Founder biography/skills (`MD AL AMIN`), other 4 team member profiles, and authentic team/office photography once supplied. |
| **Real Portfolio, Case Studies & Testimonials** | `NOT PROVIDED` | Replace `11` reference portfolio demos and `8` hypothetical case studies with client-authorized real projects, real screenshots/photos, and verified testimonials. |
| **Legal Counsel Finalization** | `REQUIRES APPROVAL` | Obtain legal review for `/privacy-policy` and `/terms`, publish official Effective Dates, and add Refund/Cookie policies if required. |
| **Visual Upgrade Phases 2 & 3** | `REQUIRES APPROVAL` | Homepage inline SVG visualizations (Integrated Stack, 7-Stage Process), Division card contrast polish, and dedicated service/industry/blog visuals. |
| **Additional Social Channels & Business Specs** | `NOT PROVIDED` | Add LinkedIn, Instagram, YouTube, or GitHub links once created; confirm business objectives, pricing/support policy, and operating days of the week. |

---

## 26. Known Limitations

1. **Future Founding Year (`2027` — `PENDING`):** Supplied founding year `2027` is in the future relative to `2026-12-09`; it is marked `Pending Verification` on `/about` and omitted from `Organization.foundingDate` JSON-LD until clarified.
2. **Company Registration & Legal Review (`PENDING` / `REQUIRES APPROVAL`):** Registration status is `Pending Verification`. Privacy Policy and Terms & Conditions are static drafts pending legal counsel review and official effective dates; Refund Policy and Cookie Policy have not been provided.
3. **Static Contact Form Without Backend Database (`EXISTING`):** By default, `/contact` performs honest client-side validation and `mailto:` email-client handoff to `genzdigital081@gmail.com` (plus copy-to-clipboard). No backend server stores submissions unless `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` is configured.
4. **Demonstration Portfolio & Case Studies (`DEMO`):** All `11` portfolio projects and `8` case studies are clearly labeled demonstrations; zero real client engagements, testimonials, certifications, or awards have been supplied yet.
5. **Missing Brand & Business Details (`NOT PROVIDED`):** Remaining 4 team members' profiles/portraits, real office/workspace/engineering photos, vector SVG logo, LinkedIn/Instagram/YouTube/GitHub URLs, operating days of the week, pricing model, payment methods, and customer support policy have not been provided.
6. **Technical Notes (`EXISTING`):** Static prerendering uses `'unsafe-inline'` in CSP `script-src`/`style-src` for Next.js hydration and JSON-LD; `src/components/layout/page-placeholder.tsx` is an unused scaffolding file not mounted on any route.

---

## 27. Contribution Guidelines

1. **Branching:** Create focused branches from `main` (e.g., `content/update-company-info`, `feat/add-real-case-study`).
2. **Engineering Guardrails:**
   - Default to React Server Components; keep `"use client"` strictly on small interactive leaf components.
   - Maintain single-source company/contact configuration in `src/config/site.ts` — never hardcode duplicate contact strings across pages.
   - Never fabricate client names, testimonials, certifications, registration numbers, legal approvals, or real team/office photos.
   - Use `next/image` for all images and `rel="noopener noreferrer"` for all external `target="_blank"` links.
3. **Mandatory Quality Gates Before Merging:**
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```
   Verify `0` TypeScript errors, `0` ESLint errors/warnings, clean `106/106` static route generation, valid clickable contact links, and responsive integrity across mobile/tablet/desktop.

---

## 28. License Information

- **Repository License Status (`EXISTING`):** Marked `"private": true` in `package.json`; no open-source `LICENSE` file is included in this repository.
- **Copyright:** `© GENZ DIGITAL. All Rights Reserved.`
- **Proprietary Assets:** All source code, technical documentation, written content, and official **GENZ DIGITAL** brand logo files (`public/images/brand/*`) are proprietary to **GENZ DIGITAL** and may not be redistributed or reused without prior written permission.
