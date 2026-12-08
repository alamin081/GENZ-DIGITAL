# GENZ DIGITAL — Missing Content, Placeholder & Incomplete Section Audit Report

**Document Type:** Detailed Placeholder, Demo Content & Missing Asset Diagnostic Report  
**Project:** GENZ DIGITAL Corporate Website (`106` Static/SSG Routes)  
**Audit Date:** 2026-12-08

> **গুরুত্বপূর্ণ ইতিবাচক পর্যবেক্ষণ (Honesty & Quality Baseline):**  
> সম্পূর্ণ কোডবেস অডিট করে নিশ্চিত হওয়া গেছে যে প্রজেক্টে **কোনো Lorem Ipsum**, **কোনো Fake Client**, **কোনো Fake Testimonial**, বা **কোনো কাল্পনিক Address/Phone/Certification** লুকিয়ে রাখা হয়নি। যেসব তথ্য এখনো পাওয়া যায়নি, সেগুলো স্বচ্ছভাবে `[Placeholder]` বা `Reference / Hypothetical Demonstration` হিসেবে চিহ্নিত আছে। তবে **Production Launch-এর আগে** নিচের প্রতিটি আইটেম বাস্তব তথ্য দিয়ে সম্পূর্ণ করা জরুরি।

---

## 1. Quick Integrity Scorecard

| Defect / Gap Category | Count Found | Verdict |
| --- | :---: | --- |
| Lorem Ipsum / Gibberish Text | **0** | Clean |
| Fabricated Testimonials / Fake Reviews | **0** | Clean |
| Fabricated Certifications / Fake Awards | **0** | Clean |
| Active Corporate & Contact Placeholders | **12 distinct placeholder fields** | **Action Required (User Must Provide)** |
| Inactive Contact Form (`draft-only` mode) | **1 (`NEXT_PUBLIC_CONTACT_*` unset)** | **Critical Launch Blocker** |
| Legal Effective Date & Counsel Notices | **2 pages (`/privacy-policy`, `/terms`)** | **Critical Launch Blocker** |
| Labeled Demonstration Projects & Case Studies (No Real Client Entries Yet) | **19 entries** (`11` Portfolio + `8` Case Studies) | **Action Required (User Must Provide Real Projects)** |
| Missing Sections Due to Missing Real Data | **2** (Team/Leadership on `/about`; Testimonials/Clients) | **Action Required Once User Provides Data** |
| Heavy Image Reuse Across Pages | **43+ page/gallery slots reusing `13` JPEGs** | **Upgrade Recommended** |
| Blog Categories Without Dedicated Primary Articles | **6 of 12 categories** (covered only via secondary tags) | **Low Priority Editorial Growth** |
| Unused Scaffolding Component | **1** (`src/components/layout/page-placeholder.tsx`) | **Harmless (Cleanup Later)** |

---

## 2. Critical & High-Priority Active Placeholders (Must Resolve Before Launch)

### Issue 1: Official Contact & Social Placeholders in Site Config, Footer & Contact Page
- **File Locations:**
  - `src/config/site.ts` (`L33-49`)
  - `src/config/contact.ts` (`L118-143`)
  - `src/components/layout/site-footer.tsx` (`L28-55`, `L108-130`)
  - `src/app/contact/page.tsx` (`L168-246`)
- **Pages & Sections:** Global Footer (all 106 routes) + `/contact` (Contact Information Sidebar)
- **Exact Problem Found:**
  - Office Address displays `"Office Address — To Be Updated (Bangladesh)"`
  - Business Email displays `"Corporate Email — To Be Updated"`
  - Telephone displays `"Telephone — To Be Updated"`
  - Business Hours displays `"Business Hours — To Be Updated (Bangladesh Standard Time, UTC+6)"`
  - 5 Social Channels (`LinkedIn`, `Facebook`, `X / Twitter`, `GitHub`, `YouTube`) render as non-clickable `<span>` placeholder chips with caption `"Official social profile links will be added upon publication."`
  - WhatsApp Business contact is not yet present.
  - Because no verified physical street address exists, `LocalBusiness` JSON-LD is intentionally omitted in `src/lib/structured-data/schemas.ts` (`L13-14`), and `Organization.sameAs` is omitted.
- **Required from User:** `INFO-13` (Address), `INFO-14` (Email), `INFO-15` (Phone), `INFO-16` (WhatsApp), `INFO-17` (Business Hours), `INFO-19` (Verified Social URLs).

---

### Issue 2: Contact Form Operating in `draft-only` Mode (Not Submitting Live Leads)
- **File Locations:**
  - `.env.example` (`L6-12`)
  - `src/config/contact.ts` (`L56-86`)
  - `src/components/contact/project-inquiry-form.tsx`
- **Page & Section:** `/contact` — Project Inquiry Form
- **Exact Problem Found:** Because neither `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` nor `NEXT_PUBLIC_CONTACT_EMAIL` is configured yet, the form validates user inputs locally and outputs a copyable brief (`mode: "draft-only"`) rather than transmitting leads automatically.
- **Required from User:** `INFO-18` (Confirm external HTTPS form service like Formspree/Web3Forms OR approve `mailto:` handoff with `INFO-14`).

---

### Issue 3: Production Domain Verification (`NEXT_PUBLIC_SITE_URL`)
- **File Locations:** `.env.example` (`L4`), `src/config/site.ts` (`L3-12`)
- **Page & Section:** All 106 Pages (`canonical`, `og:url`, `sitemap.xml`, `robots.txt`, JSON-LD `@id`)
- **Exact Problem Found:** Defaults to `https://genzdigital.com.bd` as a configurable placeholder until final domain ownership is confirmed.
- **Required from User:** `INFO-11` (Confirm exact final live domain URL).

---

### Issue 4: Six Active Editable Corporate Profile Placeholders on About Us
- **File Locations:** `src/content/about/index.ts` (`L63-103`), `src/components/about/about-company-intro.tsx` (`L64-112`)
- **Page & Section:** `/about` — Section 2 (`Verified Positioning & Editable Company Facts`)
- **Exact Problem Found:** Six cards visibly display yellow/tech `"Editable Placeholder"` badges in production UI:
  1. `Founded`: `"[Placeholder — Insert Verified Founding Year]"` (`L65`)
  2. `Engineering & Operations Team`: `"[Placeholder — Insert Verified Team Size / Structure]"` (`L72`)
  3. `Office Location(s)`: `"Office Address — To Be Updated (Bangladesh)"` (`L79`)
  4. `Leadership & Legal Profile`: `"[Placeholder — Insert Leadership Bios & Registration Info]"` (`L86`)
  5. `Company History & Milestones`: `"[Placeholder — Insert Verified Key Milestones]"` (`L93`)
  6. `Verified Accreditations`: `"[Placeholder — Add Official Accreditations or Memberships Only]"` (`L100`)
- **Required from User:** `INFO-12`, `INFO-13`, `INFO-20`, `INFO-21`, `INFO-22`, `INFO-26` (or explicit instruction on which rows to remove if not yet applicable).

---

### Issue 5: Editable Legal Notices & Missing Effective Dates on Privacy Policy & Terms
- **File Locations:**
  - `src/app/privacy-policy/page.tsx` (`L131-149`)
  - `src/app/terms/page.tsx` (`L120-137`)
- **Pages & Sections:** `/privacy-policy` & `/terms` — Top Warning Notice Banner
- **Exact Problem Found:** Both legal pages display a visible warning panel containing:
  - `Effective Date: [Placeholder — Insert Official Effective Date]`
  - `Corporate Privacy Contact: Corporate Email — To Be Updated`
  - `"Have qualified legal counsel review and finalize this policy..."`
- **Required from User:** `INFO-12` (Legal Entity Name), `INFO-14` (Privacy Email), `INFO-27` (Official Effective Dates & Legal Counsel approval).

---

## 3. Demonstration / Sample Content Awaiting Real Client Replacements

### Issue 6: All 11 Portfolio Projects & 3 Homepage Featured Projects Are Reference Demonstrations
- **File Locations:**
  - `src/content/projects/software-ai-projects.ts` (`5` demos)
  - `src/content/projects/infra-security-projects.ts` (`6` demos)
  - `src/content/homepage/index.ts` (`L413-468`, `3` featured demos)
  - `src/components/sections/home/featured-projects-section.tsx` (`Sample Demonstration` badge)
  - `src/components/services/landing/service-landing-template.tsx` (`L659-705`, `Sample Demonstration` badge)
- **Pages & Sections:** `/`, `/portfolio`, `/portfolio/[slug]` (11 routes), and Software/AI/Advisory Service Landing Pages
- **Exact Problem Found:** Zero real client projects are published yet; all 11 entries are clearly labeled `"Reference Demonstration"` architectures reusing the 13 generic JPEGs.
- **Required from User:** `INFO-23` (Real project records + written client display permission) + `ASSET-10` (Real UI/app screenshots) + `ASSET-11` (Real deployment photos).

---

### Issue 7: All 8 Technical Case Studies Are Hypothetical Demonstrations
- **File Locations:**
  - `src/content/case-studies/software-ai-infra-studies.ts` (`4` studies)
  - `src/content/case-studies/security-analytics-iot-studies.ts` (`4` studies)
  - `src/components/case-studies/case-study-template.tsx` (`L63`, `L246`)
- **Pages & Sections:** `/case-studies`, `/case-studies/[slug]` (8 routes)
- **Exact Problem Found:** Every case study has `publicationStatus: "hypothetical-demonstration"` and displays a warning banner. Additionally, all `8` hero images + `24` gallery slots (`32` total references) recycle the exact same `13` homepage/service JPEGs.
- **Required from User:** `INFO-24` (Real client case studies with measured outcomes & authorization) + `ASSET-10` / `ASSET-11` (Real screenshots & field photos).

---

## 4. Missing Sections & Missing Real Company Photography

### Issue 8: Missing Founder, Leadership & Team Section on `/about` (and Generic Blog Authors)
- **File Locations:** `src/app/about/page.tsx`, `src/content/about/index.ts`, `src/content/blog/authors.ts`
- **Pages & Sections:** `/about` (no Team section exists yet), `/blog/[slug]` (uses 5 discipline team aliases instead of named engineers)
- **Exact Problem Found:** No real team names, bios, designations, or official team/founder portraits exist in the project.
- **Required from User:** `INFO-22` (Founder/CEO/Team profiles) + `ASSET-07` (Founder portraits) + `ASSET-08` (Team headshots).

---

### Issue 9: Missing Real Office & Workspace Photography
- **File Locations:** `src/content/about/index.ts` (`L135`, `L159`, `L386`), `src/app/contact/page.tsx`
- **Pages & Sections:** `/about` (Hero, Company Intro, Why Choose), `/contact`
- **Exact Problem Found:** `0` real photographs of GENZ DIGITAL's Bangladesh office, workspace, or team exist in `public/images/`.
- **Required from User:** `ASSET-09` (Authentic office/workspace photos).

---

### Issue 10: Missing Verified Client Testimonials & Partner Logos
- **File Locations:** Not yet created in codebase (deliberately excluded to prevent fabricated reviews/logos).
- **Pages & Sections:** `/`, `/about`, `/portfolio`, `/case-studies`
- **Exact Problem Found:** Zero verified testimonials or partner/client logos exist.
- **Required from User:** `INFO-25` (Real testimonials with written consent) + `ASSET-12` (Authorized partner/client logos, optional).

---

## 5. Visual Reuse, Editorial Coverage & Minor Housekeeping Gaps

### Issue 11: Repeated Image Usage Across 9 Service Pages, 8 Industry Pages & 6 Blog Posts
- **File Locations:**
  - `src/content/services/pages/*.ts` (`9` files: `web-development`, `mobile-app-development`, `ai-solutions`, `ai-automation`, `computer-vision`, `video-analytics`, `access-control-systems`, `smart-automation`, `it-consultancy`)
  - `src/content/industries/*.ts` (all `8` industry files)
  - `content/blog/*.mdx` (all `6` published posts)
- **Exact Problem Found:** These `23` pages all reuse the same `13` JPEGs from `public/images/homepage/` and `public/images/services/`.
- **Resolution:** Agent can source licensed royalty-free visuals (`ASSET-19`, `ASSET-20`, `ASSET-21`) or create bespoke SVG diagrams (`ASSET-14`, `ASSET-17`) once approved — or use User's real photos (`ASSET-10`, `ASSET-11`) where available.

---

### Issue 12: Six Blog Categories Have Zero Primary Articles (Secondary Tag Only)
- **File Locations:** `content/blog/*.mdx`, `src/content/blog/categories.ts`
- **Pages & Sections:** `/blog/category/artificial-intelligence`, `/blog/category/computer-vision`, `/blog/category/it-infrastructure`, `/blog/category/cctv-surveillance`, `/blog/category/iot-smart-automation`, `/blog/category/technology-trends`
- **Exact Problem Found:** None of the 12 categories are empty (each matches 1–3 articles via `secondaryCategories`), so zero broken/empty category pages exist — however, 6 categories do not yet have a dedicated `primary` article.
- **Resolution:** Optional post-launch content roadmap (`INFO-10` + `ASSET-21`).

---

### Issue 13: Unused Scaffolding Component (`PagePlaceholder`)
- **File Locations:** `src/components/layout/page-placeholder.tsx`, `src/components/layout/index.ts` (`L2-4`)
- **Pages & Sections:** None (unused in all 106 routes)
- **Exact Problem Found:** Early scaffolding component `PagePlaceholder` is still exported but never mounted on any page.
- **Resolution:** Safe to delete during a future cleanup phase; zero user action required.
