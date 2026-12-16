# GENZ DIGITAL — Production Domain, SEO & Vercel Deployment Configuration

This document records the authoritative production domain, Technical SEO, environment variable, Vercel hosting, and Namecheap DNS configuration for **GENZ DIGITAL**.

---

## 1. Project Configuration

| Setting | Value / Implementation | Source File |
| --- | --- | --- |
| **Production Domain** | `https://genzdigital.me` | `src/config/site.ts` |
| **Preferred Primary Canonical Domain** | `https://genzdigital.me` (apex, HTTPS, no trailing slash) | `src/config/site.ts`, `src/lib/utils/url.ts`, `next.config.ts` |
| **Secondary Redirect Domain** | `https://www.genzdigital.me` → `308` permanent redirect to `https://genzdigital.me` | Configured in Vercel Domains Dashboard |
| **Metadata Base URL** | `metadataBase: new URL(siteConfig.url)` (`https://genzdigital.me`) | `src/lib/seo/metadata.ts`, exported via `src/app/layout.tsx` |
| **Title Template** | Default: `GENZ DIGITAL \| Engineering Resilient Digital & Physical Systems`, Template: `%s \| GENZ DIGITAL` | `src/lib/seo/metadata.ts` |
| **Sitemap URL** | `https://genzdigital.me/sitemap.xml` (`76` unique canonical HTTPS URLs; excludes `/design-system` and system routes) | `src/app/sitemap.ts` |
| **Robots URL** | `https://genzdigital.me/robots.txt` (`Allow: /`, references `https://genzdigital.me/sitemap.xml`) | `src/app/robots.ts` |
| **Canonical URLs** | Emitted per indexable route via `createPageMetadata({ path })`; `/design-system` and 404 pages remain `noindex` without inheriting canonical `/` | `src/lib/seo/metadata.ts` |
| **Open Graph & Twitter Cards** | Absolute `https://genzdigital.me` URLs and OG/Twitter images (`/images/brand/genz-digital-og.png`, `1200×630`, plus article featured images on blog posts) | `src/lib/seo/metadata.ts`, `src/app/blog/[slug]/page.tsx` |
| **Structured Data (JSON-LD)** | `Organization`, `WebSite`, `ProfessionalService`, `AboutPage`, `ContactPage`, `CollectionPage`, `OfferCatalog`, `Service`, `Blog`, `Article`, `CreativeWork`, `BreadcrumbList`, `FAQPage` — all anchored to `https://genzdigital.me` | `src/lib/structured-data/schemas.ts`, page templates |
| **Trailing Slash Policy** | `trailingSlash: false` | `next.config.ts` |

### Environment Variables

Set under **Vercel Dashboard → Project Settings → Environment Variables** (Production & Preview):

| Variable | Required | Production Value | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | **Recommended** | `https://genzdigital.me` | Explicitly locks the canonical origin used for `metadataBase`, canonical links, Open Graph, JSON-LD, `sitemap.xml`, and `robots.txt`. Safely defaults to `https://genzdigital.me` if unset or misconfigured. |
| `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` | Optional | `https://formspree.io/f/<your-form-id>` (or similar HTTPS form processor) | Enables direct HTTPS JSON `POST` form submission on `/contact`. When unset, `/contact` operates cleanly in honest `mailto:` client handoff mode. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Verified corporate email (defaults to `siteConfig.contact.email`) | Overrides the recipient address used for `mailto:` handoff on `/contact`. |

> **Security Rules:**
> - Never commit `.env` or `.env.local` (already excluded in `.gitignore`).
> - Never place private API keys, SMTP credentials, or tokens in any `NEXT_PUBLIC_*` variable.
> - Only placeholder values are stored in `.env.example`.

---

## 2. Vercel Manual Configuration

Perform these steps directly in the **Vercel Dashboard** after pushing `main` to GitHub:

1. **Import the GitHub Repository:**
   - Open Vercel Dashboard → **Add New → Project** → import `alamin081/GENZ-DIGITAL`.
   - Confirm Build Settings:
     - **Framework Preset:** `Next.js`
     - **Root Directory:** `./`
     - **Build Command:** `next build` (default)
     - **Output Directory:** Automatic (`.next`)
     - **Production Branch:** `main`
   - Add `NEXT_PUBLIC_SITE_URL=https://genzdigital.me` (and optional contact variables if desired), then click **Deploy**.
2. **Attach Domains:**
   - Go to **Project Settings → Domains**.
   - Add `genzdigital.me` as the **Primary Production Domain**.
   - Add `www.genzdigital.me` and configure it to **Redirect (`308 Permanent Redirect`) to `https://genzdigital.me`**.
3. **Copy Exact DNS Records from Vercel:**
   - Vercel will display the exact DNS records required for `genzdigital.me` (apex) and `www.genzdigital.me` (`www`) in the Domains panel.
   - Always copy the **exact values displayed in your Vercel dashboard** (do not hardcode guessed IP addresses or CNAME targets in Next.js or Namecheap).
4. **Verify DNS & SSL:**
   - Wait for DNS propagation (typically a few minutes to 1 hour).
   - Confirm Vercel displays **Valid Configuration** and an active **SSL / TLS Certificate** for both `genzdigital.me` and `www.genzdigital.me`.

---

## 3. Namecheap Advanced DNS Configuration

DNS records are managed exclusively in **Namecheap**, never in Next.js source code or `next.config.ts`.

1. Sign in to **Namecheap** → **Domain List** → click **Manage** next to `genzdigital.me` → open the **Advanced DNS** tab.
2. Understand the two host entries you will configure:
   - **Root / Apex Domain (`@`):** Controls `genzdigital.me` (your primary canonical domain). Add the exact record type (typically an `A` Record or `ALIAS` Record as instructed by Vercel) with Host `@` and the exact target value shown in Vercel's Domains panel.
   - **WWW Subdomain (`www`):** Controls `www.genzdigital.me` (which Vercel redirects via `308` to `https://genzdigital.me`). Add the exact `CNAME` Record with Host `www` and the exact target hostname shown in Vercel's Domains panel.
3. Remove any conflicting default Namecheap parking `URL Redirect` or old `A`/`CNAME` records for `@` and `www` so Vercel can verify ownership and issue SSL cleanly.
4. Save changes and click **Refresh** in **Vercel → Project Settings → Domains** until both domains show valid SSL.

---

## 4. Post-Deployment Verification Checklist

After `https://genzdigital.me` goes live on Vercel:

- [ ] `https://genzdigital.me/` loads over HTTPS (`200 OK`) with valid SSL certificate.
- [ ] `https://www.genzdigital.me/` redirects (`308`) to `https://genzdigital.me/`.
- [ ] `https://genzdigital.me/robots.txt` returns `200 OK` and references `Sitemap: https://genzdigital.me/sitemap.xml`.
- [ ] `https://genzdigital.me/sitemap.xml` returns `200 OK` with `76` `https://genzdigital.me/...` canonical URLs.
- [ ] `https://genzdigital.me/design-system` emits `<meta name="robots" content="noindex, follow">`.
- [ ] Legacy redirects resolve directly with `308`:
  - `/services/it-infrastructure-data-center` → `/services/it-infrastructure-networking`
  - `/services/it-consultancy` → `/services`
  - `/services/cybersecurity` → `/services`
- [ ] Submit `https://genzdigital.me/sitemap.xml` in **Google Search Console** under the `https://genzdigital.me` property.
