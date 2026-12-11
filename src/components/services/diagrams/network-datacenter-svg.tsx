export interface NetworkDatacenterSvgProps {
  readonly variant: "network" | "datacenter";
  readonly className?: string;
}

export function NetworkDatacenterSvg({
  variant,
  className,
}: NetworkDatacenterSvgProps) {
  const isDataCenter = variant === "datacenter";

  return (
    <div
      className={
        className ??
        "overflow-hidden rounded-xl border border-surface-dark-border bg-surface-dark p-5 shadow-enterprise-lg"
      }
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-surface-dark-border/80 pb-3">
        <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent-cyan-bright uppercase">
          {isDataCenter
            ? "High-Availability Data Center & DR Architecture"
            : "Three-Tier Enterprise Network & VLAN Architecture"}
        </span>
        <span className="font-mono text-[11px] text-surface-dark-muted">
          {isDataCenter
            ? "Dual Power • Virtualization • SAN/NAS RAID • Off-Site Backup"
            : "Dual ISP • L3 Fiber Core • PoE Access • SNMP Monitoring"}
        </span>
      </div>

      <svg
        viewBox="0 0 920 264"
        role="img"
        aria-labelledby="infra-svg-title infra-svg-desc"
        className="h-auto w-full"
      >
        <title id="infra-svg-title">
          {isDataCenter
            ? "Data Center Redundancy and Backup Architecture"
            : "Enterprise Network Core, Distribution, and VLAN Topology"}
        </title>
        <desc id="infra-svg-desc">
          {isDataCenter
            ? "Layered data center schematic showing dual-path UPS power and cooling, virtualized compute cluster, SAN and NAS RAID storage, and off-site backup recovery."
            : "Three-tier enterprise network schematic showing dual-ISP firewall perimeter, single-mode fiber L3 core switching, managed floor PoE access switches, enterprise Wi-Fi, and isolated VLANs."}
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

        {(isDataCenter
          ? [
              {
                x: 24,
                w: 184,
                accent: "#38BDF8",
                header: "01 // POWER & COOLING",
                nodes: [
                  { y: 68, t: "Dual-Path Online UPS", s: "N+1 Surge & AVR" },
                  { y: 122, t: "Precision Rack Cooling", s: "Hot/Cold Aisle Flow" },
                  { y: 176, t: "Environmental Probes", s: "Temp • Humidity • Leak" },
                ],
              },
              {
                x: 252,
                w: 182,
                accent: "#60A5FA",
                header: "02 // COMPUTE CLUSTER",
                nodes: [
                  { y: 68, t: "Redundant Rack Servers", s: "Dual PSU • ECC RAM" },
                  { y: 122, t: "Hypervisor / Linux", s: "VM & Container Nodes" },
                  { y: 176, t: "Out-of-Band IPMI", s: "Isolated Mgmt Subnet" },
                ],
              },
              {
                x: 478,
                w: 182,
                accent: "#38BDF8",
                header: "03 // STORAGE FABRIC",
                nodes: [
                  { y: 68, t: "SAN / NAS RAID Arrays", s: "10GbE / Fiber Links" },
                  { y: 122, t: "Immutable Snapshots", s: "Daily Local Vault" },
                  { y: 176, t: "Off-Site / Cloud DR", s: "Tested Restore Drills" },
                ],
              },
              {
                x: 704,
                w: 192,
                accent: "#22C572",
                header: "04 // OBSERVABILITY",
                nodes: [
                  { y: 68, t: "NOC Telemetry Stack", s: "CPU • IOPS • Link SLA" },
                  { y: 122, t: "Rack PDU Metering", s: "Real-Time kW Load" },
                  { y: 176, t: "As-Built Elevations", s: "Port & Patch Registry" },
                ],
              },
            ]
          : [
              {
                x: 24,
                w: 184,
                accent: "#38BDF8",
                header: "01 // WAN PERIMETER",
                nodes: [
                  { y: 68, t: "Dual-ISP Fiber Uplinks", s: "Automated Failover" },
                  { y: 122, t: "Enterprise Firewall", s: "DMZ & VPN Tunnels" },
                  { y: 176, t: "Branch Interconnect", s: "Encrypted Site Links" },
                ],
              },
              {
                x: 252,
                w: 182,
                accent: "#60A5FA",
                header: "02 // CORE & FIBER",
                nodes: [
                  { y: 68, t: "L3 Managed Core", s: "10G/25G SFP+ Uplinks" },
                  { y: 122, t: "Single-Mode Fiber", s: "MDF to Floor IDFs" },
                  { y: 176, t: "VLAN Routing ACLs", s: "Strict Zone Isolation" },
                ],
              },
              {
                x: 478,
                w: 182,
                accent: "#38BDF8",
                header: "03 // FLOOR ACCESS",
                nodes: [
                  { y: 68, t: "PoE+ Access Switches", s: "Cat6A Certified Drops" },
                  { y: 122, t: "Enterprise Wi-Fi APs", s: "RF Channel Planned" },
                  { y: 176, t: "Isolated OT / CCTV", s: "Dedicated Security VLAN" },
                ],
              },
              {
                x: 704,
                w: 192,
                accent: "#22C572",
                header: "04 // NOC & HYBRID",
                nodes: [
                  { y: 68, t: "SNMP Telemetry", s: "Port Health & Latency" },
                  { y: 122, t: "Hybrid Cloud Bridge", s: "Private VPC Tunnel" },
                  { y: 176, t: "Port Map & Labels", s: "Full Documentation" },
                ],
              },
            ]
        ).map((col) => (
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
