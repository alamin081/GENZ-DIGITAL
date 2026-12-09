import type { Metadata } from "next";
import {
  Activity,
  ArrowRight,
  Cpu,
  Lock,
  Server,
  ShieldCheck,
} from "lucide-react";
import {
  ActionLink,
  Badge,
  BrandLogo,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  FormField,
  Input,
  Panel,
  Section,
  SectionHeader,
  Select,
  Separator,
  Textarea,
} from "@/components/ui";
import { designSystemTokens } from "@/config/design-tokens";
import { servicesConfig } from "@/config/services";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Design System",
  description:
    "GENZ DIGITAL enterprise visual identity, color tokens, typography scale, spacing system, navigation, cards, panels, and accessible form controls.",
  path: "/design-system",
  noIndex: true,
});

export default function DesignSystemPage() {
  return (
    <>
      {/* Hero Band — Dark Obsidian Command */}
      <Section
        surface="dark"
        spacing="spacious"
        pattern="grid-radial"
        bordered="bottom"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-5 lg:col-span-8">
            <Badge variant="dark-tech">GENZ DIGITAL Design System v1.0</Badge>
            <h1 className="text-display-2xl text-surface-dark-foreground">
              Precision Infrastructure meets Applied Intelligence.
            </h1>
            <p className="text-body-lg max-w-2xl text-surface-dark-muted">
              A unified enterprise visual language engineered to carry software
              platforms, AI workflows, Tier-III data centers, intelligent CCTV,
              access control, IoT telemetry, and cybersecurity advisory with
              consistent authority.
            </p>
          </div>

          <div className="lg:col-span-4">
            <Panel variant="dark" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <BrandLogo variant="dark" size="default" />
                <BrandLogo variant="dark" layout="mark" size="sm" />
              </div>
              <Separator tone="dark" />
              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                <div>
                  <p className="text-surface-dark-muted">Identity</p>
                  <p className="text-surface-dark-foreground">Official Assets</p>
                </div>
                <div>
                  <p className="text-surface-dark-muted">Grid Base</p>
                  <p className="text-surface-dark-foreground">4px / 1280px</p>
                </div>
              </div>
            </Panel>
          </div>
        </div>
      </Section>

      {/* 00. Multi-Variant Smart Adaptive Brand Logo System */}
      <Section surface="subtle" spacing="default" bordered="bottom">
        <SectionHeader
          eyebrow="00 — Brand Logo System"
          title="Smart Background-Adaptive Logo Visibility Matrix"
          description="Every tile below renders BrandLogo in automatic detection mode. The component inspects its parent surface luminance, chroma, and gradient stops at runtime to switch PNG variants and apply subtle adaptive contrast, soft blink, glow pulse, and silhouette-masked light sweep."
          className="mb-10"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div
            data-logo-bg-test="pure-white"
            className="flex flex-col justify-between gap-6 rounded-xl border border-border bg-[#FFFFFF] p-6"
          >
            <div className="flex items-center justify-between gap-4">
              <BrandLogo variant="auto" size="default" />
              <BrandLogo variant="auto" layout="mark" size="default" />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              01 &bull; Pure White (#FFFFFF) &bull; Auto
            </p>
          </div>

          <div
            data-logo-bg-test="light-grey"
            className="flex flex-col justify-between gap-6 rounded-xl border border-slate-300 bg-[#E2E8F0] p-6"
          >
            <div className="flex items-center justify-between gap-4">
              <BrandLogo variant="auto" size="default" />
              <BrandLogo variant="auto" layout="mark" size="default" />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-700">
              02 &bull; Light Grey (#E2E8F0) &bull; Auto
            </p>
          </div>

          <div
            data-logo-bg-test="pure-black"
            className="flex flex-col justify-between gap-6 rounded-xl border border-surface-dark-border bg-[#000000] p-6"
          >
            <div className="flex items-center justify-between gap-4">
              <BrandLogo variant="auto" size="default" />
              <BrandLogo variant="auto" layout="mark" size="default" />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-surface-dark-muted">
              03 &bull; Pure Black (#000000) &bull; Auto
            </p>
          </div>

          <div
            data-logo-bg-test="deep-navy"
            className="flex flex-col justify-between gap-6 rounded-xl border border-surface-dark-border bg-[#04152E] p-6"
          >
            <div className="flex items-center justify-between gap-4">
              <BrandLogo variant="auto" size="default" />
              <BrandLogo variant="auto" layout="mark" size="default" />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-surface-dark-muted">
              04 &bull; Deep Navy Blue (#04152E) &bull; Auto
            </p>
          </div>

          <div
            data-logo-bg-test="dark-green"
            className="flex flex-col justify-between gap-6 rounded-xl border border-emerald-700/40 bg-[#006B35] p-6"
          >
            <div className="flex items-center justify-between gap-4">
              <BrandLogo variant="auto" size="default" />
              <BrandLogo variant="auto" layout="mark" size="default" />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-white/90">
              05 &bull; Dark Green (#006B35) &bull; Auto
            </p>
          </div>

          <div
            data-logo-bg-test="light-green"
            className="flex flex-col justify-between gap-6 rounded-xl border border-emerald-300 bg-[#BBF7D0] p-6"
          >
            <div className="flex items-center justify-between gap-4">
              <BrandLogo variant="auto" size="default" />
              <BrandLogo variant="auto" layout="mark" size="default" />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-950">
              06 &bull; Light Green (#BBF7D0) &bull; Auto
            </p>
          </div>

          <div
            data-logo-bg-test="blue-gradient"
            className="flex flex-col justify-between gap-6 rounded-xl border border-blue-500/30 p-6"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #04152E 0%, #1D4ED8 52%, #38BDF8 100%)",
            }}
          >
            <div className="flex items-center justify-between gap-4">
              <BrandLogo variant="auto" size="default" />
              <BrandLogo variant="auto" layout="mark" size="default" />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-white/90">
              07 &bull; Blue Gradient &bull; Auto
            </p>
          </div>

          <div
            data-logo-bg-test="green-gradient"
            className="flex flex-col justify-between gap-6 rounded-xl border border-emerald-400/30 p-6"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #064E3B 0%, #059669 52%, #10B981 100%)",
            }}
          >
            <div className="flex items-center justify-between gap-4">
              <BrandLogo variant="auto" size="default" />
              <BrandLogo variant="auto" layout="mark" size="default" />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-white/90">
              08 &bull; Green Gradient &bull; Auto
            </p>
          </div>

          <div
            data-logo-bg-test="mixed-gradient"
            className="flex flex-col justify-between gap-6 rounded-xl border border-white/20 p-6"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #0F172A 0%, #1D4ED8 35%, #006B35 70%, #E21713 100%)",
            }}
          >
            <div className="flex items-center justify-between gap-4">
              <BrandLogo variant="auto" size="default" />
              <BrandLogo variant="auto" layout="mark" size="default" />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-white/90">
              09 &bull; Mixed Color Gradient &bull; Auto
            </p>
          </div>
        </div>
      </Section>

      {/* 1 & 2. Color System */}
      <Section surface="canvas" spacing="default" bordered="bottom">
        <SectionHeader
          eyebrow="01 — Color Architecture"
          title="Primary, Secondary, Accent & Surface Tokens"
          description="Calibrated in OKLCH for predictable WCAG AA/AAA contrast across light editorial bands and high-contrast obsidian infrastructure sections."
          className="mb-12"
        />

        <div className="space-y-10">
          {(
            [
              ["Primary & Brand Identity", designSystemTokens.colors.brand],
              ["Domain Accents & Semantic Status", designSystemTokens.colors.accents],
              ["Neutral Surfaces & Hairline Borders", designSystemTokens.colors.surfaces],
            ] as const
          ).map(([groupTitle, swatches]) => (
            <div key={groupTitle} className="space-y-4">
              <h3 className="text-heading-sm text-foreground">{groupTitle}</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {swatches.map((swatch) => (
                  <Card key={swatch.name} className="overflow-hidden">
                    <div className={`h-20 w-full ${swatch.swatchClass}`} />
                    <div className="space-y-1.5 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-foreground">
                          {swatch.name}
                        </p>
                        <code className="font-mono text-[11px] text-muted-foreground">
                          {swatch.hexApprox}
                        </code>
                      </div>
                      <p className="font-mono text-[11px] text-brand">
                        {swatch.token}
                      </p>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {swatch.role}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 3 & 4. Typography System */}
      <Section surface="subtle" spacing="default" bordered="bottom">
        <SectionHeader
          eyebrow="02 — Typography System"
          title="Fluid Editorial & Technical Type Scale"
          description="Plus Jakarta Sans delivers geometric architectural authority for display headings, Inter ensures fatigue-free long-form legibility, and JetBrains Mono frames technical specs and SLA metrics."
          className="mb-12"
        />

        <Card>
          <div className="divide-y divide-border">
            {designSystemTokens.typography.map((item) => (
              <div
                key={item.label}
                className="grid gap-4 p-6 lg:grid-cols-12 lg:items-center"
              >
                <div className="space-y-1 lg:col-span-4">
                  <p className="text-sm font-semibold text-foreground">
                    {item.label}
                  </p>
                  <p className="font-mono text-xs text-brand">
                    .{item.className}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.font} &bull; Weight {item.weight}
                  </p>
                </div>
                <div className="space-y-1.5 lg:col-span-8">
                  <p className={`${item.className} text-foreground`}>
                    Engineering resilient digital &amp; physical infrastructure.
                  </p>
                  <p className="text-xs text-muted-foreground">{item.usage}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </Section>

      {/* 5, 6 & 7. Spacing, Breakpoints & Containers */}
      <Section surface="canvas" spacing="default" bordered="bottom">
        <SectionHeader
          eyebrow="03 — Layout, Spacing & Breakpoints"
          title="Mobile-First Grid, Containers & Section Rhythm"
          description="Built on a 4px spatial unit with predictable container widths and responsive vertical rhythm that scales smoothly from 360px mobile viewports to 1440px+ widescreen monitors."
          className="mb-12"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <Panel variant="default" className="space-y-5">
            <div>
              <p className="text-eyebrow text-brand">Container Widths</p>
              <h3 className="text-heading-sm mt-1">
                Four Semantic Width Ceilings
              </h3>
            </div>
            <div className="divide-y divide-border text-sm">
              {designSystemTokens.containers.map((container) => (
                <div
                  key={container.size}
                  className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <code className="font-mono text-xs font-semibold text-foreground">
                      size=&quot;{container.size}&quot;
                    </code>
                    <p className="text-xs text-muted-foreground">
                      {container.usage}
                    </p>
                  </div>
                  <Badge variant="tech">{container.maxWidth}</Badge>
                </div>
              ))}
            </div>
          </Panel>

          <Panel variant="default" className="space-y-5">
            <div>
              <p className="text-eyebrow text-brand">Section Vertical Rhythm</p>
              <h3 className="text-heading-sm mt-1">
                Consistent Breathing Room (Base {designSystemTokens.spacing.baseUnit})
              </h3>
            </div>
            <div className="divide-y divide-border text-sm">
              {designSystemTokens.spacing.sectionRhythm.map((rhythm) => (
                <div
                  key={rhythm.name}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <div>
                    <p className="font-semibold text-foreground">
                      {rhythm.name}
                    </p>
                    <code className="font-mono text-xs text-brand">
                      {rhythm.classes}
                    </code>
                  </div>
                  <Badge variant="outline">{rhythm.pixels}</Badge>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <Panel variant="subtle" className="mt-6">
          <p className="text-eyebrow mb-4 text-brand">Responsive Breakpoints</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {designSystemTokens.breakpoints.map((bp) => (
              <div
                key={bp.token}
                className="rounded-md border border-border bg-card p-4"
              >
                <div className="flex items-center justify-between">
                  <code className="font-mono text-xs font-semibold text-foreground">
                    {bp.token}
                  </code>
                  <span className="font-mono text-xs text-brand">
                    &ge; {bp.minWidth}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {bp.behavior}
                </p>
              </div>
            ))}
          </div>
        </Panel>
      </Section>

      {/* 8. Buttons, Badges & Links */}
      <Section surface="subtle" spacing="default" bordered="bottom">
        <SectionHeader
          eyebrow="04 — Interactive Controls"
          title="Buttons, Links & Semantic Badges"
          description="Clear visual hierarchy distinguishing primary conversion actions, authoritative navy controls, secondary actions, and directional editorial links on both light and dark surfaces."
          className="mb-12"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <Panel variant="default" className="space-y-6">
            <p className="text-eyebrow text-brand">Light Surface Controls</p>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="brand">
                Primary Brand CTA
                <ArrowRight aria-hidden="true" />
              </Button>
              <Button variant="default">Architectural Navy</Button>
              <Button variant="outline">Outline Action</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
            </div>

            <Separator />

            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm" variant="brand">
                Small
              </Button>
              <Button size="default" variant="brand">
                Default
              </Button>
              <Button size="lg" variant="brand">
                Large
              </Button>
              <Button size="xl" variant="brand">
                Extra Large
              </Button>
            </div>

            <Separator />

            <div className="flex flex-wrap items-center gap-6">
              <ActionLink href="/services" withArrow>
                Brand CTA Link
              </ActionLink>
              <ActionLink href="/case-studies" variant="primary" withArrow>
                Primary Link
              </ActionLink>
              <ActionLink href="/about" variant="inline">
                Inline Editorial Link
              </ActionLink>
              <ActionLink
                href="https://vercel.com"
                variant="muted"
                external
              >
                External Spec
              </ActionLink>
            </div>
          </Panel>

          <Panel variant="dark" className="space-y-6">
            <p className="text-eyebrow text-accent-cyan-bright">
              Dark Surface Controls &amp; Badges
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="brand">
                Schedule Review
                <ArrowRight aria-hidden="true" />
              </Button>
              <Button variant="dark">Inverted Solid</Button>
              <Button variant="outline-dark">Inverted Outline</Button>
            </div>

            <Separator tone="dark" />

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="dark-tech">TIER-III READY</Badge>
              <Badge variant="dark">Security-First Architecture</Badge>
              <Badge variant="success">99.99% Uptime SLA</Badge>
              <Badge variant="info">AI Video Analytics</Badge>
              <Badge variant="warning">Perimeter Alert</Badge>
            </div>

            <Separator tone="dark" />

            <div className="flex flex-wrap items-center gap-6">
              <ActionLink href="/services" variant="inverted" withArrow>
                Explore Infrastructure Architecture
              </ActionLink>
            </div>
          </Panel>
        </div>
      </Section>

      {/* 9. Cards & Technical Panels Across Domains */}
      <Section surface="canvas" spacing="default" bordered="bottom">
        <SectionHeader
          eyebrow="05 — Cards & Architectural Panels"
          title="Multi-Domain Presentation"
          description="Demonstrating how the same token architecture adapts seamlessly across software/AI engineering, data center infrastructure, and intelligent physical security."
          className="mb-12"
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <Card variant="interactive">
            <CardHeader>
              <div className="flex items-center justify-between">
                <span className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-brand-tint text-brand">
                  <Cpu className="size-5" aria-hidden="true" />
                </span>
                <Badge variant="tech">Software &amp; AI</Badge>
              </div>
              <CardTitle>Autonomous Document Pipeline</CardTitle>
              <CardDescription>
                Cloud-native microservice architecture with LLM extraction,
                audit logging, and deterministic validation guardrails.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <ActionLink href="/services/ai-intelligent-automation" withArrow>
                View AI &amp; Automation
              </ActionLink>
            </CardFooter>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <div className="flex items-center justify-between">
                <span className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-status-success-subtle text-status-success">
                  <Server className="size-5" aria-hidden="true" />
                </span>
                <Badge variant="success">N+1 Redundant</Badge>
              </div>
              <CardTitle>Tier-Ready Data Center Core</CardTitle>
              <CardDescription>
                Hot-aisle containment, dual-path precision power, structured
                fiber backbone, and 24/7 environmental telemetry.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3 border-t border-border pt-4 font-mono text-xs">
              <div>
                <p className="text-muted-foreground">Availability</p>
                <p className="font-semibold text-foreground tabular-nums">
                  99.982%
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Target PUE</p>
                <p className="font-semibold text-foreground tabular-nums">
                  &le; 1.45
                </p>
              </div>
            </CardContent>
          </Card>

          <Card variant="dark-interactive">
            <CardHeader>
              <div className="flex items-center justify-between">
                <span className="inline-flex size-10 items-center justify-center rounded-md border border-surface-dark-border bg-white/6 text-accent-cyan-bright">
                  <ShieldCheck className="size-5" aria-hidden="true" />
                </span>
                <Badge variant="dark-tech">Physical Security</Badge>
              </div>
              <CardTitle className="text-surface-dark-foreground">
                Command Center Surveillance &amp; Access
              </CardTitle>
              <CardDescription className="text-surface-dark-muted">
                Edge-AI IP cameras, biometric turnstiles, ANPR perimeter gates,
                and centralized SOC/NOC alerting.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <ActionLink
                href="/services/physical-security-surveillance"
                variant="inverted"
                withArrow
              >
                Inspect Security Practice
              </ActionLink>
            </CardFooter>
          </Card>
        </div>
      </Section>

      {/* 11. Form Controls */}
      <Section surface="subtle" spacing="default" bordered="bottom">
        <SectionHeader
          eyebrow="06 — Form Controls"
          title="Accessible Enterprise Inquiry Primitives"
          description="Static-safe, keyboard-accessible inputs with unified 44px touch targets, cobalt focus rings, helper hints, and aria-invalid states."
          className="mb-12"
        />

        <Panel variant="default" className="mx-auto max-w-3xl">
          <div className="grid gap-6 sm:grid-cols-2">
            <FormField
              htmlFor="ds-name"
              label="Full Name"
              required
              hint="Primary technical or executive contact."
            >
              <Input id="ds-name" placeholder="e.g. Tanvir Ahmed" />
            </FormField>

            <FormField
              htmlFor="ds-email"
              label="Work Email"
              required
              error="Please enter a valid corporate email address."
            >
              <Input
                id="ds-email"
                type="email"
                aria-invalid="true"
                defaultValue="invalid-email"
              />
            </FormField>

            <FormField
              htmlFor="ds-service"
              label="Primary Practice Area"
              className="sm:col-span-2"
            >
              <Select id="ds-service" defaultValue="">
                <option value="" disabled>
                  Select an engineering discipline
                </option>
                {servicesConfig.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {service.title}
                  </option>
                ))}
              </Select>
            </FormField>

            <FormField
              htmlFor="ds-scope"
              label="Project Scope & Technical Context"
              hint="Include site count, target timeline, or compliance requirements."
              className="sm:col-span-2"
            >
              <Textarea
                id="ds-scope"
                placeholder="Describe your software, AI, infrastructure, data center, or security requirements..."
              />
            </FormField>

            <div className="sm:col-span-2">
              <Checkbox
                id="ds-nda"
                defaultChecked
                label="Request mutual NDA prior to architecture review"
                description="Recommended for banking, telecom, defense, and enterprise infrastructure engagements."
              />
            </div>
          </div>
        </Panel>
      </Section>

      {/* 12 & 13. Section Backgrounds & Animation Principles */}
      <Section surface="canvas" spacing="default">
        <SectionHeader
          eyebrow="07 — Surfaces & Motion Principles"
          title="Section Alternation & Restrained Precision Motion"
          description="Alternating surfaces create clear cognitive pacing without visual clutter, while short decelerating transitions keep interactions responsive and respectful of prefers-reduced-motion."
          className="mb-12"
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {designSystemTokens.motion.map((item) => (
            <Panel key={item.name} variant="subtle" className="space-y-3">
              <div className="flex items-center justify-between">
                <Activity
                  className="size-4 text-brand"
                  aria-hidden="true"
                />
                <Badge variant="tech">{item.duration}</Badge>
              </div>
              <h3 className="text-heading-sm">{item.name}</h3>
              <p className="font-mono text-xs text-muted-foreground">
                {item.easing}
              </p>
              <p className="text-body-sm text-muted-foreground">{item.usage}</p>
            </Panel>
          ))}
        </div>

        <Panel variant="accent" className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Lock
              className="mt-0.5 size-5 shrink-0 text-brand"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-foreground">
                Zero Animation Library Bloat
              </p>
              <p className="text-xs text-muted-foreground">
                All micro-interactions use hardware-composited CSS transitions
                and automatically disable under{" "}
                <code className="font-mono">prefers-reduced-motion: reduce</code>.
              </p>
            </div>
          </div>
          <Badge variant="brand">CSS-First Motion</Badge>
        </Panel>
      </Section>
    </>
  );
}
