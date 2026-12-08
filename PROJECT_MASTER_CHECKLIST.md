# GENZ DIGITAL — Master Information & Visual Asset Collection Checklist

**Document Type:** Single-Source Master Tracking Checklist  
**Project:** GENZ DIGITAL Corporate Website (`106` Static/SSG Routes)  
**Audit Date:** 2026-12-08  

> **ব্যবহারবিধি (How to Use This Checklist):**  
> এই একক তালিকাটি দেখে আপনি একে একে প্রয়োজনীয় সব তথ্য ও ছবি আমাদের দিতে পারবেন। কোনো তথ্য বা ছবি আমাদের কাছে পাঠালে আমরা সেটির Status `Pending` থেকে `Received`-এ আপডেট করব। যেসব আইটেম ইতোমধ্যে প্রজেক্টে আছে সেগুলো `Available in Project` হিসেবে দেখানো হয়েছে।

---

## Executive Tally (At a Glance)

| Metric | Count |
| --- | :---: |
| **Total Master Checklist Items** | **50** (`28` Information + `22` Image/Visual Assets) |
| **Already Available in Project** (`Available in Project`) | **15** (`10` Information + `5` Asset Groups [`18` image files + `3` SVGs]) |
| **Missing — User Must Provide** (`Pending`) | **25** (`18` Information + `7` Visual Asset Groups) |
| **Agent Can Create** (`Agent Can Create`) | **6** (Visual Asset Groups) |
| **Agent Can Research / Source** (`Agent Can Source`) | **4** (Visual Asset Groups) |
| **Critical Launch-Blocking Items** (`Priority = Critical` & `Pending`) | **7** (`INFO-11`, `INFO-12`, `INFO-13`, `INFO-14`, `INFO-15`, `INFO-18`, `INFO-27`) |

---

## Part 1: Master Information & Content Checklist (`28` Items)

| No. | ID | Required Information / Content | Purpose | Related Page(s) | Exact File Location(s) | Who Provides It | Priority | Status |
| :---: | --- | --- | --- | --- | --- | --- | :---: | :---: |
| 01 | `INFO-01` | Official Brand Name (`GENZ DIGITAL`) | Brand identity across UI & SEO | All Pages | `src/config/site.ts` | User (Confirmed) | Critical | Available in Project |
| 02 | `INFO-02` | Company Introduction & Overview | Core positioning & narrative | Home, About, Contact, Footer | `src/config/site.ts`, `src/content/homepage/index.ts`, `src/content/about/index.ts` | User (Review & Sign-Off) | High | Available in Project |
| 03 | `INFO-03` | Company Mission, Vision & Purpose | Corporate direction & authority | About | `src/content/about/index.ts` | User (Review & Sign-Off) | High | Available in Project |
| 04 | `INFO-04` | Engineering Philosophy, Values & USPs | Enterprise differentiation | Home, About | `src/content/homepage/index.ts`, `src/content/about/index.ts` | User (Review & Sign-Off) | Medium | Available in Project |
| 05 | `INFO-05` | 7-Stage Solution Delivery Process | Operational transparency | Home, About, Services | `src/content/homepage/index.ts`, `src/content/about/index.ts` | User (Review & Sign-Off) | Medium | Available in Project |
| 06 | `INFO-06` | 6 Divisions & 38 Service Specifications | Core commercial offering | Services (45 routes) | `src/config/services.ts`, `src/content/services/` | User (Review & Sign-Off) | High | Available in Project |
| 07 | `INFO-07` | 8 Target Industries Content | Sector-specific positioning | Industries (9 routes), Home, About | `src/content/industries/*.ts` | User (Review & Sign-Off) | Medium | Available in Project |
| 08 | `INFO-08` | Approved Technology Stack & Capabilities | Technical credibility | Home, About, Service Pages | `src/config/capabilities.ts` | User (Review & Sign-Off) | Medium | Available in Project |
| 09 | `INFO-09` | Frequently Asked Questions (FAQs) | Pre-sales clarity & FAQ schema | Home, Services, Contact, Details | `src/content/homepage/index.ts`, `src/config/contact.ts`, `src/content/services/services-page.ts` | User (Review & Expand) | Medium | Available in Project |
| 10 | `INFO-10` | 6 Initial Blog Articles & 12 Categories | Technical SEO & thought leadership | Blog (19 routes), Home | `content/blog/*.mdx`, `src/content/blog/categories.ts` | Agent / User Review | Low | Available in Project |
| 11 | `INFO-11` | **Final Production Website Domain URL** | Canonical URLs, Sitemap, Robots, OG, JSON-LD | All Pages | `.env.example`, `src/config/site.ts` | **User** | **Critical** | **Pending** |
| 12 | `INFO-12` | **Official Legal Entity Name & Business Registration** | Legal identity, copyright, Terms & About profile | Footer, About, Terms, JSON-LD | `src/config/site.ts`, `src/content/about/index.ts`, `src/app/terms/page.tsx` | **User** | **Critical** | **Pending** |
| 13 | `INFO-13` | **Official Physical Business Address(es)** | Local trust, Contact/Footer info & `LocalBusiness` schema | Footer, Contact, About, JSON-LD | `src/config/site.ts`, `src/config/contact.ts`, `src/content/about/index.ts` | **User** | **Critical** | **Pending** |
| 14 | `INFO-14` | **Official Business Email Address(es)** | Lead inquiries, mailto fallback, privacy contact | Footer, Contact, Privacy Policy | `src/config/site.ts`, `src/config/contact.ts`, `.env.example`, `src/app/privacy-policy/page.tsx` | **User** | **Critical** | **Pending** |
| 15 | `INFO-15` | **Official Business Telephone Number(s)** | Direct voice consultation | Footer, Contact | `src/config/site.ts`, `src/config/contact.ts` | **User** | **Critical** | **Pending** |
| 16 | `INFO-16` | **Official WhatsApp Business Number** | Fast Bangladesh/global business messaging | Contact, Footer (optional) | `src/config/site.ts`, `src/config/contact.ts` | **User** | High | **Pending** |
| 17 | `INFO-17` | **Official Business / Consultation Hours** | Set response expectations & `LocalBusiness` schema | Contact, JSON-LD | `src/config/contact.ts` | **User** | High | **Pending** |
| 18 | `INFO-18` | **Live Contact Form Delivery Setup** (External HTTPS Endpoint or Verified Mailto) | Turn `/contact` form from `draft-only` into live lead capture | Contact | `.env.example`, `src/config/contact.ts` | **User** | **Critical** | **Pending** |
| 19 | `INFO-19` | **Official Social Media Profile URLs** (LinkedIn, Facebook, X, GitHub, YouTube) | Replace 5 non-clickable placeholder chips & add `sameAs` schema | Footer, Contact, JSON-LD | `src/config/site.ts`, `src/components/layout/site-footer.tsx`, `src/app/contact/page.tsx` | **User** | High | **Pending** |
| 20 | `INFO-20` | **Verified Founding Year, Company History & Dated Milestones** | Replace 2 corporate profile placeholders on About | About | `src/content/about/index.ts` | **User** | High | **Pending** |
| 21 | `INFO-21` | **Verified Team Size / Organization Structure** | Replace team size placeholder on About | About | `src/content/about/index.ts` | **User** | Medium | **Pending** |
| 22 | `INFO-22` | **Founder, CEO & Team Profiles** (Names, Designations, Bios, Expertise) | Build authentic Team/Leadership section & optional named blog authors | About, Blog | `src/content/about/index.ts`, `src/app/about/page.tsx`, `src/content/blog/authors.ts` | **User** | High | **Pending** |
| 23 | `INFO-23` | **Real Client Projects for Portfolio** (with Public Display Permission) | Replace/augment 11 labeled demo projects | Home, Portfolio (12 routes) | `src/content/projects/*.ts`, `src/content/homepage/index.ts` | **User** | High | **Pending** |
| 24 | `INFO-24` | **Real Client Case Studies** (with Measured Results & Permission) | Replace/augment 8 hypothetical demo case studies | Case Studies (9 routes) | `src/content/case-studies/*.ts` | **User** | High | **Pending** |
| 25 | `INFO-25` | **Verified Client Testimonials & Feedback** | Authentic social proof (zero fabricated reviews) | Home, About, Portfolio, Case Studies | New verified testimonials block once received | **User** | Medium | **Pending** |
| 26 | `INFO-26` | **Official Accreditations, Certifications, Awards & Partner Tiers** | Replace accreditation placeholder on About (only if held) | About | `src/content/about/index.ts` | **User** | Medium | **Pending** |
| 27 | `INFO-27` | **Legal Policies Finalization** (Effective Dates & Counsel Review) | Remove `[Placeholder — Insert Official Effective Date]` & review disclaimer | Privacy Policy, Terms | `src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx` | **User** | **Critical** | **Pending** |
| 28 | `INFO-28` | **Pricing Policy, Support SLA Channels & Named Blog Author Preference** | Commercial clarity & post-deployment support info | Services, Contact, Blog | `src/config/contact.ts`, `src/content/blog/authors.ts` | **User** (Optional) | Low | **Pending** |

---

## Part 2: Master Image & Visual Asset Checklist (`22` Asset Groups)

| No. | ID | Required Image / Visual Asset | Purpose | Related Page(s) | Exact File / Target Location | Who Provides It | Priority | Status |
| :---: | --- | --- | --- | --- | --- | --- | :---: | :---: |
| 29 | `ASSET-01` | Official Horizontal Brand Logo (`1017×217` PNG) | Primary brand mark in Header, Footer & JSON-LD | All Pages | `public/images/brand/genz-digital-logo.png` | User (Provided) | Critical | Available in Project |
| 30 | `ASSET-02` | Official Square Brand Emblem (`1024×1024` PNG) | Compact emblem in Hero Command Frame & mark slots | Home, Design System | `public/images/brand/genz-digital-mark.png` | User (Provided) | Critical | Available in Project |
| 31 | `ASSET-03` | Favicon & Apple Touch Icon (`512×512`, `180×180` PNG) | Browser tab icon & iOS bookmark icon | All Pages | `src/app/icon.png`, `src/app/apple-icon.png` | Agent / User (Active) | High | Available in Project |
| 32 | `ASSET-04` | Default Open Graph Social Card (`1200×630` PNG) | Default social share preview | All Pages | `public/images/brand/genz-digital-og.png` | Agent / User (Active) | High | Available in Project |
| 33 | `ASSET-05` | Core Homepage & Primary Service Visuals (`13` JPEGs `1376×768` + `3` Inline SVGs) | Flagship Hero, 6 Divisions, 10 Primary Service visuals & SVG diagrams | Home, About, Services | `public/images/homepage/*` (7), `public/images/services/*` (6) | Agent (Active) | High | Available in Project |
| 34 | `ASSET-06` | **Official Master Vector Logo Files (SVG / AI / EPS)** | Infinite sharpness & master source for dark/print variants | All Pages | `public/images/brand/` | **User** | High | **Pending** |
| 35 | `ASSET-07` | **Founder / CEO Official Portrait Photo(s)** | Executive leadership credibility | About | `public/images/team/` | **User** | High | **Pending** |
| 36 | `ASSET-08` | **Core Engineering & Management Team Portraits** | Team section & named blog author avatars | About, Blog | `public/images/team/` | **User** | High | **Pending** |
| 37 | `ASSET-09` | **Real Office, Workspace & Team Environment Photos** | Authentic Bangladesh office presence | About, Contact, Home | `public/images/company/` | **User** | Medium | **Pending** |
| 38 | `ASSET-10` | **Real Client Software, Web, Mobile & Dashboard Screenshots** | Proof of shipped software/AI work (with permission) | Home, Portfolio, Case Studies | `public/images/portfolio/` | **User** | High | **Pending** |
| 39 | `ASSET-11` | **Real On-Site Data Center, Network, CCTV, Access & IoT Photos (incl. Before/After)** | Proof of real physical engineering deployments (with permission) | Portfolio, Case Studies, Services | `public/images/portfolio/` | **User** | High | **Pending** |
| 40 | `ASSET-12` | **Authorized Client, OEM Partner & Accreditation Logos** | Verified trust badges (only if authorized) | Home, About, Services | `public/images/partners/` | **User** (Optional) | Low | **Pending** |
| 41 | `ASSET-13` | Brand Logo Variations (Dark-Surface Reversed SVG/PNG + `favicon.ico`) | Native dark-background rendering without white pill plate | All Pages (Footer/Dark Bands) | `public/images/brand/`, `src/app/` | Agent (from Official Logo) | Medium | Agent Can Create |
| 42 | `ASSET-14` | Bespoke Inline SVG Technical Architecture Diagrams | Homepage 5-layer stack, 7-stage process & service blueprints | Home, Services | `src/components/sections/home/`, `src/components/services/` | Agent | Medium | Agent Can Create |
| 43 | `ASSET-15` | Page-Specific Open Graph Social Cards (`1200×630`) | Tailored social share previews for core hubs | About, Services, Industries, Portfolio, Case Studies, Blog, Contact | `public/images/og/` | Agent | Medium | Agent Can Create |
| 44 | `ASSET-16` | Subtle Architectural Background Patterns & Contact/CTA Graphics | Visual depth with zero heavy image payload | Home, Contact, Services | `src/components/` & `src/styles/globals.css` | Agent | Low | Agent Can Create |
| 45 | `ASSET-17` | In-Article Blog Technical Diagrams & Concept Visuals | Visual clarity for engineering guides | Blog Articles (6+) | `public/images/blog/` or Inline SVG | Agent | Low | Agent Can Create |
| 46 | `ASSET-18` | Conceptual Reference Architecture Blueprint Graphics (Demo Entries Only) | Replace repetitive JPEG reuse in demo Case Study galleries | Portfolio Demos, Case Study Demos | `public/images/demos/` or Inline SVG | Agent | Low | Agent Can Create |
| 47 | `ASSET-19` | Distinct Visuals for 9 Reused Canonical Service Pages | Eliminate image repetition across `web`, `mobile`, `ai-*`, `cv`, `video-analytics`, `access-control`, `smart-automation`, `it-consultancy` | 9 Canonical Service Pages | `public/images/services/` | Agent (Licensed Stock) / User | Medium | Agent Can Source |
| 48 | `ASSET-20` | Dedicated Sector Visuals for 8 Industry Pages | Replace shared service JPEGs across all 8 industries | `/industries/[slug]` (8) | `public/images/industries/` | Agent (Licensed Stock) / User | Medium | Agent Can Source |
| 49 | `ASSET-21` | Unique Cover Images for 6 Published Blog Posts (+ future posts) | Prevent duplicate covers across `/blog` & service cards | `/blog`, `/blog/[slug]` (6+) | `public/images/blog/` | Agent (Licensed Stock) / Agent Create | Medium | Agent Can Source |
| 50 | `ASSET-22` | Generic Editorial Supporting Visuals for Contact / About *(Optional)* | Optional fallback if real office photos are deferred | Contact, About | `public/images/editorial/` | Agent (Licensed Stock — Optional) | Low | Agent Can Source |
