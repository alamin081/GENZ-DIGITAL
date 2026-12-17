import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Info } from "lucide-react";
import { JsonLd } from "@/components/seo";
import { ActionLink, Badge, Panel, Section } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "How GENZ DIGITAL handles website information, project inquiry data, cookies, security safeguards, and privacy inquiries.",
  path: "/privacy-policy",
});

const PRIVACY_SECTIONS = [
  {
    id: "scope",
    title: "1. Scope & Overview",
    paragraphs: [
      "This Privacy Policy describes how GENZ DIGITAL handles information when you visit our corporate website or submit a project consultation inquiry. GENZ DIGITAL is a Bangladesh-based technology engineering company working across software engineering, AI automation, IT infrastructure and networking, data center solutions, physical security and surveillance, and IoT smart systems.",
      "This public corporate website is built as a lightweight static web application without a visitor account system, backend user database, or third-party advertising trackers.",
    ],
  },
  {
    id: "information-collected",
    title: "2. Information You Voluntarily Provide",
    paragraphs: [
      "We do not require registration or personal account creation to browse this website. When you choose to use the Project Inquiry Form on our Contact page and a live external submission service or corporate email channel is configured, you may voluntarily share your name, business email address, company name, phone number, preferred contact method, selected service areas, and project description.",
      "Please avoid submitting confidential passwords, private API keys, government identity numbers, or sensitive personal data through general initial inquiry forms. Mutual confidentiality agreements (NDAs) can be arranged prior to sharing proprietary technical documentation.",
    ],
  },
  {
    id: "how-used",
    title: "3. How Inquiry Information Is Used",
    paragraphs: [
      "Information you voluntarily provide during a consultation request is used strictly to evaluate your technical requirements, respond via your preferred contact method, prepare requested architectural scoping or proposals, and maintain professional business correspondence.",
      "GENZ DIGITAL does not sell, rent, or trade visitor inquiry details to third-party data brokers or advertising networks.",
    ],
  },
  {
    id: "static-architecture",
    title: "4. Static Delivery, Third-Party Hosting & Form Providers",
    paragraphs: [
      "Standard web hosting infrastructure (such as CDN or edge hosting providers) may automatically process routine server access metadata such as IP address, user-agent string, and requested URLs for security, reliability, and DDoS mitigation.",
      "When an external form submission endpoint is explicitly configured for the Contact page, inquiry submissions are transmitted over HTTPS directly to that configured processor under its respective privacy and security controls. When no external service is configured, the form validates entries locally in your browser without transmitting or storing your data.",
    ],
  },
  {
    id: "cookies",
    title: "5. Cookies & Tracking Technologies",
    paragraphs: [
      "This website does not deploy third-party behavioral advertising cookies, cross-site retargeting pixels, or social media tracking scripts. Any future analytics tools, if introduced later, will be reflected in an updated version of this Privacy Policy.",
    ],
  },
  {
    id: "security-retention",
    title: "6. Data Security & Retention",
    paragraphs: [
      "We apply technical safeguards across this website including HTTPS transport encryption, Content Security Policy headers, strict referrer policies, and minimal client-side scripting. However, no internet transmission can be guaranteed completely immune from risk.",
      "Business inquiry records received through configured corporate channels are retained only as long as reasonably necessary to manage active client communications, project scoping, or applicable legal and accounting obligations.",
    ],
  },
  {
    id: "your-rights",
    title: "7. Access, Correction & Deletion Requests",
    paragraphs: [
      "You may request access to, correction of, or deletion of business contact information you have previously sent to GENZ DIGITAL by contacting us through our official contact channels once published, or via our Contact page.",
    ],
  },
  {
    id: "updates",
    title: "8. Policy Updates & Privacy Contact",
    paragraphs: [
      "We may revise this Privacy Policy periodically as our website features, configured contact integrations, or applicable regulations evolve. Updated effective dates will be posted clearly at the top of this page.",
    ],
  },
] as const;

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />

      <Section
        surface="dark"
        pattern="grid-radial"
        spacing="default"
        bordered="bottom"
        aria-labelledby="privacy-hero-heading"
      >
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-surface-dark-muted"
        >
          <Link
            href="/"
            className="transition-enterprise hover:text-surface-dark-foreground"
          >
            Home
          </Link>
          <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
          <span className="text-surface-dark-foreground" aria-current="page">
            Privacy Policy
          </span>
        </nav>

        <div className="max-w-3xl space-y-4">
          <Badge variant="dark-tech">Legal &amp; Governance</Badge>
          <h1
            id="privacy-hero-heading"
            className="text-balance text-3xl font-semibold tracking-tight text-surface-dark-foreground sm:text-4xl lg:text-5xl"
          >
            Privacy Policy
          </h1>
          <p className="text-base leading-relaxed text-surface-dark-muted sm:text-lg">
            Transparent explanation of how {siteConfig.name} handles website
            visits, consultation inquiries, and security safeguards.
          </p>
        </div>
      </Section>

      <Section surface="canvas" spacing="default">
        <div className="mx-auto max-w-4xl space-y-8">
          <Panel
            variant="subtle"
            className="flex items-start gap-3 border-status-warning/35 bg-status-warning-subtle/40 p-4 sm:px-5"
          >
            <Info
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-status-warning"
            />
            <p className="text-xs leading-relaxed text-foreground/90">
              <strong className="font-semibold text-foreground">
                Legal Review Status — Pending Verification:
              </strong>{" "}
              Effective Date: Pending Verification. Official Privacy Contact:{" "}
              <a
                href={siteConfig.contact.emailHref}
                className="font-medium text-brand hover:underline"
              >
                {siteConfig.contact.email}
              </a>
              . This draft policy has not yet been formally reviewed by legal
              counsel and should be approved before relying on it for regulated
              commercial operations.
            </p>
          </Panel>

          <div className="space-y-8">
            {PRIVACY_SECTIONS.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="space-y-3 border-b border-border/80 pb-8 last:border-b-0 last:pb-0"
              >
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  {section.title}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm leading-relaxed text-muted-foreground sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </article>
            ))}
          </div>

          <Panel
            variant="default"
            className="flex flex-wrap items-center justify-between gap-4 p-6"
          >
            <div className="space-y-1">
              <p className="text-sm font-semibold text-foreground">
                Questions about how GENZ DIGITAL handles inquiry information?
              </p>
              <p className="text-xs text-muted-foreground">
                Visit our Contact page or review our website Terms and
                Conditions.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <ActionLink href="/contact" withArrow size="sm">
                Go to Contact Page
              </ActionLink>
              <ActionLink href="/terms" variant="muted" size="sm">
                Terms and Conditions
              </ActionLink>
            </div>
          </Panel>
        </div>
      </Section>
    </>
  );
}
