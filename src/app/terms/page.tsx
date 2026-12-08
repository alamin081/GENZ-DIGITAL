import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Info } from "lucide-react";
import { JsonLd } from "@/components/seo";
import { ActionLink, Badge, Panel, Section } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Terms and Conditions",
  description:
    "Terms and conditions governing the use of the GENZ DIGITAL corporate website, informational content, and demonstration architectures.",
  path: "/terms",
});

const TERMS_SECTIONS = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    paragraphs: [
      "By accessing or using this corporate website operated by GENZ DIGITAL, you agree to be bound by these Terms and Conditions. If you do not agree with these terms, please discontinue use of the website.",
    ],
  },
  {
    id: "informational-purpose",
    title: "2. Informational Purpose & Demonstration Content",
    paragraphs: [
      "All service descriptions, engineering blog guides, reference architecture demonstrations in the Portfolio section, and clearly labeled Hypothetical Demonstration entries in the Case Studies section are published solely for general technical and informational purposes.",
      "Nothing on this website constitutes a binding commercial offer, guaranteed performance SLA, formal compliance certification, or professional legal/regulatory advice. Actual engineering deliverables, timelines, warranties, and service levels are governed exclusively by signed written project agreements or statements of work executed between GENZ DIGITAL and its clients.",
    ],
  },
  {
    id: "intellectual-property",
    title: "3. Intellectual Property",
    paragraphs: [
      "All original text, architectural diagrams, brand assets, logo marks, code structures, and visual compositions published on this website are the intellectual property of GENZ DIGITAL unless explicitly attributed otherwise. You may view and reference pages for legitimate business evaluation, but you may not republish, scrape at scale, or commercially redistribute site content without prior written permission.",
    ],
  },
  {
    id: "acceptable-use",
    title: "4. Acceptable Use",
    paragraphs: [
      "You agree not to attempt unauthorized access to hosting infrastructure, bypass security controls, inject malicious scripts, submit automated spam through inquiry interfaces, or misrepresent affiliation with GENZ DIGITAL.",
    ],
  },
  {
    id: "third-party-links",
    title: "5. Third-Party Links & External Services",
    paragraphs: [
      "This website may occasionally reference external technical standards, social sharing intents, or an explicitly configured external form submission processor. GENZ DIGITAL does not control and is not responsible for the availability, security, or content of third-party websites.",
    ],
  },
  {
    id: "liability",
    title: "6. Disclaimer & Limitation of Liability",
    paragraphs: [
      "This website is provided on an \"as is\" and \"as available\" basis without warranties of any kind, whether express or implied. To the fullest extent permitted by applicable law, GENZ DIGITAL shall not be liable for indirect, incidental, or consequential damages arising from reliance on general informational materials published on this website.",
    ],
  },
  {
    id: "governing-law",
    title: "7. Governing Law & Revisions",
    paragraphs: [
      "These Terms and Conditions are governed by the applicable laws of Bangladesh, subject to final legal counsel confirmation. GENZ DIGITAL may update these terms from time to time by publishing revised text on this page.",
    ],
  },
] as const;

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms and Conditions", path: "/terms" },
        ])}
      />

      <Section
        surface="dark"
        pattern="grid-radial"
        spacing="default"
        bordered="bottom"
        aria-labelledby="terms-hero-heading"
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
            Terms and Conditions
          </span>
        </nav>

        <div className="max-w-3xl space-y-4">
          <Badge variant="dark-tech">Legal &amp; Governance</Badge>
          <h1
            id="terms-hero-heading"
            className="text-balance text-3xl font-semibold tracking-tight text-surface-dark-foreground sm:text-4xl lg:text-5xl"
          >
            Terms and Conditions
          </h1>
          <p className="text-base leading-relaxed text-surface-dark-muted sm:text-lg">
            Terms governing access to the {siteConfig.name} corporate website,
            technical guides, and reference architecture demonstrations.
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
              Effective Date: Pending Verification. Legal Entity:{" "}
              {siteConfig.legalName} ({siteConfig.address.countryName};
              Registration Status: {siteConfig.companyProfile.registrationStatus}
              ). These draft terms have not yet been formally reviewed by legal
              counsel and should be finalized prior to commercial launch.
            </p>
          </Panel>

          <div className="space-y-8">
            {TERMS_SECTIONS.map((section) => (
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
                Need formal project agreements or NDA documentation?
              </p>
              <p className="text-xs text-muted-foreground">
                Contact GENZ DIGITAL directly to scope formal statements of work
                and confidentiality agreements.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <ActionLink href="/contact" withArrow size="sm">
                Go to Contact Page
              </ActionLink>
              <ActionLink href="/privacy-policy" variant="muted" size="sm">
                Privacy Policy
              </ActionLink>
            </div>
          </Panel>
        </div>
      </Section>
    </>
  );
}
