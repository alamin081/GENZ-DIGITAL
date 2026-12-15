"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProcessStepItem {
  readonly number: string;
  readonly label: string;
  readonly question: string;
  readonly answer: string;
  readonly takeaway: string;
}

const PROCESS_STEPS: readonly ProcessStepItem[] = [
  {
    number: "1",
    label: "Your Goals",
    question:
      "What operational goals or site constraints should this architecture solve in the next 12 months?",
    answer:
      "We audit your workflows, existing software, network capacity, power continuity, and security boundaries first — so every technical decision maps straight to measurable operational clarity.",
    takeaway: "We always focus on verifiable business goals",
  },
  {
    number: "2",
    label: "Creating a Plan",
    question:
      "How do we scope software, AI, or physical infrastructure without hidden surprises?",
    answer:
      "We prepare a transparent technical roadmap distinguishing architecture design, sprint milestones, hardware bills of materials, and realistic acceptance criteria before work starts.",
    takeaway: "Clear milestones and vendor-neutral scoping",
  },
  {
    number: "3",
    label: "Blueprints & Specs",
    question:
      "What deliverables do we review before writing code or pulling cable?",
    answer:
      "You sign off on UI/UX flows, PostgreSQL schemas, VLAN and network topologies, rack elevations, camera coverage maps, and API integration contracts up front.",
    takeaway: "Engineered blueprints eliminate costly rework",
  },
  {
    number: "4",
    label: "Development & Staging",
    question:
      "How do you keep software and edge hardware moving cleanly in parallel?",
    answer:
      "Our teams develop typed software modules, calibrate AI and vision pilots on real samples, and pre-stage switches, servers, access controllers, and IoT gateways before site cutover.",
    takeaway: "Disciplined engineering across digital and physical layers",
  },
  {
    number: "5",
    label: "Quality Assurance",
    question: "How is reliability verified before our teams go live?",
    answer:
      "Every deployment undergoes functional QA, failover and load testing, camera angle and sensor verification, role-permission reviews, and network segmentation hardening.",
    takeaway: "Verified uptime, safety, and security boundaries",
  },
  {
    number: "6",
    label: "Launch & Handover",
    question: "Will our internal team stay in full control after deployment?",
    answer:
      "Yes. Controlled cutover includes clean repositories, as-built diagrams, IP/VLAN registries, staff training, and optional agreed maintenance support — with zero artificial lock-in.",
    takeaway: "Full institutional ownership from day one",
  },
] as const;

export function PortfolioProcessShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0]!;

  return (
    <div className="mx-auto mt-14 grid max-w-5xl gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
      {/* Left 6-Step Vertical Selector with Mint-Teal Active Pill (Exact Video 00:04) */}
      <div
        role="tablist"
        aria-label="Engineering delivery process steps"
        className="space-y-1.5 lg:col-span-5"
      >
        {PROCESS_STEPS.map((step, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={step.number}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "flex w-full cursor-pointer items-center gap-4 rounded-xl px-5 py-3.5 text-left text-base transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isActive
                  ? "bg-[#7CE8BE] font-medium text-[#064E3B] shadow-[0_8px_24px_-8px_rgba(16,185,129,0.35)]"
                  : "font-normal text-foreground/80 hover:bg-white hover:text-foreground",
              )}
            >
              <span className="font-mono text-sm tabular-nums opacity-85">
                {step.number}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "h-px transition-all duration-200",
                  isActive ? "w-5 bg-[#064E3B]/60" : "w-3 bg-border-strong",
                )}
              />
              <span className="font-heading">{step.label}</span>
            </button>
          );
        })}
      </div>

      {/* Right Conversational Dialog Bubbles + Takeaway (Exact Video 00:04–00:05) */}
      <div
        role="tabpanel"
        aria-live="polite"
        className="space-y-6 lg:col-span-7 lg:pl-6"
      >
        {/* Top Left-Aligned White Question Bubble + Avatar */}
        <div className="flex items-start gap-3.5 sm:gap-4">
          <div className="relative size-11 shrink-0 overflow-hidden rounded-full border-2 border-white bg-surface-subtle shadow-enterprise-sm">
            <Image
              src="/images/team/md-al-amin-founder-ceo.jpg"
              alt="MD AL AMIN — Founder and CEO of GENZ DIGITAL"
              fill
              sizes="44px"
              className="object-cover object-top"
            />
          </div>
          <div className="max-w-md rounded-2xl rounded-tl-sm border border-slate-100 bg-white px-5 py-4 shadow-[0_14px_34px_-12px_rgba(15,37,71,0.1)]">
            <p className="text-body-sm leading-relaxed text-foreground">
              {activeStep.question}
            </p>
          </div>
        </div>

        {/* Bottom Right-Aligned Royal-Blue Answer Bubble + Avatar */}
        <div className="flex items-start justify-end gap-3.5 sm:gap-4">
          <div className="max-w-md rounded-2xl rounded-tr-sm bg-[#1D63D8] px-5 py-4 text-white shadow-[0_18px_38px_-12px_rgba(29,99,216,0.4)]">
            <p className="text-body-sm leading-relaxed text-white/95">
              {activeStep.answer}
            </p>
          </div>
          <div className="relative size-11 shrink-0 overflow-hidden rounded-full border-2 border-white bg-surface-subtle shadow-enterprise-sm">
            <Image
              src="/images/team/md-husne-jaman-shahed-co-founder.webp"
              alt="MD Husne Jaman Shahed — Co-Founder of GENZ DIGITAL"
              fill
              sizes="44px"
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* Bottom Centered Takeaway Caption */}
        <p className="pt-2 text-center font-heading text-base font-medium text-foreground sm:text-lg">
          {activeStep.takeaway}
        </p>
      </div>
    </div>
  );
}
