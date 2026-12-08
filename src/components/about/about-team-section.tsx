import Image from "next/image";
import { Camera, ShieldCheck, Users } from "lucide-react";
import {
  Badge,
  Card,
  CardContent,
  Panel,
  Section,
  SectionHeader,
} from "@/components/ui";
import {
  companyPhotographyContent,
  type TeamMemberProfile,
} from "@/content/company-photography";

function TeamMemberCard({ member }: { readonly member: TeamMemberProfile }) {
  const isPopulated = Boolean(member.photo && member.name);

  return (
    <Card
      variant="default"
      className="flex flex-col overflow-hidden transition-enterprise hover:border-border-strong hover:shadow-enterprise-sm"
    >
      {/* Explicit 4:5 Portrait Frame — Zero CLS */}
      <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-border bg-surface-dark">
        {member.photo ? (
          <Image
            src={member.photo.src}
            alt={member.photo.alt}
            fill
            quality={82}
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
            className={`object-cover ${member.photo.objectPosition ?? "object-top"}`}
          />
        ) : (
          <div className="bg-grid-dark relative flex h-full w-full flex-col items-center justify-between p-4">
            <div className="flex w-full items-center justify-between gap-2">
              <span className="font-mono text-[10px] tracking-[0.12em] text-surface-dark-muted uppercase">
                Member {member.slotNumber}
              </span>
              <Badge variant="dark-tech" className="text-[10px]">
                Photo Pending
              </Badge>
            </div>

            <div className="flex flex-col items-center gap-3 py-4 text-center">
              <span className="inline-flex size-20 items-center justify-center rounded-full border border-surface-dark-border bg-surface-dark-elevated font-heading text-xl font-bold tracking-tight text-accent-cyan-bright shadow-enterprise-md ring-1 ring-white/[0.06]">
                {member.initials}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] text-surface-dark-muted uppercase">
                <Camera className="size-3 text-accent-cyan-bright" aria-hidden="true" />
                Upload-Ready Portrait Slot
              </span>
            </div>

            <div className="w-full border-t border-surface-dark-border/70 pt-2.5 text-center">
              <p className="font-mono text-[10px] text-surface-dark-muted/85">
                {member.uploadSpec.recommendedSize}
              </p>
            </div>

            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 left-2.5 size-2.5 border-t border-l border-white/20"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 bottom-2.5 size-2.5 border-r border-b border-white/20"
            />
          </div>
        )}
      </div>

      {/* Individual Profile Details */}
      <CardContent className="flex flex-1 flex-col justify-between space-y-3 p-5">
        <div className="space-y-1.5">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-brand">
            {member.department}
          </p>
          <h3 className="text-heading-sm text-foreground">
            {member.name ?? `Team Member ${member.slotNumber}`}
          </h3>
          <p className="text-xs font-medium text-muted-foreground">
            {member.designation ?? "Official Profile Pending Verification"}
          </p>
        </div>

        {member.bio ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {member.bio}
          </p>
        ) : (
          <p className="text-xs leading-relaxed text-muted-foreground">
            Verified member name, designation, biography, and authentic portrait
            will be published here once provided.
          </p>
        )}

        <div className="border-t border-border/70 pt-3">
          {member.skills.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5">
              {member.skills.map((skill) => (
                <li key={skill}>
                  <Badge variant="tech" className="text-[10px]">
                    {skill}
                  </Badge>
                </li>
              ))}
            </ul>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              <span
                aria-hidden="true"
                className={
                  isPopulated
                    ? "size-1.5 rounded-full bg-accent-emerald"
                    : "size-1.5 rounded-full bg-brand/60"
                }
              />
              {isPopulated ? "Verified Team Profile" : "Awaiting Real Portrait"}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function AboutTeamSection() {
  const { teamSummary, teamMembers } = companyPhotographyContent;

  return (
    <Section
      surface="subtle"
      spacing="default"
      bordered="bottom"
      aria-labelledby="about-team-heading"
    >
      <SectionHeader
        eyebrow={teamSummary.eyebrow}
        title={teamSummary.title}
        description={teamSummary.description}
        titleId="about-team-heading"
        action={
          <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground shadow-enterprise-xs">
            <Users className="size-4 text-brand" aria-hidden="true" />
            <span>
              {teamSummary.totalTeamMembers} Team Members (1 Lead +{" "}
              {teamMembers.length} Core Slots)
            </span>
          </div>
        }
        className="mb-12"
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {teamMembers.map((member) => (
          <TeamMemberCard key={member.id} member={member} />
        ))}
      </div>

      <Panel
        variant="default"
        className="mt-8 flex flex-col items-start gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
      >
        <div className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
          <ShieldCheck
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-accent-emerald"
          />
          <span>
            <strong className="font-semibold text-foreground">
              Authentic Team Policy:
            </strong>{" "}
            GENZ DIGITAL never publishes stock headshots or AI-generated faces
            as staff members. Each profile slot automatically renders real
            photography once supplied in{" "}
            <code className="rounded-sm bg-surface-subtle px-1 py-0.5 font-mono text-[11px] text-foreground">
              public/images/team/
            </code>
            .
          </span>
        </div>
      </Panel>
    </Section>
  );
}
