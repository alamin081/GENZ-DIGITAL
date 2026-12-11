export interface IntegratedStackSvgProps {
  readonly className?: string;
}

const LAYERS = [
  {
    code: "L01",
    title: "Software & AI Intelligence",
    detail: "Enterprise Portals • Workflow Automation • Vision Alerts",
    y: 24,
    accent: "#19C875",
  },
  {
    code: "L02",
    title: "IoT & Smart Systems",
    detail: "Modbus / BACnet / MQTT Gateways • Energy & BMS Controls",
    y: 112,
    accent: "#82977E",
  },
  {
    code: "L03",
    title: "Physical Security & Surveillance",
    detail: "ONVIF IP CCTV • Biometric Access • NVR/VMS Command",
    y: 200,
    accent: "#19C875",
  },
  {
    code: "L04",
    title: "IT Infrastructure & Networking",
    detail: "Fiber Backbones • Managed L2/L3 Switches • VLAN Segmentation",
    y: 288,
    accent: "#9C5168",
  },
  {
    code: "L05",
    title: "Data Center & Infrastructure Core",
    detail: "Virtualized Compute • SAN/NAS RAID • Dual UPS & Cooling",
    y: 376,
    accent: "#19C875",
  },
] as const;

export function IntegratedStackSvg({ className }: IntegratedStackSvgProps) {
  return (
    <div
      className={
        className ??
        "overflow-hidden rounded-2xl border border-[#82977E]/28 bg-[#0D1411] p-5 shadow-enterprise-lg"
      }
    >
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#82977E]/20 pb-3">
        <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#82977E] uppercase">
          Unified Five-Layer Stack Blueprint
        </span>
        <span className="font-mono text-[11px] text-[#19C875]">
          End-to-End Interoperability
        </span>
      </div>

      <svg
        viewBox="0 0 640 468"
        role="img"
        aria-labelledby="genz-integrated-stack-title genz-integrated-stack-desc"
        className="h-auto w-full"
      >
        <title id="genz-integrated-stack-title">
          GENZ DIGITAL Unified Five-Layer Engineering Stack
        </title>
        <desc id="genz-integrated-stack-desc">
          Layered enterprise architecture diagram connecting Data Center Core,
          IT Networking, Physical Security, IoT Smart Systems, and Software and
          AI Intelligence through a unified governance bus.
        </desc>

        {/* Left vertical data bus */}
        <line
          x1="46"
          y1="56"
          x2="46"
          y2="410"
          stroke="rgba(25,200,117,0.28)"
          strokeWidth="3"
        />
        <line
          x1="46"
          y1="56"
          x2="46"
          y2="410"
          stroke="#19C875"
          strokeWidth="2.5"
          strokeDasharray="8 8"
          className="animate-signal-flow"
        />

        {/* Right vertical governance rail */}
        <rect
          x="568"
          y="24"
          width="52"
          height="420"
          rx="10"
          fill="#17231E"
          stroke="rgba(25,200,117,0.38)"
          strokeWidth="1.2"
        />
        <text
          x="594"
          y="234"
          textAnchor="middle"
          fill="#19C875"
          fontSize="11"
          fontWeight="700"
          fontFamily="monospace"
          letterSpacing="2"
          transform="rotate(-90 594 234)"
        >
          UNIFIED ARCHITECTURE • OPEN STANDARDS
        </text>

        {LAYERS.map((layer) => (
          <g key={layer.code}>
            <line
              x1="46"
              y1={layer.y + 34}
              x2="78"
              y2={layer.y + 34}
              stroke={layer.accent}
              strokeWidth="2"
            />
            <circle
              cx="46"
              cy={layer.y + 34}
              r="5"
              fill="#111A16"
              stroke={layer.accent}
              strokeWidth="2"
            />

            <line
              x1="546"
              y1={layer.y + 34}
              x2="568"
              y2={layer.y + 34}
              stroke="rgba(130,151,126,0.5)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            <rect
              x="78"
              y={layer.y}
              width="468"
              height="68"
              rx="10"
              fill="#17231E"
              stroke="rgba(130,151,126,0.28)"
              strokeWidth="1.2"
            />
            <rect
              x="78"
              y={layer.y}
              width="4"
              height="68"
              rx="2"
              fill={layer.accent}
            />

            <rect
              x="96"
              y={layer.y + 18}
              width="42"
              height="32"
              rx="6"
              fill="#111A16"
              stroke={layer.accent}
              strokeOpacity="0.5"
              strokeWidth="1"
            />
            <text
              x="117"
              y={layer.y + 38}
              textAnchor="middle"
              fill={layer.accent}
              fontSize="11"
              fontWeight="700"
              fontFamily="monospace"
            >
              {layer.code}
            </text>

            <text
              x="152"
              y={layer.y + 29}
              fill="#F9F7F2"
              fontSize="14.5"
              fontWeight="700"
              fontFamily="system-ui, sans-serif"
            >
              {layer.title}
            </text>
            <text
              x="152"
              y={layer.y + 50}
              fill="#C6CDC3"
              fontSize="11.5"
              fontFamily="monospace"
            >
              {layer.detail}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
