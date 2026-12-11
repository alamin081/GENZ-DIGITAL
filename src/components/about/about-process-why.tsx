import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  Badge,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  RevealOnScroll,
  Section,
  SectionHeader,
} from "@/components/ui";
import { ProcessFlowSvg } from "@/components/sections/home/process-flow-svg";
import { aboutPageContent } from "@/content/about";

export function AboutProcessAndWhy() {
  const { process, whyChoose } = aboutPageContent;

  return (
    <>
      {/* 8. Our Solution Development Process */}
      <Section
        surface="subtle"
        spacing="default"
        bordered="bottom"
        aria-labelledby="about-process-heading"
      >
        <SectionHeader
          eyebrow={process.eyebrow}
          title={process.title}
          description={process.description}
          titleId="about-process-heading"
          className="mb-10"
        />

        <RevealOnScroll className="mb-10">
          <ProcessFlowSvg />
        </RevealOnScroll>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {process.stages.map((stage, index) => (
            <li key={stage.step} className="relative flex">
              <Card className="flex w-full flex-col justify-between">
                <CardHeader className="space-y-3 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-7 items-center rounded-sm bg-primary px-2 font-mono text-xs font-semibold text-primary-foreground">
                      {stage.step}
                    </span>
                    {index < process.stages.length - 1 ? (
                      <ArrowRight
                        aria-hidden="true"
                        className="hidden size-4 text-muted-foreground/60 xl:block"
                      />
                    ) : null}
                  </div>
                  <CardTitle className="text-base">{stage.title}</CardTitle>
                  <CardDescription className="text-xs leading-relaxed">
                    {stage.description}
                  </CardDescription>
                </CardHeader>
                <div className="border-t border-border/70 px-5 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Output
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-foreground">
                    {stage.deliverable}
                  </p>
                </div>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      {/* 9. Why Choose GENZ DIGITAL */}
      <Section
        surface="canvas"
        spacing="default"
        bordered="bottom"
        aria-labelledby="about-why-choose-heading"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <p className="eyebrow-label">{whyChoose.eyebrow}</p>
              <h2
                id="about-why-choose-heading"
                className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                {whyChoose.title}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {whyChoose.description}
              </p>
            </div>

            <figure className="overflow-hidden rounded-lg border border-border bg-card shadow-enterprise-xs">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-dark">
                <Image
                  src={whyChoose.visual.src}
                  alt={whyChoose.visual.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
                {whyChoose.visual.caption}
              </figcaption>
            </figure>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {whyChoose.reasons.map((reason) => (
              <Card key={reason.number} variant="default" className="h-full">
                <CardHeader className="space-y-2.5">
                  <div>
                    <Badge variant="tech">Advantage {reason.number}</Badge>
                  </div>
                  <CardTitle className="text-base">{reason.title}</CardTitle>
                  <CardDescription>{reason.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
