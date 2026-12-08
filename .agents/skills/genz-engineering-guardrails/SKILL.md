---
name: genz-engineering-guardrails
description: >-
  Enforces Next.js 16.5 App Router architecture, React 19 Server Component
  boundaries, Core Web Vitals budgets, WCAG 2.1 AA accessibility, strict CSP
  security, and Technical SEO standards for GENZ DIGITAL. Use before editing
  components, layouts, styles, metadata, or routes in this repository.
---

# GENZ DIGITAL Engineering, Performance, Security & SEO Guardrails

Apply these mandatory verification gates during every visual or structural update to preserve the verified production baseline (**106 static/SSG routes**, **97–100 Mobile Lighthouse Performance**, **100 Accessibility**, **100 Best Practices**, **100 SEO**).

## 1. Architecture & React Server Component Boundaries

- **Preserve Next.js 16.5 App Router + SSG:** Never introduce a backend database, Astro, or dynamic runtime dependencies. Keep all pages prerendered (`○ Static` / `● SSG`).
- **Check Local Next.js 16.5 Docs First:** Before changing Next.js APIs (`Image`, `Metadata`, `next.config.ts`), verify against `node_modules/next/dist/docs/` or Context7 MCP.
- **Keep `"use client"` Strictly on Small Leaves:** Never add `"use client"` to `page.tsx`, `layout.tsx`, or full-section containers that render static copy, images, or cards. Wrap only interactive micro-leaves or thin reveal boundaries, passing Server Component `children` through props.
- **No Unnecessary Dependencies:** Keep `package.json` lean. Never install external libraries without explicit user approval.

## 2. Core Web Vitals & Bundle Budgets

Protect the established production benchmarks:

| Metric | Target Ceiling | Hard Rules |
| --- | --- | --- |
| **LCP (Mobile)** | `<= 2.5 s` | Keep Hero `<h1>` and hero `next/image` immediately visible in SSR HTML (`priority` strictly on above-the-fold hero media and header `<BrandLogo />`). |
| **TBT / INP** | `TBT <= 50 ms` / `INP <= 200 ms` | Avoid heavy client JS, synchronous scroll listeners, or unthrottled resize handlers. Prefer CSS transitions and `IntersectionObserver`. |
| **CLS** | `<= 0.1` (target `0`) | Always define explicit aspect ratios (`aspect-video`, `aspect-[4/3]`) or explicit `width`/`height` on images, SVGs, and animated containers. |
| **Image Hygiene** | `100% next/image` | Zero raw `<img>` tags; accurate `sizes`; lazy-load all below-the-fold images; keep images self-hosted in `public/images/`. |

## 3. Security & Strict Content Security Policy (`next.config.ts`)

- **Zero External Scripts or CDNs:** Preserve `script-src 'self' 'unsafe-inline'` and `img-src 'self' data: blob:`. Never load third-party widget scripts, Google Font `<link>` tags, or external CDN assets.
- **No Unsafe HTML Sinks:** Never use `eval()`, `innerHTML`, or `dangerouslySetInnerHTML` (except the escaped `<JsonLd />` component in `src/components/seo/json-ld.tsx`).
- **External Links & Secrets:** Every `target="_blank"` link must include `rel="noopener noreferrer"`. Never expose secrets or invent unprovided contact details.

## 4. WCAG 2.1 AA Accessibility Requirements

- **Color Contrast:** Maintain `>= 4.5:1` for normal text and `>= 3:1` for large text and UI controls on both porcelain/subtle light surfaces and obsidian dark surfaces.
- **Semantic Landmarks & Lists:** Preserve single `<main id="main-content">`, skip-to-content link, descriptive `<nav aria-label="...">`, and valid `<dl>`/`<ul>` nesting (never wrap `<dt>`/`<dd>` in extra non-direct container divs).
- **Keyboard & Focus:** Ensure every interactive control has a visible `:focus-visible` ring and full keyboard support (`Tab`, `Enter`, `Space`, `Escape`).
- **Zero Fabrication:** Never invent client names, testimonials, awards, certifications (`ISO 27001`, `SOC 2`, `Tier III`), or contact details in any visual mockup or metric badge.

## 5. Technical SEO Preservation

- Preserve **exactly one `<h1>`** per page and logical `<h2>` → `<h3>` hierarchy.
- Never alter canonical routes, `src/app/sitemap.ts`, `src/app/robots.ts`, `next.config.ts` 308 redirects, or JSON-LD schemas without validating zero regressions.
- Never hide primary headings, service descriptions, or internal links from SSR HTML.

## 6. Mandatory Pre-Completion Verification Commands

Run these gates after every implementation phase:

```bash
npm run typecheck
npm run lint
npm run build
```

Then verify live against `next start`:
1. `0` console errors and `0` React hydration mismatches in Chrome.
2. `0` horizontal overflows across Mobile (`360px`/`390px`), Tablet (`768px`), and Desktop (`1440px`).
3. Mobile Lighthouse scores preserved (`Performance >= 95`, `Accessibility = 100`, `Best Practices = 100`, `SEO = 100`).
