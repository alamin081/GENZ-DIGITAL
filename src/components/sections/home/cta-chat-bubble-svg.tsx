interface CtaChatBubbleSvgProps {
  readonly className?: string;
}

/**
 * Bespoke 3D sculptural isometric Messenger-blue speech bubble illustration
 * for the Homepage Final CTA section. Pure Server Component SVG with exact
 * tangent-aligned 3D extrusion, zero viewport clipping, and matte painterly
 * azure-to-cobalt shading harmonized with the GENZ DIGITAL brand palette.
 */
export function CtaChatBubbleSvg({ className }: CtaChatBubbleSvgProps) {
  return (
    <svg
      viewBox="54 32 238 254"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient
          id="home-cta-bubble-front"
          x1="10%"
          y1="8%"
          x2="90%"
          y2="92%"
        >
          <stop offset="0%" stopColor="#58C4FF" />
          <stop offset="36%" stopColor="#2B95FA" />
          <stop offset="72%" stopColor="#0E72F0" />
          <stop offset="100%" stopColor="#1A50D4" />
        </linearGradient>

        <linearGradient
          id="home-cta-bubble-side"
          x1="12%"
          y1="6%"
          x2="88%"
          y2="94%"
        >
          <stop offset="0%" stopColor="#09245E" />
          <stop offset="22%" stopColor="#1952B8" />
          <stop offset="48%" stopColor="#103E94" />
          <stop offset="76%" stopColor="#072157" />
          <stop offset="100%" stopColor="#1348A8" />
        </linearGradient>

        <linearGradient
          id="home-cta-bubble-bevel"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#9EE0FF" stopOpacity="0.78" />
          <stop offset="50%" stopColor="#5CC0FF" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#3390FA" stopOpacity="0.2" />
        </linearGradient>

        <linearGradient
          id="home-cta-bubble-dot"
          x1="15%"
          y1="10%"
          x2="85%"
          y2="90%"
        >
          <stop offset="0%" stopColor="#0A286B" />
          <stop offset="60%" stopColor="#071C4F" />
          <stop offset="100%" stopColor="#0E3480" />
        </linearGradient>

        <filter
          id="home-cta-bubble-blur-lg"
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
        >
          <feGaussianBlur stdDeviation="13" />
        </filter>

        <filter
          id="home-cta-bubble-blur-sm"
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
        >
          <feGaussianBlur stdDeviation="7" />
        </filter>

        <clipPath id="home-cta-bubble-clip-front">
          <path d="M 83.75 191.09 A 104 74 60 1 1 164.83 262.12 C 136.83 274.12, 96.00 270.00, 68.00 266.00 C 88.00 242.00, 88.75 217.09, 83.75 191.09 Z" />
        </clipPath>

        <clipPath id="home-cta-bubble-clip-side">
          <path d="M 103.90 74.89 L 145.90 52.89 A 104 74 60 0 1 246.10 235.11 L 204.10 257.11 A 104 74 60 0 0 103.90 74.89 Z" />
        </clipPath>
      </defs>

      {/* 3D Extruded Side Wall */}
      <path
        d="M 103.90 74.89 L 145.90 52.89 A 104 74 60 0 1 246.10 235.11 L 204.10 257.11 A 104 74 60 0 0 103.90 74.89 Z"
        fill="url(#home-cta-bubble-side)"
      />

      {/* Organic Matte Painterly Depth on 3D Side Wall */}
      <g clipPath="url(#home-cta-bubble-clip-side)">
        <g filter="url(#home-cta-bubble-blur-lg)" opacity="0.65">
          <ellipse cx="185" cy="64" rx="34" ry="20" fill="#2B72DE" />
          <ellipse cx="222" cy="86" rx="36" ry="26" fill="#1E5AC2" />
          <ellipse cx="264" cy="140" rx="30" ry="38" fill="#061945" />
          <ellipse cx="256" cy="204" rx="32" ry="28" fill="#154EB3" />
          <ellipse cx="144" cy="56" rx="28" ry="18" fill="#061A47" />
        </g>
        <g filter="url(#home-cta-bubble-blur-sm)" opacity="0.35">
          <circle cx="208" cy="70" r="18" fill="#468EF2" />
          <circle cx="250" cy="112" r="22" fill="#08245E" />
          <circle cx="242" cy="178" r="20" fill="#103D91" />
        </g>
      </g>

      {/* Front Sculptural Speech Bubble Face */}
      <path
        d="M 83.75 191.09 A 104 74 60 1 1 164.83 262.12 C 136.83 274.12, 96.00 270.00, 68.00 266.00 C 88.00 242.00, 88.75 217.09, 83.75 191.09 Z"
        fill="url(#home-cta-bubble-front)"
      />

      {/* Organic Matte Painterly Texture on Front Face */}
      <g clipPath="url(#home-cta-bubble-clip-front)">
        <g filter="url(#home-cta-bubble-blur-lg)">
          <ellipse
            cx="116"
            cy="108"
            rx="46"
            ry="34"
            fill="#7CD8FF"
            opacity="0.72"
          />
          <ellipse
            cx="186"
            cy="138"
            rx="44"
            ry="36"
            fill="#1473F2"
            opacity="0.52"
          />
          <ellipse
            cx="148"
            cy="198"
            rx="50"
            ry="32"
            fill="#46B3FF"
            opacity="0.52"
          />
          <ellipse
            cx="206"
            cy="222"
            rx="42"
            ry="34"
            fill="#1B47CC"
            opacity="0.65"
          />
          <ellipse
            cx="104"
            cy="236"
            rx="38"
            ry="28"
            fill="#2286FA"
            opacity="0.55"
          />
          <ellipse
            cx="164"
            cy="90"
            rx="32"
            ry="22"
            fill="#2180F5"
            opacity="0.48"
          />
        </g>
        <g filter="url(#home-cta-bubble-blur-sm)" opacity="0.42">
          <ellipse cx="102" cy="146" rx="26" ry="20" fill="#8AE0FF" />
          <ellipse cx="144" cy="126" rx="24" ry="18" fill="#2589FA" />
          <ellipse cx="192" cy="184" rx="28" ry="22" fill="#1963E8" />
          <ellipse cx="122" cy="206" rx="22" ry="16" fill="#6BCEFF" />
          <ellipse cx="82" cy="256" rx="22" ry="14" fill="#196DE8" />
          <ellipse cx="174" cy="242" rx="24" ry="18" fill="#1C42BF" />
        </g>
        {/* Subtle 3D Crease Rim Highlight */}
        <path
          d="M 103.90 74.89 A 104 74 60 0 1 204.10 257.11"
          stroke="url(#home-cta-bubble-bevel)"
          strokeWidth="2"
        />
      </g>

      {/* Three Perspective-Foreshortened Deep Navy Typing Dots */}
      <ellipse
        cx="122.9"
        cy="137.79"
        rx="15.5"
        ry="10.2"
        transform="rotate(68 122.9 137.79)"
        fill="url(#home-cta-bubble-dot)"
      />
      <ellipse
        cx="151"
        cy="169"
        rx="15.5"
        ry="10.2"
        transform="rotate(68 151 169)"
        fill="url(#home-cta-bubble-dot)"
      />
      <ellipse
        cx="179.1"
        cy="200.21"
        rx="15.5"
        ry="10.2"
        transform="rotate(68 179.1 200.21)"
        fill="url(#home-cta-bubble-dot)"
      />
    </svg>
  );
}
