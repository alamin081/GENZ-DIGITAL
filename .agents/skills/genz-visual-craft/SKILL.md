---
name: genz-visual-craft
description: >-
  Guides visual upgrades, UI/UX refinements, bespoke inline SVG technical
  visualizations, and CSS-first motion design for the GENZ DIGITAL Next.js
  corporate website. Use whenever designing, styling, illustrating, or animating
  sections, cards, heroes, or architectural diagrams in this repository.
---

# GENZ DIGITAL Visual Craft & Motion Standards

Use this skill for all UI/UX polish, visual storytelling, inline SVG technical diagrams, and motion enhancements across GENZ DIGITAL.

## 1. Brand Aesthetic & Design Token Discipline

Always build on the existing OKLCH design system in `src/styles/globals.css` and `src/config/design-tokens.ts` rather than introducing ad-hoc hex colors or parallel styling paradigms:

- **Aesthetic Direction:** *Precision Infrastructure x Applied Intelligence* — authoritative enterprise engineering, clean porcelain light reading bands alternating with deep obsidian-navy showcase bands (`surface="dark"` / `bg-surface-dark`).
- **Core Palette Tokens:**
  - Dark surfaces: `--surface-dark` (`#04152E`), `--surface-dark-elevated` (`#062750`), `--surface-dark-border`.
  - Light surfaces: `--background` (`#FAFBFD`), `--surface-subtle` (`#F2F5FA`), `--card` (`#FFFFFF`), `--border`.
  - Brand & domain accents: `--brand` (`#2563EB`), `--accent-emerald` (`#006B35` light / `#22C572` dark), `--accent-cyan` (`#0284C7` light / `#38BDF8` dark), `--status-warning` (`#9A5B04`), `--destructive` (`#E21713`).
- **Typography:** `Plus Jakarta Sans` (`--font-heading`) for display/headings, `Inter` (`--font-sans`) for body copy, `JetBrains Mono` (`--font-mono`) for technical eyebrows, telemetry labels, and architectural specs.
- **Logo Integrity:** Always render the official brand mark via `<BrandLogo />` (`src/components/ui/brand-logo.tsx`). Never alter, stretch, or recolor the official logo PNGs.

## 2. CSS + SVG-First Motion Architecture

Default strictly to zero-dependency motion primitives:

1. **Native CSS Transitions & Keyframes (`src/styles/globals.css`):**
   - Use GPU-composited properties only: `transform`, `opacity`, and SVG `stroke-dashoffset`.
   - Never animate `width`, `height`, `top`, `left`, `margin`, or `padding` (prevents layout thrashing and preserves `CLS = 0`).
   - Reuse existing motion tokens (`--duration-fast: 150ms`, `--duration-base: 220ms`, `--duration-slow: 360ms`, `--ease-standard`, `--ease-decelerate`).
2. **Lightweight `IntersectionObserver` Scroll Reveals:**
   - Isolate scroll-triggered reveals inside a single small `"use client"` leaf wrapper (e.g., `RevealOnScroll`) that toggles a CSS data-attribute or class once visible (`threshold: 0.12`, `rootMargin: "0px 0px -48px 0px"`, disconnect after reveal).
   - **LCP Rule:** NEVER hide above-the-fold Hero content (`<h1>`, hero copy, primary CTA, hero visual) at `opacity: 0` waiting for JS hydration. Above-the-fold content must render immediately visible in initial SSR HTML.
   - **SEO / No-JS Safety:** Keep text content in initial SSR HTML and ensure fallback visibility if JS is slow or disabled.
3. **Reduced-Motion Compliance:**
   - Every new CSS `@keyframes`, SVG pulse/flow animation, or JS reveal MUST degrade cleanly under `@media (prefers-reduced-motion: reduce)` with instant visibility and zero movement.
4. **External Animation Library Gate:**
   - Do **not** install `gsap`, `@gsap/react`, `framer-motion`, `lottie`, or `three` without explicit user approval.
   - Only propose `gsap` + `@gsap/react` if a specific interaction genuinely requires scroll-scrubbed timelines, pinned sections, or multi-stage SVG path choreography that CSS + `IntersectionObserver` cannot cleanly achieve.

## 3. Inline SVG Technical Visualizations

Follow the pattern established in `src/components/services/iot/iot-architecture-svg.tsx` and `src/components/services/advisory/advisory-framework-svg.tsx`:

- Author custom inline React SVG Server Components with explicit `viewBox`, responsive `w-full h-auto`, and CSS custom properties / Tailwind color tokens (`text-brand`, `text-accent-cyan-bright`, `stroke-border`, etc.).
- Keep decorative SVGs `aria-hidden="true"`; give informative technical diagrams `role="img"`, an accessible `<title>`, and `aria-labelledby`.
- Use crisp architectural lines, subtle dashed signal flows (`stroke-dasharray` + slow CSS `stroke-dashoffset` animation), node indicators, and readable monospace labels (`>= 11px` equivalent on desktop; responsive stacking or clean viewBox scaling on `360px` mobile).

## 4. Visual Craft Quality Checks

Before concluding any visual change:
1. Verify visual hierarchy, whitespace rhythm, and light/dark band alternation across **Mobile (`390px`)**, **Tablet (`768px`)**, and **Desktop (`1440px`)** using the Chrome DevTools plugin or headless Chrome screenshots.
2. Confirm zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
3. Confirm no visual flourish obscures text readability or weakens WCAG AA contrast (`>= 4.5:1` body text, `>= 3:1` large text & UI controls).
