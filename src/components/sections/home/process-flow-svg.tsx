export interface ProcessFlowSvgProps {
  readonly className?: string;
}

const STAGES = [
  {
    step: "01",
    label: "Discovery",
    sub: "Site & Scope Audit",
    x: 40,
    accent: "#82977E",
  },
  {
    step: "02",
    label: "Planning",
    sub: "Architecture & BOM",
    x: 236,
    accent: "#B85C75",
  },
  {
    step: "03",
    label: "Engineering",
    sub: "Build & Staging",
    x: 432,
    accent: "#19C875",
  },
  {
    step: "04",
    label: "Implementation",
    sub: "Integrate & Test",
    x: 628,
    accent: "#82977E",
  },
  {
    step: "05",
    label: "Support",
    sub: "Handover & SLA",
    x: 824,
    accent: "#19C875",
  },
] as const;

export function ProcessFlowSvg({ className }: ProcessFlowSvgProps) {
  return (
    <div
      className={
        className ??
        "overflow-hidden rounded-2xl border border-[#82977E]/28 bg-[#111A16] p-4 shadow-enterprise-md sm:p-6"
      }
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#82977E]/20 pb-3">
        <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#19C875] uppercase">
          Engineering Delivery Lifecycle
        </span>
        <span className="font-mono text-[11px] text-[#C6CDC3]">
          Discovery &rarr; Planning &rarr; Engineering &rarr; Implementation &rarr; Support
        </span>
      </div>

      <svg
        viewBox="0 0 1000 184"
        role="img"
        aria-labelledby="genz-process-flow-title genz-process-flow-desc"
        className="h-auto w-full"
      >
        <title id="genz-process-flow-title">
          GENZ DIGITAL Five-Stage Engineering Delivery Lifecycle
        </title>
        <desc id="genz-process-flow-desc">
          Connected five-stage technical delivery workflow moving from Discovery
          to Planning, Engineering, Implementation, and Support.
        </desc>

        <defs>
          <linearGradient id="proc-line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#82977E" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#542C38" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#19C875" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        <line
          x1="40"
          y1="92"
          x2="960"
          y2="92"
          stroke="rgba(130,151,126,0.2)"
          strokeWidth="2"
        />

        <line
          x1="128"
          y1="92"
          x2="872"
          y2="92"
          stroke="url(#proc-line-grad)"
          strokeWidth="2.5"
          strokeDasharray="8 8"
          className="animate-signal-flow"
        />

        {STAGES.map((stage, idx) => {
          const next = STAGES[idx + 1];
          return (
            <g key={stage.step}>
              {next ? (
                <polygon
                  points={`${stage.x + 174},87 ${stage.x + 184},92 ${stage.x + 174},97`}
                  fill={stage.accent}
                  opacity="0.9"
                />
              ) : null}

              <rect
                x={stage.x}
                y="26"
                width="156"
                height="132"
                rx="12"
                fill="#17231E"
                stroke="rgba(130,151,126,0.28)"
                strokeWidth="1.2"
              />
              <rect
                x={stage.x + 16}
                y="26"
                width="48"
                height="3"
                rx="1.5"
                fill={stage.accent}
              />

              <rect
                x={stage.x + 16}
                y="44"
                width="38"
                height="22"
                rx="6"
                fill="#111A16"
                stroke={stage.accent}
                strokeOpacity="0.55"
                strokeWidth="1"
              />
              <text
                x={stage.x + 35}
                y="59"
                textAnchor="middle"
                fill={stage.accent}
                fontSize="11"
                fontWeight="700"
                fontFamily="monospace"
              >
                {stage.step}
              </text>

              <circle
                cx={stage.x + 136}
                cy="55"
                r="4"
                fill={stage.accent}
                className="animate-pulse-subtle"
              />

              <text
                x={stage.x + 16}
                y="98"
                fill="#F9F7F2"
                fontSize="15"
                fontWeight="700"
                fontFamily="system-ui, sans-serif"
              >
                {stage.label}
              </text>

              <text
                x={stage.x + 16}
                y="122"
                fill="#C6CDC3"
                fontSize="11.5"
                fontFamily="monospace"
              >
                {stage.sub}
              </text>

              <rect
                x={stage.x + 16}
                y="138"
                width="124"
                height="4"
                rx="2"
                fill="rgba(130,151,126,0.18)"
              />
              <rect
                x={stage.x + 16}
                y="138"
                width={(idx + 1) * 24.8}
                height="4"
                rx="2"
                fill={stage.accent}
                opacity="0.9"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
