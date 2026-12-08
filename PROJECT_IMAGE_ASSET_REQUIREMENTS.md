# GENZ DIGITAL — Complete Image & Visual Asset Requirements

**Document Type:** Complete Visual, Photography, Brand & Graphic Asset Specification  
**Project:** GENZ DIGITAL Corporate Website (`Next.js 16.5 App Router`, `next/image` with AVIF/WebP optimization)  
**Audit Date:** 2026-12-08  
**Audit Scope:** Full inspection of `public/images/`, `src/app/` icons, and every `/images/` reference across `src/` and `content/`.

> **মূল নীতিমালা (Visual Authenticity Policy):**
> - আপনার **Official Company Logo** (`genz-digital-logo.png`, `genz-digital-mark.png`) কখনো পরিবর্তন বা replace করা হবে না।
> - **Real Team Photos, Founder Photos, Office Photos এবং Client Project Photos** কেবল আপনার দেওয়া আসল ছবি ব্যবহার করা হবে — কখনো AI-generated বা Stock ছবিকে Real Company Photo হিসেবে দেখানো হবে না।

---

## 1. Complete Inventory of Existing Assets Already in Project (`18` Files + `3` Inline SVGs)

All files below were verified directly on disk:

| Asset Group ID | File Path | Exact Dimensions | File Size | Current Usage in Codebase | Status |
| --- | --- | :---: | :---: | --- | :---: |
| `ASSET-01` | `public/images/brand/genz-digital-logo.png` | `1017 × 217` | `143.3 KB` | `BrandLogo` (`layout="full"`), Header, Footer, `Organization` & `Article` JSON-LD | **Available in Project** |
| `ASSET-02` | `public/images/brand/genz-digital-mark.png` | `1024 × 1024` | `385.2 KB` | `BrandLogo` (`layout="mark"`), Homepage Hero Command Frame | **Available in Project** |
| `ASSET-03` | `src/app/icon.png` | `512 × 512` | `84.2 KB` | Next.js App Router Favicon / App Icon | **Available in Project** |
| `ASSET-03` | `src/app/apple-icon.png` | `180 × 180` | `12.3 KB` | iOS / Apple Touch Icon | **Available in Project** |
| `ASSET-04` | `public/images/brand/genz-digital-og.png` | `1200 × 630` | `126.8 KB` | Default Open Graph & Twitter/X card (`src/config/site.ts`, `src/lib/seo/metadata.ts`) | **Available in Project** |
| `ASSET-05` | `public/images/homepage/hero-systems.jpg` | `1376 × 768` | `703.8 KB` | Homepage Hero, About Hero, `/services/it-consultancy`, Portfolio demo, Case Study gallery | **Available in Project** |
| `ASSET-05` | `public/images/homepage/division-software.jpg` | `1376 × 768` | `498.4 KB` | Software Division, 3 Software service pages, Portfolio/Case Studies, Blog post | **Available in Project** |
| `ASSET-05` | `public/images/homepage/division-ai.jpg` | `1376 × 768` | `686.5 KB` | AI Division, About Innovation, 3 AI/CV service pages, Portfolio/Case Studies, Blog post | **Available in Project** |
| `ASSET-05` | `public/images/homepage/division-datacenter.jpg` | `1376 × 768` | `767.2 KB` | Data Center Division, About Why Choose, `/services/data-center-solutions`, Portfolio/Case Studies, Blog post | **Available in Project** |
| `ASSET-05` | `public/images/homepage/division-security.jpg` | `1376 × 768` | `678.5 KB` | Security Division, Access Control & Video Analytics pages, Smart Buildings industry, Case Studies | **Available in Project** |
| `ASSET-05` | `public/images/homepage/division-iot.jpg` | `1376 × 768` | `627.0 KB` | IoT Division, `/services/iot-solutions`, Manufacturing industry, Portfolio/Case Studies | **Available in Project** |
| `ASSET-05` | `public/images/homepage/division-cybersecurity.jpg` | `1376 × 768` | `609.5 KB` | Cybersecurity Division, `/services/cybersecurity`, Banking industry, Portfolio/Case Studies, Blog post | **Available in Project** |
| `ASSET-05` | `public/images/services/infra-enterprise.jpg` | `1376 × 768` | `701.8 KB` | `/services/it-infrastructure`, `/services/smart-automation`, About Intro, Corporate industry, Case Studies | **Available in Project** |
| `ASSET-05` | `public/images/services/infra-network.jpg` | `1376 × 768` | `729.6 KB` | `/services/network-infrastructure`, Education industry, Portfolio/Case Studies | **Available in Project** |
| `ASSET-05` | `public/images/services/infra-cloud.jpg` | `1376 × 768` | `622.5 KB` | `/services/cloud-infrastructure`, Case Study gallery | **Available in Project** |
| `ASSET-05` | `public/images/services/security-cctv.jpg` | `1376 × 768` | `628.8 KB` | `/services/cctv-solutions`, Retail industry, Portfolio/Case Studies | **Available in Project** |
| `ASSET-05` | `public/images/services/security-biometric.jpg` | `1376 × 768` | `658.3 KB` | `/services/biometric-access-control`, Healthcare industry, Portfolio/Case Studies, Blog post | **Available in Project** |
| `ASSET-05` | `public/images/services/security-control-room.jpg` | `1376 × 768` | `779.5 KB` | `/services/custom-cctv-solutions`, Government industry, Portfolio/Case Studies, Blog post | **Available in Project** |
| `ASSET-05` | **3 Inline Technical SVG Components** | Vector (`viewBox`) | Inline JSX | `hero-architecture-backdrop.tsx`, `iot-architecture-svg.tsx`, `advisory-framework-svg.tsx` | **Available in Project** |

> **Key Codebase Finding (Heavy Asset Reuse):** Currently, the entire `106`-route website shares only `13` conceptual `1376×768` JPEGs across Homepage, About, 6 Divisions, 19 Dedicated Service Pages, 8 Industry Pages, 11 Portfolio Demos, 8 Case Studies (`32` total hero + gallery slots), and 6 Blog Articles. Replacing demo/reused slots with real user photography (for company/projects) and distinct domain visuals (for services/industries/blog) will substantially elevate credibility and visual distinctiveness.

---

## 2. Detailed Visual Asset Requirements (By Category & Section)

Every asset below explicitly specifies all 8 required attributes: **(1) Page, (2) Section, (3) Asset Type, (4) Purpose, (5) Provider, (6) Dimensions, (7) Format, and (8) Fallback if unavailable.**

### A. Brand Assets

#### `ASSET-06` — Official Master Vector Logo Source (Horizontal & Mark)
1. **Pages:** All Pages (Header, Footer, Hero Command Frame, JSON-LD, Print/Media Kit)
2. **Section:** `SiteHeader`, `SiteFooter`, `BrandLogo` (`src/components/ui/brand-logo.tsx`)
3. **Type:** Official editable master vector logo files (original horizontal wordmark + standalone emblem)
4. **Purpose:** Crisp infinite-resolution rendering on Retina/4K displays and authoritative master source for dark-mode / favicon exports without distorting brand geometry.
5. **Provider:** **Category 1 — USER MUST PROVIDE** (Original designer source file)
6. **Recommended Dimensions:** Vector (`viewBox` ~`1020 × 220` horizontal; `1024 × 1024` square mark)
7. **Recommended Format:** `SVG` (preferred) or `AI` / `EPS` / `PDF` vector + transparent `PNG` (`>= 2000px` wide)
8. **Fallback if Unavailable:** Continue using the official PNGs already in project (`genz-digital-logo.png` & `genz-digital-mark.png`).

#### `ASSET-13` — Brand Logo Variations (Dark-Background Reversed Logo, Monochrome Mark, `favicon.ico`)
1. **Pages:** All Pages (Dark Footer, Dark Hero Cards, Browser Tabs)
2. **Section:** `SiteFooter` (`src/components/layout/site-footer.tsx`), `HeroSection`, `<head>` icons
3. **Type:** White/light-text dark-surface logo variation (derived strictly from your official logo without altering proportions) + multi-size `favicon.ico` (`16/32/48px`).
4. **Purpose:** Allows native rendering on dark obsidian surfaces (`#04152E`) without requiring a white porcelain pill plate (`BrandLogo variant="dark"`), plus full legacy browser favicon coverage.
5. **Provider:** **Category 2 — AGENT CAN CREATE** (strictly derived from your official logo, subject to your visual approval) — *or provided directly by User if your designer already created a dark-mode logo*.
6. **Recommended Dimensions:** Horizontal `1017 × 217` (or vector `SVG`); `favicon.ico` (`16×16`, `32×32`, `48×48`)
7. **Recommended Format:** `SVG` + transparent `PNG` + `ICO`
8. **Fallback if Unavailable:** Existing `BrandLogo variant="dark"` porcelain plate + `src/app/icon.png` (`512×512`) already work cleanly with WCAG AAA contrast.

*(Note: Brand Color Palette — OKLCH system harmonized with your official logo — and Brand Typography — `Plus Jakarta Sans`, `Inter`, `JetBrains Mono` — are already implemented in `src/styles/globals.css` and `src/config/design-tokens.ts`.)*

---

### B. Company Photography (`0` Real Files Currently in Project)

#### `ASSET-07` — Founder / CEO Official Portrait Photography
1. **Pages:** `/about` (and optionally `/contact` consultation card or `/blog` author card)
2. **Section:** Leadership & Governance Section (to be added cleanly to `/about` once supplied)
3. **Type:** Authentic, well-lit executive portrait(s) in business/smart-casual attire against a clean neutral or office backdrop.
4. **Purpose:** Builds institutional trust and executive accountability for enterprise and international B2B buyers.
5. **Provider:** **Category 1 — USER MUST PROVIDE**
6. **Recommended Dimensions:** `1000 × 1200` (4:5 portrait) or `1000 × 1000` (1:1 square), min `800px` shortest side
7. **Recommended Format:** `JPG` or `WebP` (`sRGB`, `< 2 MB` source; Next.js auto-serves AVIF/WebP)
8. **Fallback if Unavailable:** Do NOT use stock/AI faces. Keep the Leadership section omitted or text-only with initials until real portraits are provided.

#### `ASSET-08` — Core Engineering & Management Team Portraits
1. **Pages:** `/about` (Team Section), `/blog/[slug]` (Named Author Avatars)
2. **Section:** Engineering Team Grid on `/about`; Author Box on `/blog/[slug]`
3. **Type:** Consistent, clean headshot portraits of key leads (Software, AI, Infrastructure/Data Center, Physical Security, IoT, Cybersecurity).
4. **Purpose:** Demonstrates real multidisciplinary engineering depth across GENZ DIGITAL's six divisions.
5. **Provider:** **Category 1 — USER MUST PROVIDE**
6. **Recommended Dimensions:** `800 × 800` (1:1) or `800 × 1000` (4:5)
7. **Recommended Format:** `JPG` or `WebP`
8. **Fallback if Unavailable:** Omit individual photo cards and retain discipline-level team authorship (`GENZ DIGITAL Software Architecture Team`, etc.) as currently implemented in `src/content/blog/authors.ts`.

#### `ASSET-09` — Real Office, Workspace & Engineering Environment Photography
1. **Pages:** `/about` (Company Introduction / Why Choose), `/contact` (Office Location Card), optionally `/` (Company Intro)
2. **Section:** `AboutCompanyIntro` (`src/components/about/about-company-intro.tsx`), `/contact` sidebar
3. **Type:** Genuine photographs of GENZ DIGITAL's Bangladesh office, engineering workstations, hardware staging bench, meeting room, or team collaboration sessions.
4. **Purpose:** Proves physical local presence in Bangladesh for clients evaluating on-site infrastructure, data center, CCTV, and IoT partners.
5. **Provider:** **Category 1 — USER MUST PROVIDE**
6. **Recommended Dimensions:** `1600 × 1000` (16:10) or `1600 × 900` (16:9 landscape)
7. **Recommended Format:** `JPG` or `WebP`
8. **Fallback if Unavailable:** Retain existing architectural technology visuals (`infra-enterprise.jpg`, `division-datacenter.jpg`) clearly framed as technical architecture imagery — never caption stock/AI photos as "our Dhaka office."

---

### C. Service Visuals & Technical Diagrams

#### `ASSET-19` — Distinct Service-Specific Visuals for 9 Currently Reused Canonical Service Pages
1. **Pages:** 9 dedicated service landing pages currently reusing shared division images:
   - `/services/web-development` (reuses `division-software.jpg`)
   - `/services/mobile-app-development` (reuses `division-software.jpg`)
   - `/services/ai-solutions` (reuses `division-ai.jpg`)
   - `/services/ai-automation` (reuses `division-ai.jpg`)
   - `/services/computer-vision` (reuses `division-ai.jpg`)
   - `/services/video-analytics` (reuses `division-security.jpg`)
   - `/services/access-control-systems` (reuses `division-security.jpg`)
   - `/services/smart-automation` (reuses `infra-enterprise.jpg`)
   - `/services/it-consultancy` (reuses `hero-systems.jpg`)
2. **Section:** Hero Visual Frame (`ServiceLandingTemplate`, `InfrastructureServiceTemplate`, `PhysicalSecurityServiceTemplate`, `IotServiceTemplate`, `AdvisoryServiceTemplate`)
3. **Type:** High-contrast dark-navy-compatible technical photography or architectural editorial imagery matched to each exact service (e.g., mobile engineering interface, factory optical inspection, smart BMS control panel, enterprise advisory whiteboard/architecture).
4. **Purpose:** Eliminates visual repetition across the 19 canonical service landing pages and improves page-level topical clarity.
5. **Provider:** **Category 3 — AGENT CAN RESEARCH / SOURCE** (licensed royalty-free photography) — *or **User** if you have real GENZ DIGITAL project/hardware photos for these services*.
6. **Recommended Dimensions:** `1600 × 900` (16:9 landscape, matching `aspect-video`)
7. **Recommended Format:** `JPG` or `WebP` (self-hosted in `public/images/services/`)
8. **Fallback if Unavailable:** Existing 13 visuals already render cleanly with zero broken links.

#### `ASSET-14` — Bespoke Inline SVG Technical Architecture Diagrams
1. **Pages:** `/` (Integrated 5-Layer Stack, 7-Stage Process), `/services/software-development`, `/services/ai-solutions`, `/services/data-center-solutions`, `/services/cctv-solutions`
2. **Section:** `IntegratedApproachSection`, `ProcessSection`, and Service Architecture Blueprint sections
3. **Type:** Custom React Server Component inline SVG schematics using GENZ DIGITAL's OKLCH tokens (`--brand`, `--accent-cyan-400`, `--accent-emerald-400`).
4. **Purpose:** Communicates systems-engineering depth (OT/IT VLAN isolation, edge-to-cloud AI pipelines, N+1 server topology) far better than generic stock photos while adding ~0 KB JS and crisp resolution.
5. **Provider:** **Category 2 — AGENT CAN CREATE** (modeled after existing `iot-architecture-svg.tsx` and `advisory-framework-svg.tsx`)
6. **Recommended Dimensions:** Vector (`viewBox="0 0 960 480"` or responsive `16:9` / `2:1`)
7. **Recommended Format:** Inline React `.tsx` `SVG` Component (accessible `role="img"` + `<title>`)
8. **Fallback if Unavailable:** Existing structured HTML/Tailwind layer cards remain fully functional.

---

### D. Portfolio & Case Study Real Visuals (`0` Real Client Files Currently in Project)

#### `ASSET-10` — Real Client Software, Web, Mobile & Dashboard Screenshots
1. **Pages:** `/` (Featured Projects), `/portfolio`, `/portfolio/[slug]` (Software/Web/AI/Analytics entries), `/case-studies/[slug]`
2. **Section:** Portfolio Card Thumbnails, Project Hero Visual, Case Study Visual Gallery (3 gallery slots per case study!)
3. **Type:** Clean, high-resolution desktop web portal screenshots, mobile app screen captures, ERP/workflow dashboards, and AI extraction review UIs (with sensitive client data blurred/anonymized as needed).
4. **Purpose:** Replaces the current `"Sample Demonstration"` visuals with verifiable proof of shipped software and AI engineering work.
5. **Provider:** **Category 1 — USER MUST PROVIDE** (strictly with client public-display authorization)
6. **Recommended Dimensions:** `1600 × 1000` (16:10) or `1600 × 900` (16:9) for desktop UI; `1080 × 1920` (placed in clean multi-screen frame) for mobile apps
7. **Recommended Format:** `PNG` (for crisp UI text/screenshots) or lossless `WebP`
8. **Fallback if Unavailable:** Keep existing `"Reference Demonstration"` / `"Hypothetical Demonstration"` badges and clearly labeled conceptual architecture visuals (`ASSET-18`). Never present mockups as real client screenshots.

#### `ASSET-11` — Real On-Site Infrastructure, Data Center, CCTV, Access Control & IoT Deployment Photos (Including Before/After)
1. **Pages:** `/portfolio/[slug]`, `/case-studies/[slug]`, optionally `/services/data-center-solutions`, `/services/cctv-solutions`, `/services/access-control-systems`, `/services/iot-solutions`
2. **Section:** Portfolio Hero, Case Study Hero & 3-Image Architecture Gallery (`src/components/case-studies/case-study-template.tsx`)
3. **Type:** Authentic photographs of GENZ DIGITAL's completed server racks, structured Cat6A/fiber patch panels, surveillance control rooms, IP camera mounts, biometric turnstile/door installations, IoT control panels, and optional **Before vs. After** rack/cabling cleanup comparisons.
4. **Purpose:** Provides high-trust physical engineering evidence that enterprise facility managers and industrial buyers look for before requesting a site survey.
5. **Provider:** **Category 1 — USER MUST PROVIDE** (strictly with facility owner permission and no exposed IP addresses/passwords/security blind spots)
6. **Recommended Dimensions:** `1600 × 900` (16:9) or `1600 × 1067` (3:2 landscape)
7. **Recommended Format:** `JPG` or `WebP`
8. **Fallback if Unavailable:** Keep existing clearly labeled conceptual demonstration imagery.

#### `ASSET-18` — Conceptual Reference Architecture UI / Blueprint Graphics (For Demo Entries Only)
1. **Pages:** `/portfolio/[slug]`, `/case-studies/[slug]` (only while demonstration entries remain active)
2. **Section:** Case Study Visual Architecture Gallery (currently reuses the same 13 JPEGs 32 times across 8 studies)
3. **Type:** Non-photographic system topology diagrams, rack elevation illustrations, and labeled conceptual dashboard schematics.
4. **Purpose:** Gives each demonstration case study distinct architectural visuals instead of repeating homepage division images — while remaining 100% honest as conceptual blueprints.
5. **Provider:** **Category 2 — AGENT CAN CREATE**
6. **Recommended Dimensions:** `1600 × 900` (or inline vector `SVG`)
7. **Recommended Format:** Inline `SVG` or `WebP`
8. **Fallback if Unavailable:** Existing gallery layout already renders without errors.

---

### E. Industries, Blog, Contact, Trust & Social Sharing (OG) Visuals

#### `ASSET-20` — Dedicated Sector Visuals for 8 Industry Pages
1. **Pages:** `/industries/[slug]` (8 pages: `corporate-business`, `manufacturing`, `healthcare`, `education`, `retail`, `banking-finance`, `government`, `smart-buildings`)
2. **Section:** Industry Hero Visual (`src/components/industries/industry-detail-template.tsx`)
3. **Type:** Clean, authentic editorial photography representing each industry environment (modern factory floor, hospital corridor/tech, university campus, commercial retail atrium, financial headquarters, smart commercial building).
4. **Purpose:** Replaces the current reuse of generic service/division images across all 8 industry landing pages.
5. **Provider:** **Category 3 — AGENT CAN RESEARCH / SOURCE** (royalty-free licensed stock) — *or User real site photos if available*.
6. **Recommended Dimensions:** `1600 × 900` (16:9)
7. **Recommended Format:** `JPG` or `WebP` (self-hosted in `public/images/industries/`)
8. **Fallback if Unavailable:** Current division visuals remain cleanly wired with valid `alt` text.

#### `ASSET-21` — Dedicated Featured Cover Images for Blog Articles
1. **Pages:** `/blog`, `/blog/[slug]` (6 current MDX posts + 6 future posts for secondary-only categories)
2. **Section:** Blog Article Card Thumbnail (`ArticleCard`), Article Hero (`ArticleDetailTemplate`), Article `og:image`
3. **Type:** Editorial engineering cover images distinct from homepage division cards (6 images for current articles + 1 per new article published).
4. **Purpose:** Improves visual scanability on `/blog`, prevents identical thumbnails across articles and service cards, and produces distinct Open Graph previews when articles are shared on LinkedIn/Facebook/X.
5. **Provider:** **Category 3 — AGENT CAN RESEARCH / SOURCE** (or **Category 2 — AGENT CAN CREATE** editorial technical graphics `ASSET-17`)
6. **Recommended Dimensions:** `1600 × 900` (`16:9`, also compatible with `1200 × 630` Open Graph)
7. **Recommended Format:** `JPG` or `WebP` (self-hosted in `public/images/blog/`)
8. **Fallback if Unavailable:** Existing `imageSrc` values in all 6 `.mdx` files work cleanly without broken images.

#### `ASSET-15` — Dedicated Open Graph / Social Sharing Images (`1200 × 630`)
1. **Pages:** `/about`, `/services`, `/industries`, `/portfolio`, `/case-studies`, `/blog`, `/contact`
2. **Section:** `<meta property="og:image">` & `<meta name="twitter:image">` via `createPageMetadata` (`src/lib/seo/metadata.ts`)
3. **Type:** Branded `1200 × 630` dark-navy enterprise social preview cards featuring the official GENZ DIGITAL logo, page headline, and domain accents.
4. **Purpose:** Ensures shared links to key pages (e.g., `/services`, `/contact`, `/portfolio`) display tailored, high-CTR social preview cards on LinkedIn, Facebook, WhatsApp, and X.
5. **Provider:** **Category 2 — AGENT CAN CREATE** (using your official logo and brand tokens)
6. **Recommended Dimensions:** `1200 × 630` (exact `1.91:1` Open Graph standard)
7. **Recommended Format:** `PNG` or `JPG` (`< 300 KB`, self-hosted in `public/images/og/`)
8. **Fallback if Unavailable:** Default `public/images/brand/genz-digital-og.png` (`1200 × 630`) is already active site-wide.

#### `ASSET-16` — Supporting Architectural Graphics & Subtle Section Backgrounds
1. **Pages:** `/contact`, `/services`, Final CTA banners, dark showcase bands
2. **Section:** Contact Hero / CTA decorative frame, section grid/telemetry accents
3. **Type:** Subtle CSS/SVG architectural patterns, coordinate grids, and non-photographic framing graphics.
4. **Purpose:** Reinforces GENZ DIGITAL's "Precision Infrastructure × Applied Intelligence" visual identity without adding heavy image downloads.
5. **Provider:** **Category 2 — AGENT CAN CREATE**
6. **Recommended Dimensions:** Vector (`SVG`) / CSS background utilities
7. **Recommended Format:** Inline `SVG` / Tailwind CSS
8. **Fallback if Unavailable:** Existing `bg-grid-dark`, `bg-radial-brand-dark`, and `HeroArchitectureBackdrop` already work cleanly.

#### `ASSET-17` — Technical Inline Diagrams for Blog Articles
1. **Pages:** `/blog/[slug]` (6 current articles + future guides)
2. **Section:** In-article architecture diagrams inside `.mdx` guides (e.g., OT/IT VLAN isolation diagram, fail-safe fire-panel interlock schematic, OCR human-in-the-loop pipeline)
3. **Type:** Clean, readable inline SVG or high-DPI diagram PNGs illustrating technical concepts discussed in each article.
4. **Purpose:** Increases time-on-page, technical authority, and LinkedIn shareability of GENZ DIGITAL's engineering insights.
5. **Provider:** **Category 2 — AGENT CAN CREATE**
6. **Recommended Dimensions:** `1200 × 675` (16:9) or responsive `SVG`
7. **Recommended Format:** `SVG` or `PNG`
8. **Fallback if Unavailable:** Text-based MDX articles render cleanly with TOC and structured callouts.

#### `ASSET-12` — Verified Client, OEM Partner & Accreditation Logos *(Optional)*
1. **Pages:** `/`, `/about`, `/portfolio`, `/services`
2. **Section:** Trust / Client Logo Strip or Accreditations Card (only added if authorized)
3. **Type:** Official monochrome/vector logos of real clients, authorized hardware/software partners, or trade associations (e.g., BASIS).
4. **Purpose:** Adds third-party enterprise credibility once verifiable partnerships or client permissions exist.
5. **Provider:** **Category 1 — USER MUST PROVIDE** (Category 4 — **OPTIONAL**; requires written authorization)
6. **Recommended Dimensions:** Vector `SVG` or transparent `PNG` (`min 400px` wide)
7. **Recommended Format:** `SVG` or transparent `PNG`
8. **Fallback if Unavailable:** Omit logo strips entirely (zero fake logos).

#### `ASSET-22` — Generic Editorial Visuals for Contact / About Sidebars *(Optional)*
1. **Pages:** `/contact`, `/about`
2. **Section:** Contact consultation intro visual or About supporting card
3. **Type:** Clean abstract enterprise engineering or architecture photography (strictly generic, never claiming to be GENZ DIGITAL's office).
4. **Purpose:** Optional visual warmth if real office photography (`ASSET-09`) is not yet available.
5. **Provider:** **Category 3 — AGENT CAN RESEARCH / SOURCE** (Category 4 — **OPTIONAL**)
6. **Recommended Dimensions:** `1600 × 1000` (16:10)
7. **Recommended Format:** `JPG` or `WebP`
8. **Fallback if Unavailable:** Current clean text-and-icon layout on `/contact` and architectural images on `/about` already score `100` Accessibility & `100` Performance.

---

## 3. Technical Image Delivery Standards (Already Enforced in `next.config.ts`)

- **Self-Hosted Only (Strict CSP):** Because `next.config.ts` enforces `img-src 'self' data: blob:`, **every** raster image must be saved inside `public/images/` (never hotlinked from external CDNs).
- **Automatic Format Optimization:** `next.config.ts` automatically converts self-hosted `JPG`/`PNG` files into `AVIF` and `WebP` via `next/image`.
- **Target Source Size:** Supply clean high-resolution masters (`1600px–2000px` wide, `< 2 MB` per source file) with consistent `16:9` (`aspect-video`) framing for hero/card slots and `4:5` or `1:1` for team portraits to preserve `CLS = 0`.
