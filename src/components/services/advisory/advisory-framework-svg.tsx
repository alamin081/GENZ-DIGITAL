export interface AdvisoryFrameworkSvgProps {
  readonly variant: "defense-in-depth" | "strategy-blueprint";
}

export function AdvisoryFrameworkSvg({ variant }: AdvisoryFrameworkSvgProps) {
  if (variant === "strategy-blueprint") {
    return (
      <div className="overflow-hidden rounded-xl border border-surface-dark-border bg-surface-dark/90 p-5 sm:p-6">
        <svg
          viewBox="0 0 960 270"
          role="img"
          aria-label="Enterprise IT consultancy framework diagram showing progression from business alignment and infrastructure diagnostics to architecture planning, integration roadmaps, and governed execution"
          className="h-auto w-full"
          fill="none"
        >
          <defs>
            <pattern
              id="strategy-grid"
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 32 0 L 0 0 0 32"
                stroke="#94A3B8"
                strokeOpacity="0.09"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="960" height="270" rx="10" fill="url(#strategy-grid)" />

          {[
            {
              x: 24,
              code: "PHASE 01",
              title: "Business & IT Diagnostic",
              line1: "Operational Goals",
              line2: "Current Systems Audit",
              line3: "Risk & Bottleneck Map",
              accent: "#38BDF8",
            },
            {
              x: 256,
              code: "PHASE 02",
              title: "Target Architecture",
              line1: "Software & Data Blueprint",
              line2: "Infra & Network Sizing",
              line3: "Security Boundaries",
              accent: "#2563EB",
            },
            {
              x: 488,
              code: "PHASE 03",
              title: "Integration & Roadmap",
              line1: "Phased Prioritization",
              line2: "Vendor-Neutral Specs",
              line3: "Cross-System Bridges",
              accent: "#38BDF8",
            },
            {
              x: 720,
              code: "PHASE 04",
              title: "Governed Execution",
              line1: "Milestone Oversight",
              line2: "Readiness Verification",
              line3: "Capability Handover",
              accent: "#22C572",
            },
          ].map((col, idx) => (
            <g key={col.code}>
              <rect
                x={col.x}
                y="34"
                width="212"
                height="164"
                rx="10"
                fill="#0C1930"
                stroke="#334B72"
                strokeWidth="1.25"
              />
              <rect
                x={col.x}
                y="34"
                width="212"
                height="4"
                rx="2"
                fill={col.accent}
              />
              <text
                x={col.x + 16}
                y="62"
                fill={col.accent}
                fontSize="10.5"
                fontFamily="monospace"
                letterSpacing="1.2"
              >
                {col.code}
              </text>
              <text
                x={col.x + 16}
                y="88"
                fill="#F8FAFC"
                fontSize="13.5"
                fontWeight="600"
                fontFamily="sans-serif"
              >
                {col.title}
              </text>
              <line
                x1={col.x + 16}
                y1="102"
                x2={col.x + 196}
                y2="102"
                stroke="#334B72"
                strokeOpacity="0.7"
              />
              <text
                x={col.x + 16}
                y="126"
                fill="#CBD5E1"
                fontSize="11.5"
                fontFamily="sans-serif"
              >
                &bull; {col.line1}
              </text>
              <text
                x={col.x + 16}
                y="150"
                fill="#CBD5E1"
                fontSize="11.5"
                fontFamily="sans-serif"
              >
                &bull; {col.line2}
              </text>
              <text
                x={col.x + 16}
                y="174"
                fill="#CBD5E1"
                fontSize="11.5"
                fontFamily="sans-serif"
              >
                &bull; {col.line3}
              </text>

              {idx < 3 ? (
                <>
                  <line
                    x1={col.x + 212}
                    y1="116"
                    x2={col.x + 230}
                    y2="116"
                    stroke="#38BDF8"
                    strokeWidth="2"
                  />
                  <polygon
                    points={`${col.x + 228},111 ${col.x + 236},116 ${col.x + 228},121`}
                    fill="#38BDF8"
                  />
                </>
              ) : null}
            </g>
          ))}

          {/* Bottom continuous governance rail */}
          <rect
            x="24"
            y="214"
            width="908"
            height="34"
            rx="6"
            fill="#07291C"
            stroke="#22C572"
            strokeOpacity="0.45"
          />
          <text
            x="478"
            y="235"
            textAnchor="middle"
            fill="#E2F8EC"
            fontSize="11"
            fontFamily="monospace"
            letterSpacing="0.8"
          >
            VENDOR-NEUTRAL OBJECTIVITY  |  COST &amp; RISK ALIGNMENT  |  DOCUMENTED ARCHITECTURAL OWNERSHIP
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-surface-dark-border bg-surface-dark/90 p-5 sm:p-6">
      <svg
        viewBox="0 0 960 270"
        role="img"
        aria-label="Defense-in-depth enterprise cybersecurity control architecture showing layered network segmentation, identity governance, hardened infrastructure, secure applications, and centralized security monitoring"
        className="h-auto w-full"
        fill="none"
      >
        <defs>
          <pattern
            id="defense-grid"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              stroke="#94A3B8"
              strokeOpacity="0.09"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="960" height="270" rx="10" fill="url(#defense-grid)" />

        {/* Layered horizontal security controls */}
        {[
          {
            y: 24,
            code: "LAYER 01",
            title: "Perimeter & Network Segmentation",
            desc: "Firewalls • DMZ • Corporate / Server / CCTV / IoT VLAN Isolation • Encrypted VPN",
            accent: "#38BDF8",
          },
          {
            y: 78,
            code: "LAYER 02",
            title: "Identity, Access & Least Privilege",
            desc: "Role-Based Access Control (RBAC) • Admin MFA • Credential Hygiene • Segregated Management",
            accent: "#2563EB",
          },
          {
            y: 132,
            code: "LAYER 03",
            title: "Hardened Infrastructure & Secure Systems",
            desc: "Linux & Server Baselines • Encrypted Storage & Backups • Hardened Applications & APIs",
            accent: "#38BDF8",
          },
          {
            y: 186,
            code: "LAYER 04",
            title: "Security Monitoring & Risk Governance",
            desc: "Centralized Log Integration • Anomaly Alerting • Periodic Configuration & Risk Reviews",
            accent: "#22C572",
          },
        ].map((layer) => (
          <g key={layer.code}>
            <rect
              x="24"
              y={layer.y}
              width="700"
              height="44"
              rx="8"
              fill="#0C1930"
              stroke="#334B72"
              strokeWidth="1.2"
            />
            <rect
              x="24"
              y={layer.y}
              width="6"
              height="44"
              rx="3"
              fill={layer.accent}
            />
            <text
              x="44"
              y={layer.y + 18}
              fill={layer.accent}
              fontSize="10"
              fontFamily="monospace"
              letterSpacing="1"
            >
              {layer.code}
            </text>
            <text
              x="120"
              y={layer.y + 18}
              fill="#F8FAFC"
              fontSize="12.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {layer.title}
            </text>
            <text
              x="44"
              y={layer.y + 34}
              fill="#94A3B8"
              fontSize="10.5"
              fontFamily="monospace"
            >
              {layer.desc}
            </text>
          </g>
        ))}

        {/* Right vertical Risk & Oversight Pillar */}
        <rect
          x="748"
          y="24"
          width="188"
          height="206"
          rx="10"
          fill="#07291C"
          stroke="#22C572"
          strokeOpacity="0.55"
          strokeWidth="1.3"
        />
        <text
          x="842"
          y="54"
          textAnchor="middle"
          fill="#22C572"
          fontSize="10.5"
          fontFamily="monospace"
          letterSpacing="1.2"
        >
          CONTINUOUS CYCLE
        </text>
        <text
          x="842"
          y="80"
          textAnchor="middle"
          fill="#F8FAFC"
          fontSize="13.5"
          fontWeight="600"
          fontFamily="sans-serif"
        >
          Risk Assessment
        </text>
        <text
          x="842"
          y="98"
          textAnchor="middle"
          fill="#F8FAFC"
          fontSize="13.5"
          fontWeight="600"
          fontFamily="sans-serif"
        >
          &amp; Remediation
        </text>
        <line
          x1="772"
          y1="114"
          x2="912"
          y2="114"
          stroke="#22C572"
          strokeOpacity="0.35"
        />
        <text
          x="768"
          y="138"
          fill="#CBD5E1"
          fontSize="11"
          fontFamily="sans-serif"
        >
          &bull; Asset &amp; Exposure Inventory
        </text>
        <text
          x="768"
          y="160"
          fill="#CBD5E1"
          fontSize="11"
          fontFamily="sans-serif"
        >
          &bull; Configuration Audits
        </text>
        <text
          x="768"
          y="182"
          fill="#CBD5E1"
          fontSize="11"
          fontFamily="sans-serif"
        >
          &bull; Prioritized Hardening
        </text>
        <text
          x="768"
          y="204"
          fill="#CBD5E1"
          fontSize="11"
          fontFamily="sans-serif"
        >
          &bull; Executive Reporting
        </text>

        <text
          x="480"
          y="254"
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="10.5"
          fontFamily="monospace"
        >
          DEFENSE-IN-DEPTH REDUCES EXPOSURE &amp; BLAST RADIUS ACROSS DIGITAL AND PHYSICAL INFRASTRUCTURE
        </text>
      </svg>
    </div>
  );
}
