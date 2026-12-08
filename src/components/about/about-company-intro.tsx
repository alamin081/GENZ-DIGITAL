import Image from "next/image";
import { Info } from "lucide-react";
import {
  ActionLink,
  Badge,
  Panel,
  Section,
} from "@/components/ui";
import {
  aboutPageContent,
  editableCompanyProfileFacts,
} from "@/content/about";

export function AboutCompanyIntro() {
  const { introduction } = aboutPageContent;

  return (
    <Section
      surface="canvas"
      spacing="default"
      bordered="bottom"
      aria-labelledby="about-company-intro-heading"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        {/* Editorial Company Introduction */}
        <div className="space-y-6 lg:col-span-7">
          <div className="space-y-3">
            <p className="eyebrow-label">{introduction.eyebrow}</p>
            <h2
              id="about-company-intro-heading"
              className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
            >
              {introduction.title}
            </h2>
          </div>

          <div className="space-y-4">
            {introduction.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <figure className="overflow-hidden rounded-lg border border-border bg-card shadow-enterprise-xs">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface-dark">
              <Image
                src={introduction.visual.src}
                alt={introduction.visual.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <figcaption className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
              {introduction.visual.caption}
            </figcaption>
          </figure>
        </div>

        {/* Verified Positioning + Editable Corporate Placeholders */}
        <aside
          aria-labelledby="corporate-profile-heading"
          className="lg:col-span-5"
        >
          <Panel variant="subtle" className="space-y-6">
            <div className="space-y-2 border-b border-border pb-4">
              <Badge variant="tech">{introduction.profileCard.badge}</Badge>
              <h3
                id="corporate-profile-heading"
                className="text-heading-sm text-foreground"
              >
                {introduction.profileCard.title}
              </h3>
              <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                <Info
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0 text-brand"
                />
                <span>{introduction.profileCard.notice}</span>
              </p>
            </div>

            <ul className="divide-y divide-border/80">
              {editableCompanyProfileFacts.map((fact) => (
                <li key={fact.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                      {fact.label}
                    </p>
                    {fact.isPlaceholder ? (
                      <Badge variant="outline" className="text-[10px]">
                        Pending Verification
                      </Badge>
                    ) : (
                      <Badge variant="brand" className="text-[10px]">
                        Verified
                      </Badge>
                    )}
                  </div>
                  <p
                    className={
                      fact.isPlaceholder
                        ? "mt-1 text-sm italic text-muted-foreground"
                        : "mt-1 text-sm font-medium text-foreground"
                    }
                  >
                    {fact.value}
                  </p>
                </li>
              ))}
            </ul>

            <div className="border-t border-border pt-4">
              <ActionLink href="/contact" withArrow size="sm">
                Request official corporate profile &amp; capabilities brief
              </ActionLink>
            </div>
          </Panel>
        </aside>
      </div>
    </Section>
  );
}
