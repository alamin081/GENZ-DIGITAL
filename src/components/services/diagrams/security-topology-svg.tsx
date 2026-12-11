export interface SecurityTopologySvgProps {
  readonly className?: string;
}

export function SecurityTopologySvg({ className }: SecurityTopologySvgProps) {
  return (
    <div
      className={
        className ??
        "overflow-hidden rounded-xl border border-surface-dark-border bg-surface-dark p-5 shadow-enterprise-lg"
      }
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-surface-dark-border/80 pb-3">
        <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent-emerald-bright uppercase">
          Unified Physical Security &amp; Intelligent Surveillance Topology
        </span>
        <span className="font-mono text-[11px] text-surface-dark-muted">
          ONVIF Cameras &bull; Biometric / RFID &bull; Dedicated VLAN &bull; VMS Command
        </span>
      </div>

      <svg
        viewBox="0 0 920 264"
        role="img"
        aria-labelledby="sec-topo-title sec-topo-desc"
        className="h-auto w-full"
      >
        <title id="sec-topo-title">
          Physical Security, IP CCTV, and Access Control System Topology
        </title>
        <desc id="sec-topo-desc">
          Four-stage physical security architecture linking perimeter IP cameras,
          biometric and RFID doors, dedicated PoE and fiber security VLANs, RAID
          NVR/VMS storage with AI video analytics, and centralized command
          monitoring.
        </desc>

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

        {[
          {
            x: 24,
            w: 184,
            accent: "#38BDF8",
            header: "01 // FIELD SENSING",
            nodes: [
              { y: 68, t: "ONVIF IP Cameras", s: "WDR • Night • Perimeter" },
              { y: 122, t: "Biometric & RFID", s: "Doors • Turnstiles" },
              { y: 176, t: "ANPR & Gate Barriers", s: "Vehicle Entry Control" },
            ],
          },
          {
            x: 252,
            w: 182,
            accent: "#60A5FA",
            header: "02 // ISOLATED TRANSPORT",
            nodes: [
              { y: 68, t: "Dedicated PoE+ Fiber", s: "Zero Flat-LAN Exposure" },
              { y: 122, t: "Security VLAN ACLs", s: "No Public P2P Egress" },
              { y: 176, t: "Fail-Safe Interlocks", s: "Fire Alarm Release" },
            ],
          },
          {
            x: 478,
            w: 182,
            accent: "#38BDF8",
            header: "03 // STORAGE & VISION",
            nodes: [
              { y: 68, t: "Enterprise NVR / VMS", s: "RAID Retention Sizing" },
              { y: 122, t: "Edge Video Analytics", s: "Intrusion • Counting" },
              { y: 176, t: "Access Policy Server", s: "HR / Attendance Sync" },
            ],
          },
          {
            x: 704,
            w: 192,
            accent: "#22C572",
            header: "04 // COMMAND CENTER",
            nodes: [
              { y: 68, t: "Multi-Site Video Wall", s: "Live Event Bookmarking" },
              { y: 122, t: "Role-Based Viewing", s: "Audited Footage Export" },
              { y: 176, t: "Privacy Masking", s: "Lawful Retention Policy" },
            ],
          },
        ].map((col) => (
          <g key={col.header}>
            <rect
              x={col.x}
              y="24"
              width={col.w}
              height="216"
              rx="12"
              fill="#062750"
              stroke={col.accent}
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <text
              x={col.x + 16}
              y="50"
              fill={col.accent}
              fontSize="11"
              fontWeight="700"
              fontFamily="monospace"
            >
              {col.header}
            </text>
            {col.nodes.map((node) => (
              <g key={node.t}>
                <rect
                  x={col.x + 16}
                  y={node.y}
                  width={col.w - 32}
                  height="44"
                  rx="8"
                  fill="#04152E"
                  stroke="rgba(148,163,184,0.22)"
                />
                <text
                  x={col.x + 26}
                  y={node.y + 19}
                  fill="#F8FAFC"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="system-ui, sans-serif"
                >
                  {node.t}
                </text>
                <text
                  x={col.x + 26}
                  y={node.y + 34}
                  fill="#94A3B8"
                  fontSize="10.5"
                  fontFamily="monospace"
                >
                  {node.s}
                </text>
              </g>
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}
