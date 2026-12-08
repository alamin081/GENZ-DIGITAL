# GENZ DIGITAL — Complete Project Information Requirements

**Document Type:** Complete Information & Content Requirement Specification  
**Project:** GENZ DIGITAL Corporate Website (`Next.js 16.5 App Router`, `106` Static/SSG Routes)  
**Audit Date:** 2026-12-08  
**Audit Scope:** Full read-only codebase audit across `src/`, `content/`, `public/`, and configuration files (zero source code modified).

> **উদ্দেশ্য (Purpose):** এই ডকুমেন্টে ওয়েবসাইটটি সম্পূর্ণ Production-Ready করতে আপনার কাছ থেকে কোন কোন সাধারণ ব্যবসায়িক তথ্য, আইনি তথ্য, টিম ও প্রজেক্ট তথ্য প্রয়োজন, এবং কোনগুলো ইতোমধ্যে প্রজেক্টে প্রস্তুত আছে — তা ফাইল লোকেশনসহ সুনির্দিষ্টভাবে তালিকাভুক্ত করা হয়েছে। একই তথ্য দুবার চাওয়া হয়নি।

---

## Executive Overview (Information Status Summary)

| Status | Count | IDs | Action Required |
| --- | :---: | --- | --- |
| **Available in Project (Needs Owner Review)** | **10** | `INFO-01` – `INFO-10` | Already authored cleanly in codebase; review & approve or refine wording |
| **Pending / Missing — User Must Provide** | **18** | `INFO-11` – `INFO-28` | Must be supplied by GENZ DIGITAL leadership before production launch |
| **Total Information Items** | **28** | `INFO-01` – `INFO-28` | — |

---

## Section A: Company Information

| ID | Information Item | Current Project Status | Exact File Location(s) | Related Page(s) | What You Need to Provide / Confirm | Priority |
| --- | --- | --- | --- | --- | --- | :---: |
| `INFO-01` | **Official Company / Brand Name** | **Available in Project** (`GENZ DIGITAL`) | `src/config/site.ts` (`L15`) | All 106 Pages (Header, Footer, SEO, JSON-LD) | Confirm exact display spelling/capitalization (`GENZ DIGITAL`). | Critical |
| `INFO-02` | **Company Introduction & Overview** | **Available in Project** (Drafted cleanly; no dummy text) | `src/config/site.ts` (`L17-19`), `src/content/homepage/index.ts` (`L142-167`), `src/content/about/index.ts` (`L149-170`), `src/config/contact.ts` (`L107-117`) | `/`, `/about`, `/contact`, Footer | Review existing positioning ("Bangladesh-based multidisciplinary technology engineering company") and provide any brand-specific edits. | High |
| `INFO-03` | **Company Mission, Vision & Purpose** | **Available in Project** (Drafted cleanly) | `src/content/about/index.ts` (`L172-228`) | `/about` | Review and approve the written Purpose, Mission, and Vision statements or supply your official corporate statements. | High |
| `INFO-04` | **Company Values, Engineering Philosophy, Strengths & USPs** | **Available in Project** (6 principles + 6 "Why Choose" pillars) | `src/content/homepage/index.ts` (`L244-281`), `src/content/about/index.ts` (`L237-280`, `L380-429`) | `/`, `/about` | Confirm that the 6 engineering principles and differentiators reflect GENZ DIGITAL's exact voice and promises. | Medium |
| `INFO-05` | **Company Working Process** | **Available in Project** (7-stage sequence: Discovery → Deployment) | `src/content/homepage/index.ts` (`L470-513`), `src/content/about/index.ts` (`L322-378`) | `/`, `/about`, `/services` | Confirm whether your real delivery workflow matches these 7 stages or needs adjustments. | Medium |
| `INFO-20` | **Founding Year, Company History & Dated Milestones** | **Missing (Placeholder)** | `src/content/about/index.ts` (`L63-68`, `L91-96`) | `/about` | Provide verified incorporation/founding year and 3–6 real dated company milestones (optional if early-stage; placeholder must be replaced or removed before launch). | High |
| `INFO-21` | **Verified Team Size & Organizational Structure** | **Missing (Placeholder)** | `src/content/about/index.ts` (`L70-75`) | `/about` | Provide verified team size range (e.g., "15+ Engineers & Specialists") or preferred wording (e.g., "Multidisciplinary Engineering Practice") if you prefer not to publish headcount. | Medium |

---

## Section B: Business, Contact & Domain Information

> **সবচেয়ে জরুরি ব্লকার (Launch Blockers):** নিচের `INFO-11` থেকে `INFO-19` না দিলে ওয়েবসাইটের Footer, Contact Page, Contact Form, SEO Canonical URL, এবং Legal Notice-এ Placeholder থেকে যাবে।

| ID | Information Item | Current Project Status | Exact File Location(s) | Related Page(s) | What You Need to Provide | Priority |
| --- | --- | --- | --- | --- | --- | :---: |
| `INFO-11` | **Official Production Website Domain URL** | **Pending Verification** (defaults to `https://genzdigital.com.bd`) | `.env.example` (`L4`), `src/config/site.ts` (`L3-12`) | All 106 Pages (`canonical`, `sitemap.xml`, `robots.txt`, `OG`, JSON-LD) | Confirm the exact live production domain (e.g., `https://genzdigital.com.bd` or `https://genzdigital.com`) so `NEXT_PUBLIC_SITE_URL` is set accurately. | **Critical** |
| `INFO-12` | **Official Legal Entity Name & Business Registration** | **Missing / Unverified** (`legalName` currently `"GENZ DIGITAL"`; registration placeholder on `/about`) | `src/config/site.ts` (`L16`), `src/content/about/index.ts` (`L84-89`), `src/app/terms/page.tsx` (`L133`) | Footer, `/about`, `/terms`, `Organization` JSON-LD | Provide full registered legal name (e.g., `GENZ DIGITAL Ltd.` / Proprietorship / LLC) and confirm whether Trade License / RJSC / BIN registration numbers should be displayed publicly. | **Critical** |
| `INFO-13` | **Official Physical Office Address(es)** | **Missing (Placeholder)** | `src/config/site.ts` (`L33-39`), `src/config/contact.ts` (`L120-124`), `src/content/about/index.ts` (`L77-82`), `src/lib/structured-data/schemas.ts` (`L13-14`) | Footer, `/contact`, `/about`, `LocalBusiness` JSON-LD | Provide exact street address, area, city, postal code, and country in Bangladesh (and optional Google Maps link). Also unlocks eligible `LocalBusiness` structured data. | **Critical** |
| `INFO-14` | **Official Business Email Address(es)** | **Missing (Placeholder)** | `src/config/site.ts` (`L40`), `src/config/contact.ts` (`L58-85`, `L126-130`), `.env.example` (`L12`), `src/app/privacy-policy/page.tsx` (`L145`) | Footer, `/contact`, `/privacy-policy`, Contact Form | Provide official corporate email(s) (e.g., `info@...` or `contact@...`, plus optional `support@...` and `privacy@...`). | **Critical** |
| `INFO-15` | **Official Business Phone Number(s)** | **Missing (Placeholder)** | `src/config/site.ts` (`L41`), `src/config/contact.ts` (`L132-136`), `src/components/layout/site-footer.tsx` (`L124-129`) | Footer, `/contact` | Provide verified Bangladesh office/consultation phone number(s) with country code (`+880...`). | **Critical** |
| `INFO-16` | **Official WhatsApp Business Number** | **Missing (Not Yet Configured)** | `src/config/site.ts`, `src/config/contact.ts`, `src/app/contact/page.tsx` | `/contact`, Footer (optional) | Provide official WhatsApp Business number (if you want a direct WhatsApp consultation button/link on `/contact` or Footer). | High |
| `INFO-17` | **Official Business / Consultation Hours** | **Missing (Placeholder)** | `src/config/contact.ts` (`L138-142`) | `/contact`, `LocalBusiness` JSON-LD | Provide official operating days and hours in Bangladesh Standard Time (`UTC+6`), e.g., `Sunday – Thursday, 9:30 AM – 6:30 PM BST`. | High |
| `INFO-18` | **Live Contact Form Delivery Configuration** | **Missing (`draft-only` mode)** | `.env.example` (`L6-12`), `src/config/contact.ts` (`L56-86`), `src/components/contact/project-inquiry-form.tsx` | `/contact` | Choose delivery mechanism for the static website: **(Option A)** External HTTPS form service endpoint (`NEXT_PUBLIC_CONTACT_FORM_ENDPOINT`, e.g., Formspree / Web3Forms / Basin) OR **(Option B)** Direct verified `mailto:` handoff (`NEXT_PUBLIC_CONTACT_EMAIL`). | **Critical** |
| `INFO-19` | **Official Social Media Profile Links** | **Missing (5 Non-Clickable Placeholders)** | `src/config/site.ts` (`L43-49`), `src/components/layout/site-footer.tsx` (`L29-55`), `src/app/contact/page.tsx` (`L232-244`), `src/lib/structured-data/schemas.ts` | Footer, `/contact`, `Organization.sameAs` JSON-LD | Provide verified full URLs for active channels (LinkedIn, Facebook, X/Twitter, GitHub, YouTube) and specify which unused platforms should be removed instead of shown as placeholders. | High |

---

## Section C: Services, Industries & Technology Information

| ID | Information Item | Current Project Status | Exact File Location(s) | Related Page(s) | What You Need to Provide / Confirm | Priority |
| --- | --- | --- | --- | --- | --- | :---: |
| `INFO-06` | **6 Core Divisions & 38 Specialized Services** (Names, Descriptions, Benefits, Target Audiences, Features, Processes) | **Available in Project** (All 6 divisions, 19 dedicated canonical landing pages, and 19 additional catalog sub-services are fully written) | `src/config/services.ts`, `src/content/services/catalog.ts`, `src/content/services/pages/*.ts` (19 files), `src/content/services/services-page.ts` | `/services`, `/services/[slug]` (6), `/services/<canonical>` (19), `/services/[slug]/[service]` (19) | Audit the 38 listed services against what GENZ DIGITAL actively delivers today. Flag any service to add, rename, or remove. | High |
| `INFO-07` | **8 Target Industries Content** | **Available in Project** (All 8 industries authored with pain points, capabilities, compliance notes, and FAQs) | `src/content/industries/*.ts` (8 files + `index.ts`) | `/industries`, `/industries/[slug]` (8) | Review industry focus (Corporate, Manufacturing, Healthcare, Education, Retail, Banking/Finance, Government, Smart Buildings) and flag any additional priority vertical (e.g., Garments/RMG, Logistics). | Medium |
| `INFO-08` | **Approved Technology Stack & Hardware/Protocol Capabilities** | **Available in Project** | `src/config/capabilities.ts`, `src/content/homepage/index.ts` (`L350-411`) | `/`, `/about`, Service Pages | Verify every listed language, framework, protocol, and hardware category (`Next.js`, `Python`, `Go`, `PyTorch`, `OpenCV`, `ONVIF`, `MQTT`, `Modbus`, `BACnet`, etc.) matches your real in-house capabilities. | Medium |
| `INFO-28` | **Pricing Policy, Engagement Models & Support Details** | **Missing / Optional** (Site currently uses custom consultation without public pricing) | `src/config/contact.ts`, `src/content/services/services-page.ts`, `src/content/blog/authors.ts` | `/services`, `/contact`, `/blog` | Confirm whether to keep **"Custom Quote / Free Consultation Only"** (recommended for enterprise engineering) or publish starting engagement ranges/retainer tiers; also provide official post-deployment support email/hours and named blog author profiles if desired. | Low / Optional |

---

## Section D: Founder, Leadership & Team Information

| ID | Information Item | Current Project Status | Exact File Location(s) | Related Page(s) | What You Need to Provide | Priority |
| --- | --- | --- | --- | --- | --- | :---: |
| `INFO-22` | **Founder, CEO, Management & Team Member Profiles** | **Missing (No Team Section Exists Yet; Leadership Placeholder on `/about`; Generic Discipline Authors on `/blog`)** | `src/content/about/index.ts` (`L84-89`), `src/app/about/page.tsx`, `src/content/blog/authors.ts` | `/about` (new Team/Leadership section once provided), `/blog/[slug]` (named authors) | Provide for each person you want listed publicly:<br>1. Full Name<br>2. Official Designation / Title<br>3. Short Professional Biography (2–4 sentences)<br>4. Core Technical / Domain Expertise<br>5. Optional LinkedIn Profile URL<br>*(Note: Pair with official portraits in `ASSET-07` & `ASSET-08`.)* | High |

---

## Section E: Real Client Projects, Portfolio, Case Studies & Testimonials

> **স্বচ্ছতা নীতি (Zero-Fabrication Rule):** বর্তমানে Portfolio-এর ১১টি প্রজেক্ট এবং Case Studies-এর ৮টি স্টাডি স্পষ্টভাবে **"Reference Demonstration"** এবং **"Hypothetical Demonstration"** হিসেবে লেবেল করা আছে। কোনো কাল্পনিক ক্লায়েন্ট বা রেজাল্ট রাখা হয়নি। Real Client showcase প্রকাশ করতে নিচের তথ্যগুলো আপনার দিতে হবে।

| ID | Information Item | Current Project Status | Exact File Location(s) | Related Page(s) | What You Need to Provide | Priority |
| --- | --- | --- | --- | --- | --- | :---: |
| `INFO-23` | **Real Client Projects (Portfolio)** | **Missing** (Currently 11 clearly labeled demonstration architectures + 3 featured on `/`) | `src/content/projects/software-ai-projects.ts` (5 demos), `src/content/projects/infra-security-projects.ts` (6 demos), `src/content/homepage/index.ts` (`L413-468`) | `/`, `/portfolio`, `/portfolio/[slug]` (11) | For each real project you wish to publish:<br>1. Project Title & Category<br>2. Client Name (or anonymized sector label if under NDA)<br>3. Client Industry & Location<br>4. Problem / Operational Challenge<br>5. Engineering Solution & Tech Stack Delivered<br>6. Verified Outcomes / Results<br>7. **Written Client Permission for Public Display** *(pair with real screenshots/photos in `ASSET-10` & `ASSET-11`)* | High |
| `INFO-24` | **Real Client Case Studies** | **Missing** (Currently 8 clearly labeled hypothetical demonstrations with `publicationStatus: "hypothetical-demonstration"`) | `src/content/case-studies/software-ai-infra-studies.ts` (4), `src/content/case-studies/security-analytics-iot-studies.ts` (4) | `/case-studies`, `/case-studies/[slug]` (8) | For each real case study (`publicationStatus: "verified-client"`):<br>1. Verified Business Context & Constraints<br>2. Requirements & Scope<br>3. System Architecture & Integration Details<br>4. Implementation Milestones<br>5. Measured Post-Deployment KPIs & Real Client Quote<br>6. **Written Public Disclosure Permission** | High |
| `INFO-25` | **Verified Client Testimonials & Reviews** | **Missing** (Intentionally omitted everywhere to avoid fake reviews) | Currently none (can be added to `/`, `/about`, `/portfolio`, `/case-studies` once provided) | `/`, `/about`, `/portfolio`, `/case-studies` | Provide real client quotes with:<br>1. Reviewer Full Name & Designation<br>2. Company Name & Industry<br>3. Verified Quote Text<br>4. Related Service / Project<br>5. Written Consent to Publish | Medium |

---

## Section F: FAQs, Blog Content, Credentials & Legal Policies

| ID | Information Item | Current Project Status | Exact File Location(s) | Related Page(s) | What You Need to Provide / Confirm | Priority |
| --- | --- | --- | --- | --- | --- | :---: |
| `INFO-09` | **Frequently Asked Questions (FAQs)** | **Available in Project** (Homepage: 6 FAQs; Services: FAQs; Contact: 5 FAQs; Service/Industry pages: dedicated FAQs) | `src/content/homepage/index.ts` (`L590-626`), `src/content/services/services-page.ts`, `src/config/contact.ts` (`L144-175`) | `/`, `/services`, `/contact`, Service & Industry detail pages | Review existing FAQs and share any real recurring client questions (payment terms, site-survey fees, warranty/AMC terms, timelines) you want added. | Medium |
| `INFO-10` | **Engineering Blog Articles & Editorial Topics** | **Available in Project** (6 full `.mdx` technical articles + 12 categories; 6 categories currently rely on secondary tags rather than dedicated primary posts) | `content/blog/*.mdx` (6 files), `src/content/blog/categories.ts` | `/blog`, `/blog/[slug]` (6), `/blog/category/[category]` (12) | Review the 6 published technical articles for technical accuracy; optionally suggest priority topics for the 6 categories without primary articles (`artificial-intelligence`, `computer-vision`, `it-infrastructure`, `cctv-surveillance`, `iot-smart-automation`, `technology-trends`). | Low |
| `INFO-26` | **Official Accreditations, Awards, Certifications & Partner Tiers** | **Missing (Placeholder)** | `src/content/about/index.ts` (`L98-103`) | `/about`, Footer / Trust Strip (if applicable) | Provide ONLY genuinely held credentials (e.g., BASIS membership, ISO certifications, authorized vendor/OEM partnerships, government enlistment). If none apply yet, confirm removing the accreditation placeholder row cleanly. | Medium |
| `INFO-27` | **Legal Policies Finalization (Privacy Policy & Terms)** | **Missing Effective Dates & Counsel Approval** | `src/app/privacy-policy/page.tsx` (`L139-148`), `src/app/terms/page.tsx` (`L128-137`) | `/privacy-policy`, `/terms` | Provide:<br>1. Official Effective Date for Privacy Policy & Terms<br>2. Verified Privacy Contact Email<br>3. Confirmation of Governing Jurisdiction (Bangladesh) & Legal Counsel sign-off<br>4. Disclosure of any third-party analytics or form processors you plan to activate | **Critical** |

---

## Recommended Collection Sequence (Fastest Path to Production Launch)

1. **Batch 1 — Launch-Blocking Essentials (6 Critical Items):** `INFO-11` (Domain), `INFO-12` (Legal Name), `INFO-13` (Office Address), `INFO-14` (Business Email), `INFO-15` (Phone), `INFO-18` (Contact Form Endpoint/Mailto), `INFO-27` (Legal Effective Dates & Counsel Review).
2. **Batch 2 — Brand & Credibility Essentials (7 High Items):** `INFO-16` (WhatsApp), `INFO-17` (Business Hours), `INFO-19` (Social URLs), `INFO-20` (Founding Year/History), `INFO-22` (Founder/Leadership/Team Bios), `INFO-23` (Real Portfolio Projects), `INFO-24` (Real Case Studies).
3. **Batch 3 — Enhancement & Sign-Off Items:** Review `INFO-01`–`INFO-10`, plus optional `INFO-21`, `INFO-25`, `INFO-26`, `INFO-28`.
