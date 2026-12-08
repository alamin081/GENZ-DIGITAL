# GENZ DIGITAL — Page-by-Page Requirement & Content Audit

**Document Type:** Complete Page-by-Page Structure, Content, Visual Asset & Gap Mapping  
**Project:** GENZ DIGITAL Corporate Website (`106` Prerendered Routes: `99` Indexable Canonical Pages + `1` `noindex` Design System + `6` System/Icon Routes)  
**Audit Date:** 2026-12-08

> **ব্যাখ্যা (Guide):** এই ডকুমেন্টে GENZ DIGITAL ওয়েবসাইটের প্রতিটি প্রকৃত Page এবং Section বিশ্লেষণ করে দেখানো হয়েছে: কী ইতোমধ্যে তৈরি আছে, কোন তথ্য বা ছবি প্রয়োজন, কে সেটি দেবে (`User` / `Agent Create` / `Agent Source`), এবং Priority কত।

---

## 1. Global Layout & Technical SEO Shell (All 106 Routes)

| Page / Scope | Section / Component | File Location | Required Information | Required Image / Asset | Provider | Priority |
| --- | --- | --- | --- | --- | --- | :---: |
| **Global Header** | Brand Mark, Primary Nav, Services Mega Menu, Mobile Drawer, CTA | `src/components/layout/site-header.tsx`, `src/config/navigation.ts` | Verified brand name (`INFO-01` — Available) | Official logo (`ASSET-01` — Available); Vector SVG master (`ASSET-06`) | User (Vector SVG optional upgrade) | High |
| **Global Footer** | Brand Info, 6 Service Links, Navigation, Social Channels, Contact Info, Copyright | `src/components/layout/site-footer.tsx`, `src/config/site.ts` | Legal Entity Name (`INFO-12`), Office Address (`INFO-13`), Email (`INFO-14`), Phone (`INFO-15`), WhatsApp (`INFO-16`), 5 Social URLs (`INFO-19`) | Official dark-surface reversed logo (`ASSET-13` — optional upgrade over current white plate) | **User** (Info) / **Agent Create** (Dark Logo Variant) | **Critical** |
| **Global SEO & Schema** | `<head>` Metadata, Canonical, OG/Twitter, `robots.ts`, `sitemap.ts`, JSON-LD | `src/app/layout.tsx`, `src/lib/seo/metadata.ts`, `src/lib/structured-data/schemas.ts`, `.env.example` | Verified Production Domain `NEXT_PUBLIC_SITE_URL` (`INFO-11`), Address & Hours for `LocalBusiness` (`INFO-13`, `INFO-17`), Social URLs for `Organization.sameAs` (`INFO-19`) | Favicon & Apple Icon (`ASSET-03` — Available), Default OG (`ASSET-04` — Available), Per-page OG cards (`ASSET-15`) | **User** (Domain/Address/Socials) / **Agent Create** (`ASSET-15`) | **Critical** |

---

## 2. Homepage (`/`) — `src/app/page.tsx` (13 Sections)

| Page Name | Section | File Location | Required Information | Required Image / Asset | Provider | Priority |
| --- | --- | --- | --- | --- | --- | :---: |
| **Homepage** | 1. Flagship Hero (`HeroSection`) | `src/components/sections/home/hero-section.tsx` | Headline, value prop, CTAs, 4 scope highlights (`INFO-02` — Available) | Hero image (`hero-systems.jpg` — Available) + `HeroArchitectureBackdrop` SVG (Available) + Brand mark (`ASSET-02` — Available) | Available (User review only) | High |
| **Homepage** | 2. Company Intro (`CompanyIntroSection`) | `src/components/sections/home/company-intro-section.tsx` | Company overview & 3 pillars (`INFO-02` — Available) | Optional real office/team photo (`ASSET-09`) if desired | User (Optional) | Medium |
| **Homepage** | 3. Six Core Divisions (`DivisionsSection`) | `src/components/sections/home/divisions-section.tsx` | 6 division summaries & sub-services (`INFO-06` — Available) | 6 division images (`division-*.jpg` — Available) | Available (User review) | High |
| **Homepage** | 4. Featured Solutions (`FeaturedSolutionsSection`) | `src/components/sections/home/featured-solutions-section.tsx` | 8 flagship solutions (`INFO-06` — Available) | Lucide vector icons (Available) | Available | Medium |
| **Homepage** | 5. Why Choose GENZ DIGITAL (`WhyChooseSection`) | `src/components/sections/home/why-choose-section.tsx` | 6 differentiators & USPs (`INFO-04` — Available) | Clean typography/numbers (Available) | Available (User review) | Medium |
| **Homepage** | 6. Industries We Serve (`IndustriesSection`) | `src/components/sections/home/industries-section.tsx` | 8 sector cards (`INFO-07` — Available) | Lucide sector icons (Available) | Available | Medium |
| **Homepage** | 7. Technology Stack (`TechnologyStackSection`) | `src/components/sections/home/technology-stack-section.tsx` | Approved 4-group tech stack (`INFO-08` — Available) | Monospace capability badges (Available) | Available (User verification) | Medium |
| **Homepage** | 8. Featured Projects (`FeaturedProjectsSection`) | `src/components/sections/home/featured-projects-section.tsx` | Currently 3 labeled Reference Demos — needs **Real Client Projects** (`INFO-23`) | Real project screenshots/deployment photos (`ASSET-10`, `ASSET-11`) | **User** | **High** |
| **Homepage** | 9. Delivery Process (`ProcessSection`) | `src/components/sections/home/process-section.tsx` | 7-stage process (`INFO-05` — Available) | Optional custom 7-stage inline SVG connector (`ASSET-14`) | Agent Create | Low |
| **Homepage** | 10. Integrated Approach (`IntegratedApproachSection`) | `src/components/sections/home/integrated-approach-section.tsx` | 5-layer stack explanation (`INFO-02` — Available) | Optional bespoke 5-layer inline SVG diagram (`ASSET-14`) | Agent Create | Medium |
| **Homepage** | 11. Engineering Insights (`InsightsSection`) | `src/components/sections/home/insights-section.tsx` | 3 featured blog previews (`INFO-10` — Available) | Text cards (optional article thumbnails via `ASSET-21`) | Available / Agent Source | Low |
| **Homepage** | 12. FAQ (`FaqSection`) | `src/components/sections/home/faq-section.tsx` | 6 homepage FAQs (`INFO-09` — Available) | None required | Available (User review) | Medium |
| **Homepage** | 13. Final CTA (`FinalCtaSection`) | `src/components/sections/home/final-cta-section.tsx` | Consultation CTA copy (`INFO-02` — Available) | Optional subtle SVG accent (`ASSET-16`) | Available / Agent Create | Low |
| **Homepage** | *(Not Yet Present)* Client Testimonials / Trust Logos | N/A (Omitted to avoid fake data) | Verified Client Testimonials (`INFO-25`) & Authorized Client/Partner Logos (`ASSET-12`) | Client / Partner Logos (`ASSET-12`) | **User** (Optional until available) | Medium |

---

## 3. About Us (`/about`) — `src/app/about/page.tsx` (12 Sections)

| Page Name | Section | File Location | Required Information | Required Image / Asset | Provider | Priority |
| --- | --- | --- | --- | --- | --- | :---: |
| **About** | 1. Hero (`AboutHero`) | `src/components/about/about-hero.tsx` | Positioning & structural counts (`INFO-02` — Available) | Currently reuses `hero-systems.jpg`; better with real office/team hero (`ASSET-09`) | User (Optional upgrade) | Medium |
| **About** | 2. Company Intro & Editable Corporate Profile (`AboutCompanyIntro`) | `src/components/about/about-company-intro.tsx`, `src/content/about/index.ts` | **6 Active Placeholders:** Founding Year (`INFO-20`), Team Size (`INFO-21`), Office Address (`INFO-13`), Leadership & Legal Registration (`INFO-12`, `INFO-22`), Milestones (`INFO-20`), Accreditations (`INFO-26`) | Currently uses `infra-enterprise.jpg`; ideal slot for **Real Office / Workspace Photo** (`ASSET-09`) | **User** | **Critical** |
| **About** | 3–4. Purpose, Mission & Vision (`AboutPurposeAndMission`) | `src/components/about/about-purpose-mission.tsx` | Purpose, Mission & Vision statements (`INFO-03` — Available) | None required | User (Review & Sign-Off) | High |
| **About** | 5. Six Divisions (`AboutDivisions`) | `src/components/about/about-divisions.tsx` | 6 divisions summary (`INFO-06` — Available) | Icons & cards (Available) | Available | Medium |
| **About** | 6–7. Engineering Philosophy & Innovation (`AboutPhilosophyAndInnovation`) | `src/components/about/about-philosophy-innovation.tsx` | 6 principles & 4 innovation pillars (`INFO-04` — Available) | Uses `division-ai.jpg` (Available) | Available | Medium |
| **About** | 8–9. Process & Why Choose (`AboutProcessAndWhy`) | `src/components/about/about-process-why.tsx` | 7 stages (`INFO-05`) & 6 reasons (`INFO-04` — Available) | Uses `division-datacenter.jpg` (Available; can swap with `ASSET-09` real facility/team work photo) | Available / User | Medium |
| **About** | 10–12. Capabilities, Industries & CTA (`AboutCapabilitiesIndustriesCta`) | `src/components/about/about-capabilities-industries.tsx` | Capabilities (`INFO-08`), Industries (`INFO-07`), CTA | None required | Available | Low |
| **About** | *(Missing Section)* Founder, Leadership & Team | `src/app/about/page.tsx` (Not built yet due to zero real bios/photos) | Founder, CEO, Leadership & Core Team Names, Designations, Bios, Skills (`INFO-22`) | **Official Founder Portrait** (`ASSET-07`) & **Official Team Photos** (`ASSET-08`) | **User** | **High** |

---

## 4. Services Ecosystem (`45` Routes Total)

| Page Group | Route(s) & Count | File Location(s) | Required Information | Required Image / Asset | Provider | Priority |
| --- | --- | --- | --- | --- | --- | :---: |
| **Services Hub** | `/services` (`1`) | `src/app/services/page.tsx`, `src/content/services/services-page.ts` | Hub intro, 6 divisions, 38 service cards, FAQs (`INFO-06`, `INFO-09` — Available); Pricing policy confirmation (`INFO-28`) | 6 division images (Available); dedicated OG card (`ASSET-15`) | User (Confirm scope/pricing) / Agent Create (`ASSET-15`) | High |
| **Division Landing Pages** | `/services/[slug]` (`6`) | `src/app/services/[slug]/page.tsx`, `src/content/services/catalog.ts` | 6 division deep dives (`INFO-06` — Available) | 6 division visuals (`division-*.jpg` — Available) | Available (User review) | Medium |
| **10 Canonical Service Pages with Dedicated Visuals** | `/services/software-development`, `/services/data-center-solutions`, `/services/it-infrastructure`, `/services/network-infrastructure`, `/services/cloud-infrastructure`, `/services/cctv-solutions`, `/services/custom-cctv-solutions`, `/services/biometric-access-control`, `/services/iot-solutions`, `/services/cybersecurity` (`10`) | `src/app/services/*/page.tsx`, `src/content/services/pages/*.ts` | Full service copy, deliverables, process, FAQs (`INFO-06` — Available); note `ServiceLandingTemplate` has 1 labeled sample demonstration block per page -> optional real project link (`INFO-23`) | Dedicated visuals already assigned (`ASSET-05` — Available); `iot-architecture-svg.tsx` & `advisory-framework-svg.tsx` (Available); optional real field photos (`ASSET-11`) & extra SVGs (`ASSET-14`) | User (Review + optional real photos) / Agent Create (`ASSET-14`) | Medium |
| **9 Canonical Service Pages Reusing Generic Visuals** | `/services/web-development`, `/services/mobile-app-development`, `/services/ai-solutions`, `/services/ai-automation`, `/services/computer-vision`, `/services/video-analytics`, `/services/access-control-systems`, `/services/smart-automation`, `/services/it-consultancy` (`9`) | `src/app/services/*/page.tsx`, `src/content/services/pages/*.ts` | Full service copy (`INFO-06` — Available); optional real project showcase (`INFO-23`) | **9 Distinct Service-Specific Visuals** (`ASSET-19`) to replace repeated division JPEGs | **Agent Source** (Licensed stock) or **User** (Real work photos) | Medium |
| **Additional Catalog Sub-Services** | `/services/[slug]/[service]` (`19`) | `src/app/services/[slug]/[service]/page.tsx`, `src/content/services/catalog.ts` | 19 sub-service descriptions, features, use cases (`INFO-06` — Available) | Currently inherits parent division image; optional bespoke technical SVGs (`ASSET-14`) | Available / Agent Create | Low |

---

## 5. Industries Ecosystem (`9` Routes Total)

| Page Group | Route(s) & Count | File Location(s) | Required Information | Required Image / Asset | Provider | Priority |
| --- | --- | --- | --- | --- | --- | :---: |
| **Industries Hub** | `/industries` (`1`) | `src/app/industries/page.tsx`, `src/content/industries/index.ts` | Cross-sector overview & 8 sector summaries (`INFO-07` — Available) | Sector icons (Available); dedicated OG card (`ASSET-15`) | Available / Agent Create | Low |
| **Industry Detail Pages** | `/industries/[slug]` (`8`: Corporate, Manufacturing, Healthcare, Education, Retail, Banking/Finance, Government, Smart Buildings) | `src/app/industries/[slug]/page.tsx`, `src/content/industries/*.ts` | Sector challenges, solutions, compliance, FAQs (`INFO-07` — Available) | **8 Dedicated Industry Hero Images** (`ASSET-20`) — currently all 8 reuse generic division/service JPEGs | **Agent Source** (Royalty-free sector imagery) or **User** | Medium |

---

## 6. Portfolio & Case Studies (`21` Routes Total)

| Page Group | Route(s) & Count | File Location(s) | Required Information | Required Image / Asset | Provider | Priority |
| --- | --- | --- | --- | --- | --- | :---: |
| **Portfolio Hub** | `/portfolio` (`1`) | `src/app/portfolio/page.tsx`, `src/content/projects/index.ts` | Currently displays Transparency Notice + 11 labeled Reference Demos; needs **Real Client Portfolio Summary** (`INFO-23`) | Dedicated OG card (`ASSET-15`); real project thumbnails (`ASSET-10`, `ASSET-11`) | **User** (Projects & Photos) / Agent Create (`ASSET-15`) | **High** |
| **Portfolio Project Details** | `/portfolio/[slug]` (`11`) | `src/app/portfolio/[slug]/page.tsx`, `src/content/projects/software-ai-projects.ts`, `infra-security-projects.ts` | **All 11 entries are Demonstration Projects.** Needs real client projects (`INFO-23`: challenge, solution, stack, results, client display permission) + optional client testimonials (`INFO-25`) | **Real Software/Web/Mobile/Dashboard Screenshots** (`ASSET-10`) & **Real On-Site Deployment Photos** (`ASSET-11`) | **User** | **High** |
| **Case Studies Hub** | `/case-studies` (`1`) | `src/app/case-studies/page.tsx`, `src/content/case-studies/index.ts` | Currently displays Transparency Notice + 8 labeled Hypothetical Demonstrations; needs **Verified Client Case Studies** (`INFO-24`) | Dedicated OG card (`ASSET-15`); real cover images (`ASSET-10`, `ASSET-11`) | **User** (Case Studies & Photos) / Agent Create (`ASSET-15`) | **High** |
| **Case Study Details** | `/case-studies/[slug]` (`8`) | `src/app/case-studies/[slug]/page.tsx`, `src/content/case-studies/*.ts` | **All 8 entries have `publicationStatus: "hypothetical-demonstration"`.** Needs real verified case study data & KPIs (`INFO-24`) + client feedback (`INFO-25`) | Each detail page has **1 Hero + 3 Gallery images** (`32` total image slots currently reusing the 13 generic JPEGs!) -> needs real project photos/before-afters (`ASSET-10`, `ASSET-11`) or distinct conceptual blueprint graphics (`ASSET-18`) while in demo state | **User** (Real Studies) / **Agent Create** (`ASSET-18` for demos) | **High** |

---

## 7. Blog & Insights (`19` Routes Total)

| Page Group | Route(s) & Count | File Location(s) | Required Information | Required Image / Asset | Provider | Priority |
| --- | --- | --- | --- | --- | --- | :---: |
| **Blog Hub** | `/blog` (`1`) | `src/app/blog/page.tsx` | Searchable hub for 6 articles & 12 categories (`INFO-10` — Available) | Dedicated OG card (`ASSET-15`) | Available / Agent Create | Low |
| **Blog Article Pages** | `/blog/[slug]` (`6`) | `src/app/blog/[slug]/page.tsx`, `content/blog/*.mdx`, `src/content/blog/authors.ts` | 6 original MDX articles (`INFO-10` — Available); optional **Named Real Author Bios** (`INFO-22`, `INFO-28`) to upgrade generic team authors | **6 Unique Blog Cover Images** (`ASSET-21` — currently reuse homepage/service JPEGs) + optional in-article technical SVG diagrams (`ASSET-17`) + real author avatars (`ASSET-08`) | **Agent Source** (`ASSET-21`) / **Agent Create** (`ASSET-17`) / **User** (`ASSET-08` optional) | Medium |
| **Blog Category Archives** | `/blog/category/[category]` (`12`) | `src/app/blog/category/[category]/page.tsx`, `src/content/blog/categories.ts` | All 12 category descriptions exist (`INFO-10` — Available); **6 categories have `0` primary articles** (`artificial-intelligence`, `computer-vision`, `it-infrastructure`, `cctv-surveillance`, `iot-smart-automation`, `technology-trends`) — only shown via secondary tags | 1 cover image per future article (`ASSET-21`) | Agent + User Topic Approval | Low |

---

## 8. Contact, Legal & System Pages (`5` Routes Total)

| Page Name | Route | File Location | Required Information | Required Image / Asset | Provider | Priority |
| --- | --- | --- | --- | --- | --- | :---: |
| **Contact Page** | `/contact` | `src/app/contact/page.tsx`, `src/config/contact.ts`, `src/components/contact/project-inquiry-form.tsx` | **Critical Missing Items:** Office Address (`INFO-13`), Business Email (`INFO-14`), Phone (`INFO-15`), WhatsApp (`INFO-16`), Business Hours (`INFO-17`), Live Form Endpoint / Mailto (`INFO-18`), Social URLs (`INFO-19`), Support Details (`INFO-28`) | Optional real office photo (`ASSET-09`) or supporting subtle graphic (`ASSET-16` / `ASSET-22`) + OG card (`ASSET-15`) | **User** (All Contact Info) / Agent Create (`ASSET-15`, `ASSET-16`) | **Critical** |
| **Privacy Policy** | `/privacy-policy` | `src/app/privacy-policy/page.tsx` | **Effective Date** (`INFO-27`), **Verified Privacy Email** (`INFO-14`), Legal Counsel Sign-Off (`INFO-27`) | None required | **User** | **Critical** |
| **Terms and Conditions** | `/terms` | `src/app/terms/page.tsx` | **Effective Date** (`INFO-27`), **Verified Legal Entity Name** (`INFO-12`), Governing Law & Legal Counsel Sign-Off (`INFO-27`) | None required | **User** | **Critical** |
| **404 Not Found** | `/_not-found` | `src/app/not-found.tsx` | Complete — clean recovery links | None required | Available | Low |
| **Design System** | `/design-system` | `src/app/design-system/page.tsx` | Internal QA showcase (`robots: noindex, follow`) — complete | Uses official brand assets | Available | Low |
