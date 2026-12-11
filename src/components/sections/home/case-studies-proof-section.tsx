import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";
import {
  ActionLink,
  Badge,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Panel,
  RevealOnScroll,
  Section,
  SectionHeader,
} from "@/components/ui";
import { getAllCaseStudies } from "@/content/case-studies";

export function CaseStudiesProofSection() {
  const featuredStudies = getAllCaseStudies().slice(0, 3);

  return (
    <Section
      surface="dark"
      spacing="default"
      pattern="grid-radial"
      bordered="bottom"
      aria-labelledby="case-studies-proof-heading"
    >
      <SectionHeader
        eyebrow="Technical Case Studies & Delivery Transparency"
        title="Documented Architecture Standards Across Real Business Scenarios"
        description="Explore in-depth technical blueprints across custom business software, AI workflow automation, and data center resilience — paired with our verified delivery accountability standards."
        inverted
        titleId="case-studies-proof-heading"
        action={
          <ActionLink href="/case-studies" variant="inverted" withArrow>
            Explore all 8 case studies
          </ActionLink>
        }
        className="mb-10"
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {featuredStudies.map((study, index) => (
          <RevealOnScroll key={study.slug} delayMs={index * 70}>
            <Card
              variant="dark-interactive"
              className="group flex h-full flex-col overflow-hidden rounded-2xl"
            >
              <Link
                href={study.canonicalPath}
                tabIndex={-1}
                aria-hidden="true"
                className="relative block aspect-[16/10] w-full overflow-hidden border-b border-surface-dark-border bg-[#0D1411]"
              >
                <Image
                  src={study.heroImage.src}
                  alt={study.heroImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111A16]/85 via-[#111A16]/20 to-transparent"
                />
                <div className="absolute top-3 left-3">
                  <Badge
                    variant="dark-tech"
                    className="bg-[#111A16]/88 backdrop-blur-xs"
                  >
                    {study.statusBadgeLabel}
                  </Badge>
                </div>
                <div className="absolute bottom-3 left-3">
                  <Badge variant="dark">{study.projectTypeLabel}</Badge>
                </div>
              </Link>

              <CardHeader className="flex-1 space-y-2.5">
                <CardTitle className="leading-snug text-[#F9F7F2]">
                  <Link
                    href={study.canonicalPath}
                    className="transition-enterprise hover:text-[#19C875] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19C875]"
                  >
                    {study.title}
                  </Link>
                </CardTitle>
                <CardDescription className="line-clamp-3 text-[#C6CDC3]">
                  {study.summary}
                </CardDescription>
              </CardHeader>

              <CardFooter className="border-t border-surface-dark-border/70 pt-4">
                <Link
                  href={study.canonicalPath}
                  className="group/link inline-flex items-center gap-1.5 text-xs font-semibold text-[#19C875] transition-enterprise hover:text-[#E8E9DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19C875]"
                >
                  <span>Read architecture breakdown</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  />
                </Link>
              </CardFooter>
            </Card>
          </RevealOnScroll>
        ))}
      </div>

      {/* Honest Client Testimonials & Delivery Accountability Notice (Zero Fabricated Quotes) */}
      <Panel
        variant="dark"
        className="mt-10 grid gap-6 rounded-2xl border border-[#82977E]/30 bg-[#17231E]/85 p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
      >
        <div className="space-y-2.5 lg:col-span-7">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-[#19C875] uppercase">
            <ShieldCheck aria-hidden="true" className="size-4" />
            <span>Client Endorsements &amp; Verification Standard</span>
          </div>
          <h3 className="text-heading-sm text-[#F9F7F2]">
            Authorized Client Testimonials Published Strictly Upon Sign-Off
          </h3>
          <p className="text-body-sm text-[#C6CDC3]">
            GENZ DIGITAL never publishes anonymous quotes, fabricated star
            ratings, or unverified client claims. Signed client feedback and
            approved production deployments are added only after written
            authorization from each client organization.
          </p>
        </div>

        <ul className="grid gap-3 border-t border-[#82977E]/25 pt-4 sm:grid-cols-2 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <li className="flex items-start gap-2 text-xs text-[#E8E9DF]">
            <CheckCircle2
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-[#19C875]"
            />
            <span>Written architecture &amp; bill-of-materials acceptance</span>
          </li>
          <li className="flex items-start gap-2 text-xs text-[#E8E9DF]">
            <FileCheck2
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-[#19C875]"
            />
            <span>As-built documentation &amp; formal QA sign-off</span>
          </li>
          <li className="flex items-start gap-2 text-xs text-[#E8E9DF]">
            <CheckCircle2
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-[#19C875]"
            />
            <span>Direct engineering accountability across software &amp; site</span>
          </li>
          <li className="flex items-start gap-2 text-xs text-[#E8E9DF]">
            <ShieldCheck
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-[#19C875]"
            />
            <span>Strictly verified company facts &amp; contacts</span>
          </li>
        </ul>
      </Panel>
    </Section>
  );
}
