# GENZ DIGITAL — Asset Ownership, Creation & Sourcing Guidelines

**Document Type:** 4-Category Asset Responsibility Matrix & Authentic Media Policy  
**Project:** GENZ DIGITAL Corporate Website  
**Audit Date:** 2026-12-08

> **নীতিমালা (Core Authenticity Standard):**  
> ওয়েবসাইটের প্রতিটি তথ্য ও ছবিকে ৪টি স্পষ্ট ক্যাটাগরিতে ভাগ করা হয়েছে যাতে কখনোই কোনো কাল্পনিক তথ্য, AI-generated চেহারা বা Stock ছবিকে GENZ DIGITAL-এর আসল অফিস, টিম বা ক্লায়েন্ট প্রজেক্ট হিসেবে দেখানো না হয়।

---

## Overview of the 4 Responsibility Categories

| Category | Meaning | Information Items | Visual Asset Groups | Strict Rule |
| --- | --- | :---: | :---: | --- |
| **CATEGORY 1 — USER MUST PROVIDE** | Authentic company, legal, people, office & real client proof | **18** (`INFO-11`–`INFO-28`) | **7** (`ASSET-06`–`ASSET-12`) | **Never fabricated, guessed, or substituted by Agent** |
| **CATEGORY 2 — AGENT CAN CREATE** | Brand-aligned derivatives, vector SVG diagrams, OG cards, UI wireframes | **0** *(10 drafts already in project for review)* | **6** (`ASSET-13`–`ASSET-18`) | Strictly honors official logo geometry, OKLCH tokens & reduced motion |
| **CATEGORY 3 — AGENT CAN RESEARCH / SOURCE** | Legitimate royalty-free / licensed stock imagery for generic domain & sector slots | **0** | **4** (`ASSET-19`–`ASSET-22`) | Self-hosted in `public/images/` (CSP-safe); **never** captioned as real GENZ DIGITAL office/team/client sites |
| **CATEGORY 4 — OPTIONAL** | Enhances credibility & visual polish, but site can launch cleanly without them | Subset of above (`INFO-21`, `INFO-25`, `INFO-26`, `INFO-28`) | Subset of above (`ASSET-06`, `ASSET-09`, `ASSET-12`, `ASSET-16`, `ASSET-17`, `ASSET-22`) | If omitted, corresponding placeholder rows are cleanly removed rather than left blank |

*(Plus **15** items already `Available in Project`: `INFO-01`–`INFO-10` and `ASSET-01`–`ASSET-05`.)*

---

## CATEGORY 1 — USER MUST PROVIDE (Authentic Ownership Required)

Agent will **never** invent, generate, or source these items on your behalf:

### Information & Legal Proof (`18` Items)
1. **Verified Domain & Legal Identity:** `INFO-11` (Final Domain URL), `INFO-12` (Legal Entity Name & Registration), `INFO-27` (Effective Dates & Legal Counsel review for Privacy Policy & Terms).
2. **Official Contact Channels:** `INFO-13` (Physical Office Address), `INFO-14` (Business Email), `INFO-15` (Phone), `INFO-16` (WhatsApp), `INFO-17` (Consultation Hours), `INFO-18` (Live Contact Form Endpoint or Mailto choice), `INFO-19` (Verified Social Profile URLs).
3. **Corporate History & People:** `INFO-20` (Founding Year & Real Milestones), `INFO-21` (Team Size), `INFO-22` (Founder, CEO & Team Member Names, Designations, Bios & Skills).
4. **Verified Client Work & Social Proof:** `INFO-23` (Real Client Portfolio Projects + Display Consent), `INFO-24` (Real Client Case Studies + Measured KPIs + Consent), `INFO-25` (Real Client Testimonials + Consent), `INFO-26` (Verified Accreditations/Certifications/Partner Tiers), `INFO-28` (Pricing/Support Policy preferences).

### Authentic Visual Assets (`7` Asset Groups)
1. **`ASSET-06` — Official Master Vector Logo (`SVG` / `AI` / `EPS`)**: Original designer files for horizontal wordmark and square mark (so logo integrity is never compromised). *(Existing PNGs `ASSET-01` & `ASSET-02` are already in project.)*
2. **`ASSET-07` — Founder / CEO Official Portrait(s)**: High-res authentic portraits (`>= 800px`, 4:5 or 1:1 `JPG`/`WebP`).
3. **`ASSET-08` — Engineering & Management Team Portraits**: Authentic headshots for `/about` and optional named `/blog` authors.
4. **`ASSET-09` — Real Office, Workspace & Team Environment Photos**: Authentic Bangladesh office/lab/workstation photography (`1600×900` or `1600×1000` `JPG`/`WebP`).
5. **`ASSET-10` — Real Client Software, Web, Mobile & Dashboard Screenshots**: Crisp UI captures (`PNG`/`WebP`, sensitive client records masked, written display permission confirmed).
6. **`ASSET-11` — Real On-Site Infrastructure, Data Center, CCTV, Access Control & IoT Photos**: Authentic field installation photos and optional Before/After comparisons (no exposed credentials, IP maps, or security blind spots; facility permission confirmed).
7. **`ASSET-12` — Authorized Client, OEM Partner & Accreditation Logos**: Vector `SVG` or transparent `PNG` only where display permission exists.

---

## CATEGORY 2 — AGENT CAN CREATE (Upon Your Approval)

Agent can build these cleanly inside the repository using GENZ DIGITAL's official logo, OKLCH design tokens, and Next.js Server Component standards:

1. **`ASSET-13` — Official Logo Derivatives**: Dark-surface reversed logo (only derived faithfully from your official logo + submitted for your sign-off before replacing the current white porcelain plate in `BrandLogo variant="dark"`) and multi-size `favicon.ico`.
2. **`ASSET-14` — Bespoke Inline SVG Technical Architecture Diagrams**: Accessible (`role="img"` + `<title>`) vector diagrams for:
   - Homepage 5-Layer Integrated Stack (`IntegratedApproachSection`)
   - Homepage 7-Stage Delivery Process (`ProcessSection`)
   - Software, AI/OCR, Data Center, and IP Surveillance architectural schematics (matching `iot-architecture-svg.tsx` and `advisory-framework-svg.tsx`).
3. **`ASSET-15` — Dedicated Page Open Graph Banners (`1200×630`)**: Branded social preview images for `/about`, `/services`, `/industries`, `/portfolio`, `/case-studies`, `/blog`, and `/contact`.
4. **`ASSET-16` — Decorative Architectural Grids & Contact/CTA Supporting Graphics**: Lightweight CSS/SVG background enhancements with zero external requests and strict `prefers-reduced-motion` support.
5. **`ASSET-17` — Technical Blog Article Diagrams**: Visual schematics embedded inside `.mdx` engineering guides (OT/IT VLAN isolation, fail-safe fire release, human-in-the-loop AI validation).
6. **`ASSET-18` — Labeled Conceptual Reference Blueprints (Demo Entries Only)**: Distinct non-photographic schematics for demonstration portfolio/case-study slots while real client projects are being gathered — always clearly labeled as conceptual demonstrations.

---

## CATEGORY 3 — AGENT CAN RESEARCH / SOURCE (Licensed & Royalty-Free Only)

Where authentic company/client photography is not required (purely illustrative service, industry, or blog editorial visuals), Agent can source clean, commercial-safe, royalty-free imagery (e.g., Unsplash License, Pexels License, Pixabay Content License, or Wikimedia CC0) and self-host them inside `public/images/` to comply with the strict Content Security Policy (`img-src 'self' data: blob:`):

1. **`ASSET-19` — Distinct Visuals for the 9 Reused Canonical Service Pages**: Clean domain-appropriate editorial visuals for `web-development`, `mobile-app-development`, `ai-solutions`, `ai-automation`, `computer-vision`, `video-analytics`, `access-control-systems`, `smart-automation`, and `it-consultancy`.
2. **`ASSET-20` — Dedicated Sector Visuals for the 8 Industry Pages**: Distinct editorial visuals for Corporate, Manufacturing, Healthcare, Education, Retail, Banking/Finance, Government, and Smart Buildings.
3. **`ASSET-21` — Unique Featured Cover Images for Blog Articles**: Distinct editorial covers for the 6 current `.mdx` posts (and future posts) so `/blog` thumbnails never repeat homepage division cards.
4. **`ASSET-22` — Optional Generic Supporting Visuals**: Abstract engineering/architecture visuals for Contact/About if real office photography (`ASSET-09`) is deferred.

### Mandatory Sourcing Guardrails
- **Zero Watermarks & Verified Commercial License:** Only commercial-use-permitted, attribution-free (or properly attributed) assets are allowed.
- **Zero External Hotlinking:** Every sourced image MUST be downloaded, resized/optimized, and stored locally under `public/images/` (strict CSP rule in `next.config.ts`).
- **Zero Misrepresentation:** Sourced visuals MUST use descriptive technical `alt` text (e.g., *"Enterprise structured fiber cabling architecture"*) and MUST NEVER be captioned as *"GENZ DIGITAL's Dhaka office"* or *"GENZ DIGITAL engineering team."*

---

## CATEGORY 4 — OPTIONAL (Can Launch Cleanly Without These)

You can launch the GENZ DIGITAL website professionally as soon as **Critical** items (`INFO-11`–`INFO-15`, `INFO-18`, `INFO-27`) are supplied. The following items are **optional for initial launch** and can be added in phases later:

- `INFO-21` (Exact Team Headcount — can use qualitative phrasing or omit)
- `INFO-25` (Client Testimonials — add once written client quotes are collected)
- `INFO-26` & `ASSET-12` (Accreditations / Partner / Client Logos — omit placeholder row if not held yet)
- `INFO-28` (Public Pricing Ranges & Named Blog Author Bios — custom quote + discipline team authors already work cleanly)
- `ASSET-06` (Vector SVG Logo — existing official PNGs `ASSET-01` & `ASSET-02` already render cleanly)
- `ASSET-09` & `ASSET-22` (Real Office Photos / Generic Editorial Visuals — current architectural visuals already work cleanly)
- `ASSET-16`, `ASSET-17`, `ASSET-18` (Additional decorative backgrounds, in-article diagrams, and demo gallery blueprints)

---

## Recommended Submission Package Format (How to Send Your Assets to Us)

When you are ready to share your information and files, the easiest workflow is:
1. **Text / Company Info:** Reply in chat or paste a simple document using the IDs from `PROJECT_MASTER_CHECKLIST.md` (e.g., `INFO-11: https://...`, `INFO-13: House X, Road Y, Dhaka...`).
2. **Logos & Photos:** Place raw files in a local folder (e.g., `Desktop/genz-assets/` organized into `logo/`, `team/`, `office/`, `projects/`) and share the folder path, or upload them directly in chat with labels matching `ASSET-06`–`ASSET-12`.
3. **Client Display Confirmation:** For any client project (`INFO-23`/`INFO-24`), testimonial (`INFO-25`), or logo (`ASSET-12`), simply confirm `"Client approved for public website display"` (or `"Publish anonymized"`).
