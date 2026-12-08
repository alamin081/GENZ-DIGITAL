/**
 * Restrained full-bleed inline SVG architectural grid and telemetry conduit
 * backdrop for the flagship homepage hero. Pure Server Component, zero JS,
 * GPU-composited stroke-dashoffset animation neutralized under reduced motion.
 */
export function HeroArchitectureBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle architectural coordinate grid with soft radial vignette */}
      <div className="bg-grid-dark absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_78%_72%_at_50%_38%,black_32%,transparent_100%)]" />

      {/* Precision topology conduits — subtle, low-contrast technical framing */}
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-55"
      >
        <defs>
          <linearGradient
            id="hero-conduit-cobalt"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="var(--brand-cobalt-500)" stopOpacity="0" />
            <stop offset="42%" stopColor="var(--brand-cobalt-500)" stopOpacity="0.45" />
            <stop offset="80%" stopColor="var(--accent-cyan-400)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="var(--accent-cyan-400)" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id="hero-conduit-emerald"
            x1="0%"
            y1="100%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="var(--accent-emerald-400)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--accent-emerald-400)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--accent-cyan-400)" stopOpacity="0" />
          </linearGradient>

          <radialGradient
            id="hero-node-glow"
            cx="50%"
            cy="50%"
            r="50%"
          >
            <stop offset="0%" stopColor="var(--brand-cobalt-500)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--brand-cobalt-500)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft ambient depth behind the right-hand command frame */}
        <circle cx="1090" cy="340" r="340" fill="url(#hero-node-glow)" />

        {/* Subtle orthogonal structural guide lines */}
        <path
          d="M0 120 H540 L600 180 H1440"
          stroke="url(#hero-conduit-cobalt)"
          strokeWidth="1"
          opacity="0.5"
        />
        <path
          d="M0 600 H720 L780 540 H1440"
          stroke="url(#hero-conduit-emerald)"
          strokeWidth="1"
          opacity="0.45"
        />
        <path
          d="M840 0 V180 L900 240 V720"
          stroke="var(--surface-dark-border)"
          strokeWidth="1"
          opacity="0.45"
        />

        {/* Gentle CSS-animated dashed telemetry traces */}
        <path
          d="M0 120 H540 L600 180 H1440"
          stroke="var(--accent-cyan-400)"
          strokeWidth="1.25"
          strokeDasharray="10 22"
          opacity="0.42"
          className="animate-signal-flow"
        />
        <path
          d="M0 600 H720 L780 540 H1440"
          stroke="var(--accent-emerald-400)"
          strokeWidth="1.25"
          strokeDasharray="8 24"
          opacity="0.36"
          className="animate-signal-flow-slow"
        />

        {/* Restrained architectural junction nodes */}
        <g opacity="0.65">
          <circle cx="600" cy="180" r="3" fill="var(--accent-cyan-400)" />
          <circle
            cx="600"
            cy="180"
            r="8"
            stroke="var(--accent-cyan-400)"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <circle cx="780" cy="540" r="3" fill="var(--accent-emerald-400)" />
          <circle
            cx="780"
            cy="540"
            r="8"
            stroke="var(--accent-emerald-400)"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
          <circle cx="900" cy="240" r="2.5" fill="var(--brand-cobalt-500)" />
        </g>
      </svg>
    </div>
  );
}
