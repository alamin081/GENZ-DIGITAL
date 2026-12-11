export interface SoftwareArchitectureSvgProps {
  readonly className?: string;
}

export function SoftwareArchitectureSvg({
  className,
}: SoftwareArchitectureSvgProps) {
  return (
    <div
      className={
        className ??
        "overflow-hidden rounded-xl border border-surface-dark-border bg-surface-dark p-5 shadow-enterprise-lg"
      }
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-surface-dark-border/80 pb-3">
        <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent-cyan-bright uppercase">
          Enterprise Software Architecture Blueprint
        </span>
        <span className="font-mono text-[11px] text-surface-dark-muted">
          TypeScript &bull; APIs &bull; PostgreSQL / Redis &bull; Containerized Runtime
        </span>
      </div>

      <svg
        viewBox="0 0 920 280"
        role="img"
        aria-labelledby="sw-arch-title sw-arch-desc"
        className="h-auto w-full"
      >
        <title id="sw-arch-title">
          Enterprise Software &amp; API System Architecture
        </title>
        <desc id="sw-arch-desc">
          Four-tier architecture connecting Web, Mobile, and ERP clients through
          an RBAC API Gateway and modular services to PostgreSQL, Redis, and
          containerized cloud or on-premise servers.
        </desc>

        {/* Flow connectors */}
        <line
          x1="210"
          y1="140"
          x2="262"
          y2="140"
          stroke="#38BDF8"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          className="animate-signal-flow"
        />
        <line
          x1="446"
          y1="140"
          x2="498"
          y2="140"
          stroke="#2563EB"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          className="animate-signal-flow"
        />
        <line
          x1="682"
          y1="140"
          x2="734"
          y2="140"
          stroke="#22C572"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          className="animate-signal-flow"
        />

        {/* Tier 1: Client Applications */}
        <g>
          <rect
            x="24"
            y="28"
            width="186"
            height="224"
            rx="12"
            fill="#062750"
            stroke="rgba(56,189,248,0.4)"
            strokeWidth="1.2"
          />
          <text
            x="40"
            y="54"
            fill="#38BDF8"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
          >
            01 // CLIENT INTERFACES
          </text>
          {[
            { y: 74, t: "Web Portals (Next.js)", s: "ERP • CRM • Dashboards" },
            { y: 130, t: "Mobile Apps (iOS/Android)", s: "Field & Branch Ops" },
            { y: 186, t: "POS & Partner Portals", s: "Offline-Ready Sync" },
          ].map((item) => (
            <g key={item.t}>
              <rect
                x="40"
                y={item.y}
                width="154"
                height="46"
                rx="8"
                fill="#04152E"
                stroke="rgba(148,163,184,0.22)"
              />
              <text
                x="50"
                y={item.y + 20}
                fill="#F8FAFC"
                fontSize="12"
                fontWeight="600"
                fontFamily="system-ui, sans-serif"
              >
                {item.t}
              </text>
              <text
                x="50"
                y={item.y + 36}
                fill="#94A3B8"
                fontSize="10.5"
                fontFamily="monospace"
              >
                {item.s}
              </text>
            </g>
          ))}
        </g>

        {/* Tier 2: API & Domain Core */}
        <g>
          <rect
            x="262"
            y="28"
            width="184"
            height="224"
            rx="12"
            fill="#062750"
            stroke="rgba(37,99,235,0.55)"
            strokeWidth="1.2"
          />
          <text
            x="278"
            y="54"
            fill="#60A5FA"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
          >
            02 // APPLICATION CORE
          </text>
          {[
            { y: 74, t: "REST & GraphQL APIs", s: "Typed Schema Validation" },
            { y: 130, t: "RBAC & Audit Trails", s: "Role & Approval Engine" },
            { y: 186, t: "Integration Bridges", s: "Webhooks • ERP • HR" },
          ].map((item) => (
            <g key={item.t}>
              <rect
                x="278"
                y={item.y}
                width="152"
                height="46"
                rx="8"
                fill="#04152E"
                stroke="rgba(148,163,184,0.22)"
              />
              <text
                x="288"
                y={item.y + 20}
                fill="#F8FAFC"
                fontSize="12"
                fontWeight="600"
                fontFamily="system-ui, sans-serif"
              >
                {item.t}
              </text>
              <text
                x="288"
                y={item.y + 36}
                fill="#94A3B8"
                fontSize="10.5"
                fontFamily="monospace"
              >
                {item.s}
              </text>
            </g>
          ))}
        </g>

        {/* Tier 3: Data & Queues */}
        <g>
          <rect
            x="498"
            y="28"
            width="184"
            height="224"
            rx="12"
            fill="#062750"
            stroke="rgba(56,189,248,0.4)"
            strokeWidth="1.2"
          />
          <text
            x="514"
            y="54"
            fill="#38BDF8"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
          >
            03 // DATA & STATE
          </text>
          {[
            { y: 74, t: "PostgreSQL Cluster", s: "ACID Relational Core" },
            { y: 130, t: "Redis Cache & Jobs", s: "Async Worker Queues" },
            { y: 186, t: "Encrypted Backups", s: "Automated Snapshots" },
          ].map((item) => (
            <g key={item.t}>
              <rect
                x="514"
                y={item.y}
                width="152"
                height="46"
                rx="8"
                fill="#04152E"
                stroke="rgba(148,163,184,0.22)"
              />
              <text
                x="524"
                y={item.y + 20}
                fill="#F8FAFC"
                fontSize="12"
                fontWeight="600"
                fontFamily="system-ui, sans-serif"
              >
                {item.t}
              </text>
              <text
                x="524"
                y={item.y + 36}
                fill="#94A3B8"
                fontSize="10.5"
                fontFamily="monospace"
              >
                {item.s}
              </text>
            </g>
          ))}
        </g>

        {/* Tier 4: Runtime & Delivery */}
        <g>
          <rect
            x="734"
            y="28"
            width="162"
            height="224"
            rx="12"
            fill="#062750"
            stroke="rgba(34,197,114,0.45)"
            strokeWidth="1.2"
          />
          <text
            x="750"
            y="54"
            fill="#22C572"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
          >
            04 // RUNTIME
          </text>
          {[
            { y: 74, t: "Docker / K8s", s: "Reproducible Builds" },
            { y: 130, t: "CI/CD Pipelines", s: "Automated QA Gates" },
            { y: 186, t: "Cloud / On-Prem", s: "Linux Server Fleet" },
          ].map((item) => (
            <g key={item.t}>
              <rect
                x="750"
                y={item.y}
                width="130"
                height="46"
                rx="8"
                fill="#04152E"
                stroke="rgba(148,163,184,0.22)"
              />
              <text
                x="760"
                y={item.y + 20}
                fill="#F8FAFC"
                fontSize="12"
                fontWeight="600"
                fontFamily="system-ui, sans-serif"
              >
                {item.t}
              </text>
              <text
                x="760"
                y={item.y + 36}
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
