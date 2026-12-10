/**
 * High-density parametric silk-mesh wave SVG backdrop for the off-white hero.
 * Combines a 22-strand primary sweeping ribbon and a 14-strand counter-weaving
 * architectural mesh weighted toward the right side so the left headline stays
 * effortlessly readable. Pure Server Component, zero heavy blobs, GPU-only
 * subtle signal glides neutralized under prefers-reduced-motion.
 */
const PRIMARY_STRANDS = Array.from({ length: 22 }, (_, i) => {
  const t = i / 21;
  const startY = 585 - i * 11.5;
  const cp1x = 460 + i * 13;
  const cp1y = 540 - i * 21;
  const cp2x = 890 + i * 11;
  const cp2y = 95 + i * 19;
  const endY = 30 + i * 16.5;

  return {
    id: `p-${i}`,
    d: `M 280 ${startY.toFixed(1)} C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, 1520 ${endY.toFixed(1)}`,
    stroke: i % 3 === 0 ? "#D8DC9D" : "#E5E8B3",
    strokeWidth: i % 4 === 0 ? 1.25 : 0.9,
    opacity: Number((0.38 + Math.sin(t * Math.PI) * 0.52).toFixed(3)),
  };
});

const SECONDARY_STRANDS = Array.from({ length: 14 }, (_, i) => {
  const t = i / 13;
  const startX = 640 + i * 28;
  const cp1x = 760 + i * 24;
  const cp1y = 210 + i * 12;
  const cp2x = 1120 + i * 15;
  const cp2y = 395 - i * 16;
  const endY = 540 - i * 24;

  return {
    id: `s-${i}`,
    d: `M ${startX.toFixed(1)} -30 C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, 1520 ${endY.toFixed(1)}`,
    stroke: i % 2 === 0 ? "#DFE3A8" : "#ECEEC1",
    strokeWidth: i % 3 === 0 ? 1.1 : 0.85,
    opacity: Number((0.32 + Math.sin(t * Math.PI) * 0.48).toFixed(3)),
  };
});

const PRECISION_DOTS = Array.from({ length: 24 }, (_, i) => {
  const col = i % 6;
  const row = Math.floor(i / 6);
  return {
    id: `dot-${i}`,
    cx: 1210 + col * 36,
    cy: 42 + row * 34,
    opacity: Number((0.18 + ((col + row) % 3) * 0.08).toFixed(2)),
  };
});

export function HeroArchitectureBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1440 560"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        {/* Subtle upper-right static precision dot field */}
        <g fill="#B5BA78">
          {PRECISION_DOTS.map((dot) => (
            <circle
              key={dot.id}
              cx={dot.cx}
              cy={dot.cy}
              r="1.5"
              opacity={dot.opacity}
            />
          ))}
        </g>

        {/* Secondary 14-strand static counter-weaving parametric ribbon */}
        <g strokeLinecap="round">
          {SECONDARY_STRANDS.map((strand) => (
            <path
              key={strand.id}
              d={strand.d}
              stroke={strand.stroke}
              strokeWidth={strand.strokeWidth}
              opacity={strand.opacity}
            />
          ))}
        </g>

        {/* Primary 22-strand static dense sweeping silk-mesh ribbon */}
        <g strokeLinecap="round">
          {PRIMARY_STRANDS.map((strand) => (
            <path
              key={strand.id}
              d={strand.d}
              stroke={strand.stroke}
              strokeWidth={strand.strokeWidth}
              opacity={strand.opacity}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
