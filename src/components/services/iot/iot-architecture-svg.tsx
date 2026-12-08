export interface IotArchitectureSvgProps {
  readonly variant: "iot-telemetry" | "smart-building";
}

/**
 * Crisp, accessible architectural vector schematics illustrating connected-device
 * telemetry and smart building automation flows without external image bloat.
 */
export function IotArchitectureSvg({ variant }: IotArchitectureSvgProps) {
  if (variant === "smart-building") {
    return (
      <div className="overflow-hidden rounded-xl border border-surface-dark-border bg-surface-dark/90 p-5 sm:p-6">
        <svg
          viewBox="0 0 960 280"
          role="img"
          aria-label="Smart building and facility automation architecture diagram showing facility subsystems connected via BACnet, Modbus, and MQTT gateways to integrated monitoring dashboards and workflow automation"
          className="h-auto w-full"
          fill="none"
        >
          {/* Background subtle grid */}
          <defs>
            <pattern
              id="smart-bms-grid"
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
          <rect width="960" height="280" rx="10" fill="url(#smart-bms-grid)" />

          {/* Column 1: Building Subsystems */}
          <text
            x="24"
            y="30"
            fill="#38BDF8"
            fontSize="11"
            fontFamily="monospace"
            letterSpacing="1.5"
          >
            01 / FACILITY SUBSYSTEMS
          </text>
          {[
            { y: 46, title: "HVAC & Climate Zones", sub: "Temp • Humidity • Schedules" },
            { y: 102, title: "Smart Lighting & Relays", sub: "Occupancy • Daylight Rules" },
            { y: 158, title: "Energy & Sub-Metering", sub: "kWh • Power Quality • CTs" },
            { y: 214, title: "Access & Safety Signals", sub: "Doors • Water Leak • Alarms" },
          ].map((node) => (
            <g key={node.title}>
              <rect
                x="24"
                y={node.y}
                width="210"
                height="44"
                rx="7"
                fill="#0F1E38"
                stroke="#334B72"
                strokeWidth="1.2"
              />
              <circle cx="40" cy={node.y + 22} r="4" fill="#22C572" />
              <text
                x="52"
                y={node.y + 19}
                fill="#F8FAFC"
                fontSize="12"
                fontWeight="600"
                fontFamily="sans-serif"
              >
                {node.title}
              </text>
              <text
                x="52"
                y={node.y + 34}
                fill="#94A3B8"
                fontSize="10"
                fontFamily="monospace"
              >
                {node.sub}
              </text>
              <path
                d={`M 234 ${node.y + 22} C 266 ${node.y + 22}, 266 150, 298 150`}
                stroke="#38BDF8"
                strokeOpacity="0.65"
                strokeWidth="1.5"
              />
            </g>
          ))}

          {/* Column 2: BMS & Edge Controller */}
          <text
            x="298"
            y="30"
            fill="#38BDF8"
            fontSize="11"
            fontFamily="monospace"
            letterSpacing="1.5"
          >
            02 / EDGE &amp; BMS GATEWAY
          </text>
          <rect
            x="298"
            y="78"
            width="196"
            height="144"
            rx="10"
            fill="#0A1830"
            stroke="#2563EB"
            strokeWidth="1.5"
          />
          <rect x="314" y="96" width="164" height="24" rx="4" fill="#172A4D" />
          <text
            x="396"
            y="112"
            textAnchor="middle"
            fill="#38BDF8"
            fontSize="10.5"
            fontFamily="monospace"
          >
            BACnet • Modbus • MQTT
          </text>
          <text
            x="396"
            y="144"
            textAnchor="middle"
            fill="#F8FAFC"
            fontSize="13"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            Local Edge Controller
          </text>
          <text
            x="396"
            y="164"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="10.5"
            fontFamily="sans-serif"
          >
            Isolated OT/BMS VLAN
          </text>
          <text
            x="396"
            y="182"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="10.5"
            fontFamily="sans-serif"
          >
            Local Schedules &amp; Fail-Safe
          </text>
          <rect x="328" y="194" width="136" height="18" rx="4" fill="#063B25" />
          <text
            x="396"
            y="206"
            textAnchor="middle"
            fill="#22C572"
            fontSize="9.5"
            fontFamily="monospace"
          >
            MANUAL OVERRIDE SAFE
          </text>

          {/* Arrow 2 -> 3 */}
          <path
            d="M 494 150 L 548 150"
            stroke="#22C572"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <polygon points="548,145 558,150 548,155" fill="#22C572" />

          {/* Column 3: Rule & Automation Core */}
          <text
            x="560"
            y="30"
            fill="#38BDF8"
            fontSize="11"
            fontFamily="monospace"
            letterSpacing="1.5"
          >
            03 / AUTOMATION ENGINE
          </text>
          <rect
            x="560"
            y="78"
            width="172"
            height="144"
            rx="10"
            fill="#0F1E38"
            stroke="#334B72"
            strokeWidth="1.2"
          />
          <text
            x="646"
            y="114"
            textAnchor="middle"
            fill="#F8FAFC"
            fontSize="13"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            Rules &amp; Telemetry
          </text>
          <text
            x="646"
            y="136"
            textAnchor="middle"
            fill="#38BDF8"
            fontSize="10"
            fontFamily="monospace"
          >
            Python • Node.js • PG
          </text>
          <text
            x="646"
            y="162"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="10.5"
            fontFamily="sans-serif"
          >
            Energy Thresholds
          </text>
          <text
            x="646"
            y="180"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="10.5"
            fontFamily="sans-serif"
          >
            Ticket &amp; Alert Triggers
          </text>
          <text
            x="646"
            y="198"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="10.5"
            fontFamily="sans-serif"
          >
            Audit History Store
          </text>

          {/* Arrow 3 -> 4 */}
          <path d="M 732 150 L 764 150" stroke="#38BDF8" strokeWidth="2" />
          <polygon points="764,145 774,150 764,155" fill="#38BDF8" />

          {/* Column 4: Dashboards & Process Automation */}
          <text
            x="776"
            y="30"
            fill="#38BDF8"
            fontSize="11"
            fontFamily="monospace"
            letterSpacing="1.5"
          >
            04 / CONTROL &amp; BIZ APPS
          </text>
          {[
            { y: 66, title: "Facility Dashboard", sub: "Live KPIs & Floor Zones" },
            { y: 128, title: "Energy Analytics", sub: "Peak Load & Cost Trends" },
            { y: 190, title: "Process Automation", sub: "Maintenance & ERP Hooks" },
          ].map((out) => (
            <g key={out.title}>
              <rect
                x="776"
                y={out.y}
                width="160"
                height="48"
                rx="8"
                fill="#0A1830"
                stroke="#22C572"
                strokeOpacity="0.6"
                strokeWidth="1.2"
              />
              <text
                x="792"
                y={out.y + 21}
                fill="#F8FAFC"
                fontSize="12"
                fontWeight="600"
                fontFamily="sans-serif"
              >
                {out.title}
              </text>
              <text
                x="792"
                y={out.y + 37}
                fill="#94A3B8"
                fontSize="10"
                fontFamily="monospace"
              >
                {out.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-surface-dark-border bg-surface-dark/90 p-5 sm:p-6">
      <svg
        viewBox="0 0 960 280"
        role="img"
        aria-label="IoT and Industrial IoT solution architecture diagram showing field sensors and equipment connected via industrial edge gateways over TLS MQTT to a data ingestion layer, real-time dashboards, and enterprise APIs"
        className="h-auto w-full"
        fill="none"
      >
        <defs>
          <pattern
            id="iot-telemetry-grid"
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
        <rect width="960" height="280" rx="10" fill="url(#iot-telemetry-grid)" />

        {/* Column 1: Field Devices & Sensors */}
        <text
          x="24"
          y="30"
          fill="#38BDF8"
          fontSize="11"
          fontFamily="monospace"
          letterSpacing="1.5"
        >
          01 / FIELD SENSORS &amp; EQUIPMENT
        </text>
        {[
          { y: 46, title: "Environmental Probes", sub: "Temp • Humidity • Leak" },
          { y: 102, title: "Power & Energy Meters", sub: "Modbus RTU/TCP • CT" },
          { y: 158, title: "Equipment I/O & PLCs", sub: "Run State • Counters" },
          { y: 214, title: "Remote Field Assets", sub: "Status • Tank / Utility" },
        ].map((node) => (
          <g key={node.title}>
            <rect
              x="24"
              y={node.y}
              width="210"
              height="44"
              rx="7"
              fill="#0F1E38"
              stroke="#334B72"
              strokeWidth="1.2"
            />
            <circle cx="40" cy={node.y + 22} r="4" fill="#38BDF8" />
            <text
              x="52"
              y={node.y + 19}
              fill="#F8FAFC"
              fontSize="12"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {node.title}
            </text>
            <text
              x="52"
              y={node.y + 34}
              fill="#94A3B8"
              fontSize="10"
              fontFamily="monospace"
            >
              {node.sub}
            </text>
            <path
              d={`M 234 ${node.y + 22} C 266 ${node.y + 22}, 266 150, 298 150`}
              stroke="#22C572"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
          </g>
        ))}

        {/* Column 2: Industrial Edge Gateway */}
        <text
          x="298"
          y="30"
          fill="#38BDF8"
          fontSize="11"
          fontFamily="monospace"
          letterSpacing="1.5"
        >
          02 / LINUX EDGE GATEWAY
        </text>
        <rect
          x="298"
          y="78"
          width="196"
          height="144"
          rx="10"
          fill="#0A1830"
          stroke="#2563EB"
          strokeWidth="1.5"
        />
        <rect x="314" y="96" width="164" height="24" rx="4" fill="#172A4D" />
        <text
          x="396"
          y="112"
          textAnchor="middle"
          fill="#38BDF8"
          fontSize="10.5"
          fontFamily="monospace"
        >
          Modbus • MQTT • TLS
        </text>
        <text
          x="396"
          y="144"
          textAnchor="middle"
          fill="#F8FAFC"
          fontSize="13"
          fontWeight="600"
          fontFamily="sans-serif"
        >
          Protocol Adapter &amp; Buffer
        </text>
        <text
          x="396"
          y="164"
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="10.5"
          fontFamily="sans-serif"
        >
          Offline Store-and-Forward
        </text>
        <text
          x="396"
          y="182"
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="10.5"
          fontFamily="sans-serif"
        >
          Device Auth &amp; OT VLAN
        </text>
        <rect x="332" y="194" width="128" height="18" rx="4" fill="#063B25" />
        <text
          x="396"
          y="206"
          textAnchor="middle"
          fill="#22C572"
          fontSize="9.5"
          fontFamily="monospace"
        >
          ENCRYPTED UPLINK
        </text>

        {/* Arrow 2 -> 3 */}
        <path
          d="M 494 150 L 548 150"
          stroke="#38BDF8"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <polygon points="548,145 558,150 548,155" fill="#38BDF8" />

        {/* Column 3: Ingestion & Device Core */}
        <text
          x="560"
          y="30"
          fill="#38BDF8"
          fontSize="11"
          fontFamily="monospace"
          letterSpacing="1.5"
        >
          03 / TELEMETRY PLATFORM
        </text>
        <rect
          x="560"
          y="78"
          width="172"
          height="144"
          rx="10"
          fill="#0F1E38"
          stroke="#334B72"
          strokeWidth="1.2"
        />
        <text
          x="646"
          y="114"
          textAnchor="middle"
          fill="#F8FAFC"
          fontSize="13"
          fontWeight="600"
          fontFamily="sans-serif"
        >
          Broker &amp; Data Core
        </text>
        <text
          x="646"
          y="136"
          textAnchor="middle"
          fill="#38BDF8"
          fontSize="10"
          fontFamily="monospace"
        >
          PostgreSQL • Redis • Go/Py
        </text>
        <text
          x="646"
          y="162"
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="10.5"
          fontFamily="sans-serif"
        >
          Time-Series Ingestion
        </text>
        <text
          x="646"
          y="180"
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="10.5"
          fontFamily="sans-serif"
        >
          Device Registry &amp; Health
        </text>
        <text
          x="646"
          y="198"
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="10.5"
          fontFamily="sans-serif"
        >
          Threshold Alert Engine
        </text>

        {/* Arrow 3 -> 4 */}
        <path d="M 732 150 L 764 150" stroke="#22C572" strokeWidth="2" />
        <polygon points="764,145 774,150 764,155" fill="#22C572" />

        {/* Column 4: Visualization & Enterprise Sync */}
        <text
          x="776"
          y="30"
          fill="#38BDF8"
          fontSize="11"
          fontFamily="monospace"
          letterSpacing="1.5"
        >
          04 / VISUALIZATION &amp; APIS
        </text>
        {[
          { y: 66, title: "Live IoT Dashboards", sub: "Next.js • RBAC Views" },
          { y: 128, title: "Real-Time Alerting", sub: "Threshold & Outage Ops" },
          { y: 190, title: "ERP & BI Data Sync", sub: "REST & Webhook APIs" },
        ].map((out) => (
          <g key={out.title}>
            <rect
              x="776"
              y={out.y}
              width="160"
              height="48"
              rx="8"
              fill="#0A1830"
              stroke="#38BDF8"
              strokeOpacity="0.6"
              strokeWidth="1.2"
            />
            <text
              x="792"
              y={out.y + 21}
              fill="#F8FAFC"
              fontSize="12"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {out.title}
            </text>
            <text
              x="792"
              y={out.y + 37}
              fill="#94A3B8"
              fontSize="10"
              fontFamily="monospace"
            >
              {out.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
