export interface AiWorkflowSvgProps {
  readonly className?: string;
}

export function AiWorkflowSvg({ className }: AiWorkflowSvgProps) {
  return (
    <div
      className={
        className ??
        "overflow-hidden rounded-xl border border-surface-dark-border bg-surface-dark p-5 shadow-enterprise-lg"
      }
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-surface-dark-border/80 pb-3">
        <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent-cyan-bright uppercase">
          Applied AI &amp; Human-in-the-Loop Automation Pipeline
        </span>
        <span className="font-mono text-[11px] text-surface-dark-muted">
          OCR / RAG / Vision &bull; Confidence Gates &bull; Auditable Actions
        </span>
      </div>

      <svg
        viewBox="0 0 920 264"
        role="img"
        aria-labelledby="ai-pipe-title ai-pipe-desc"
        className="h-auto w-full"
      >
        <title id="ai-pipe-title">
          Applied AI, Automation &amp; Computer Vision Pipeline
        </title>
        <desc id="ai-pipe-desc">
          Four-stage AI workflow connecting enterprise documents, databases, and
          camera streams through OCR, RAG, and vision inference with confidence
          validation gates, human-in-the-loop review, and downstream ERP or alert
          automation.
        </desc>

        {/* Flow connectors */}
        {[208, 434, 660].map((x, idx) => (
          <g key={x}>
            <line
              x1={x}
              y1="132"
              x2={x + 42}
              y2="132"
              stroke={idx === 2 ? "#22C572" : "#38BDF8"}
              strokeWidth="2.5"
              strokeDasharray="6 6"
              className="animate-signal-flow"
            />
            <polygon
              points={`${x + 36},127 ${x + 44},132 ${x + 36},137`}
              fill={idx === 2 ? "#22C572" : "#38BDF8"}
            />
          </g>
        ))}

        {/* Stage 1: Inputs */}
        <g>
          <rect
            x="24"
            y="24"
            width="184"
            height="216"
            rx="12"
            fill="#062750"
            stroke="rgba(56,189,248,0.4)"
            strokeWidth="1.2"
          />
          <text
            x="40"
            y="50"
            fill="#38BDF8"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
          >
            01 // DATA SOURCES
          </text>
          {[
            { y: 68, t: "Documents & Invoices", s: "PDF • Scans • Forms" },
            { y: 122, t: "Enterprise Knowledge", s: "SOPs • SQL • Tickets" },
            { y: 176, t: "ONVIF / RTSP Feeds", s: "Edge Camera Streams" },
          ].map((item) => (
            <g key={item.t}>
              <rect
                x="40"
                y={item.y}
                width="152"
                height="44"
                rx="8"
                fill="#04152E"
                stroke="rgba(148,163,184,0.22)"
              />
              <text
                x="50"
                y={item.y + 19}
                fill="#F8FAFC"
                fontSize="12"
                fontWeight="600"
                fontFamily="system-ui, sans-serif"
              >
                {item.t}
              </text>
              <text
                x="50"
                y={item.y + 34}
                fill="#94A3B8"
                fontSize="10.5"
                fontFamily="monospace"
              >
                {item.s}
              </text>
            </g>
          ))}
        </g>

        {/* Stage 2: Inference & Orchestration */}
        <g>
          <rect
            x="252"
            y="24"
            width="182"
            height="216"
            rx="12"
            fill="#062750"
            stroke="rgba(37,99,235,0.55)"
            strokeWidth="1.2"
          />
          <text
            x="268"
            y="50"
            fill="#60A5FA"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
          >
            02 // AI ENGINE
          </text>
          {[
            { y: 68, t: "OCR & Extraction", s: "Structured JSON Output" },
            { y: 122, t: "LLM & RAG Retrieval", s: "Private Grounded Context" },
            { y: 176, t: "PyTorch / ONNX Vision", s: "Local Edge Inference" },
          ].map((item) => (
            <g key={item.t}>
              <rect
                x="268"
                y={item.y}
                width="150"
                height="44"
                rx="8"
                fill="#04152E"
                stroke="rgba(148,163,184,0.22)"
              />
              <text
                x="278"
                y={item.y + 19}
                fill="#F8FAFC"
                fontSize="12"
                fontWeight="600"
                fontFamily="system-ui, sans-serif"
              >
                {item.t}
              </text>
              <text
                x="278"
                y={item.y + 34}
                fill="#94A3B8"
                fontSize="10.5"
                fontFamily="monospace"
              >
                {item.s}
              </text>
            </g>
          ))}
        </g>

        {/* Stage 3: Guardrails */}
        <g>
          <rect
            x="478"
            y="24"
            width="182"
            height="216"
            rx="12"
            fill="#062750"
            stroke="rgba(56,189,248,0.4)"
            strokeWidth="1.2"
          />
          <text
            x="494"
            y="50"
            fill="#38BDF8"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
          >
            03 // GUARDRAILS
          </text>
          {[
            { y: 68, t: "Schema Validation", s: "Deterministic Checks" },
            { y: 122, t: "Confidence Thresholds", s: "Auto vs Review Split" },
            { y: 176, t: "Human-in-the-Loop", s: "Operator Audit Queue" },
          ].map((item) => (
            <g key={item.t}>
              <rect
                x="494"
                y={item.y}
                width="150"
                height="44"
                rx="8"
                fill="#04152E"
                stroke="rgba(148,163,184,0.22)"
              />
              <text
                x="504"
                y={item.y + 19}
                fill="#F8FAFC"
                fontSize="12"
                fontWeight="600"
                fontFamily="system-ui, sans-serif"
              >
                {item.t}
              </text>
              <text
                x="504"
                y={item.y + 34}
                fill="#94A3B8"
                fontSize="10.5"
                fontFamily="monospace"
              >
                {item.s}
              </text>
            </g>
          ))}
        </g>

        {/* Stage 4: Operational Outcomes */}
        <g>
          <rect
            x="704"
            y="24"
            width="192"
            height="216"
            rx="12"
            fill="#062750"
            stroke="rgba(34,197,114,0.45)"
            strokeWidth="1.2"
          />
          <text
            x="720"
            y="50"
            fill="#22C572"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
          >
            04 // LIVE OUTCOMES
          </text>
          {[
            { y: 68, t: "ERP / CRM Sync", s: "Verified Structured API" },
            { y: 122, t: "Executive BI Views", s: "KPI & Anomaly Metrics" },
            { y: 176, t: "Real-Time Alerts", s: "Safety • Queue • ANPR" },
          ].map((item) => (
            <g key={item.t}>
              <rect
                x="720"
                y={item.y}
                width="160"
                height="44"
                rx="8"
                fill="#04152E"
                stroke="rgba(148,163,184,0.22)"
              />
              <text
                x="730"
                y={item.y + 19}
                fill="#F8FAFC"
                fontSize="12"
                fontWeight="600"
                fontFamily="system-ui, sans-serif"
              >
                {item.t}
              </text>
              <text
                x="730"
                y={item.y + 34}
                fill="#94A3B8"
                fontSize="10.5"
                fontFamily="monospace"
              >
                {item.s}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
