/**
 * Restrained full-bleed inline SVG architectural diagonal geometry & emerald
 * telemetry backdrop for dark enterprise sections (CTA & structural bands).
 * Pure Server Component, zero JS.
 */
export function HeroArchitectureBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div className="bg-grid-dark absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_78%_72%_at_50%_40%,black_32%,transparent_100%)]" />

      <div
        className="absolute inset-0 opacity-90"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 58% 50% at 82% 24%, rgba(25, 200, 117, 0.14), transparent 70%), radial-gradient(ellipse 52% 48% at 14% 78%, rgba(84, 44, 56, 0.28), transparent 70%)",
        }}
      />

      <svg
        viewBox="0 0 1440 520"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-55"
      >
        <path
          d="M-60 440L340 40L880 40L480 440Z"
          fill="#19C875"
          fillOpacity="0.04"
        />
        <line
          x1="340"
          y1="40"
          x2="-60"
          y2="440"
          stroke="#19C875"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        <path
          d="M0 140 H620 L680 200 H1440"
          stroke="rgba(130,151,126,0.22)"
          strokeWidth="1"
        />
        <path
          d="M0 140 H620 L680 200 H1440"
          stroke="#19C875"
          strokeWidth="1.25"
          strokeDasharray="10 22"
          opacity="0.45"
          className="animate-signal-flow"
        />
        <circle cx="680" cy="200" r="3" fill="#19C875" />
      </svg>
    </div>
  );
}
