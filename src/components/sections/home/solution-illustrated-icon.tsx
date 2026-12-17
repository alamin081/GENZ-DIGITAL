import type { FeaturedSolutionItem } from "@/content/homepage";

interface SolutionIllustratedIconProps {
  readonly id: FeaturedSolutionItem["id"];
  readonly className?: string;
}

const INK = "#0F2547";

/**
 * Full-colour flat technical illustrations (dark ink outline + multi-colour
 * fills) for GENZ DIGITAL's 8 core solutions. Each artwork is built so the
 * service is recognisable at a glance. Pure Server Component, zero assets.
 */
export function SolutionIllustratedIcon({
  id,
  className = "size-16",
}: SolutionIllustratedIconProps) {
  const common = {
    viewBox: "0 0 64 64",
    fill: "none",
    "aria-hidden": true,
    className,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  };

  switch (id) {
    /* Custom Software — monitor with colourful code, mobile app & code badge */
    case "custom-software":
      return (
        <svg {...common}>
          <rect x="5" y="10" width="40" height="28" rx="3.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="8.5" y="13.5" width="33" height="21" rx="1.5" fill="#BFE0FB" />
          <rect x="12" y="17.5" width="10" height="2.4" rx="1.2" fill="#3B9AF2" />
          <rect x="24" y="17.5" width="8" height="2.4" rx="1.2" fill="#F59E0B" />
          <rect x="16" y="22.5" width="14" height="2.4" rx="1.2" fill="#10B981" />
          <rect x="32" y="22.5" width="6" height="2.4" rx="1.2" fill="#EF4444" />
          <rect x="12" y="27.5" width="9" height="2.4" rx="1.2" fill={INK} />
          <rect x="23" y="27.5" width="12" height="2.4" rx="1.2" fill="#3B9AF2" />
          <path d="M20 38V44H30V38" fill="#3B9AF2" stroke={INK} strokeWidth="2" />
          <rect x="14" y="44" width="22" height="4" rx="2" fill="#3B9AF2" stroke={INK} strokeWidth="2" />
          <rect x="42" y="23" width="15" height="28" rx="3.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="44.5" y="27" width="10" height="16" rx="1.5" fill="#FCD34D" />
          <circle cx="49.5" cy="47.2" r="1.3" fill={INK} />
          <circle cx="47" cy="11" r="8" fill="#10B981" stroke={INK} strokeWidth="2" />
          <path d="M44.4 9L42 11L44.4 13M49.6 9L52 11L49.6 13" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M48 8.5L46 13.5" stroke="#FFFFFF" strokeWidth="1.8" />
        </svg>
      );

    /* AI Automation — friendly AI robot head with glowing eyes */
    case "ai-automation":
      return (
        <svg {...common}>
          <path d="M32 12V7" stroke={INK} strokeWidth="2" />
          <circle cx="32" cy="5.5" r="3.2" fill="#F59E0B" stroke={INK} strokeWidth="2" />
          <rect x="5" y="26" width="6" height="13" rx="2.5" fill="#3B9AF2" stroke={INK} strokeWidth="2" />
          <rect x="53" y="26" width="6" height="13" rx="2.5" fill="#3B9AF2" stroke={INK} strokeWidth="2" />
          <rect x="10" y="12" width="44" height="34" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="15" y="18" width="34" height="22" rx="7" fill={INK} />
          <circle cx="25" cy="27" r="4" fill="#34D399" />
          <circle cx="39" cy="27" r="4" fill="#34D399" />
          <circle cx="26" cy="26" r="1.2" fill="#FFFFFF" />
          <circle cx="40" cy="26" r="1.2" fill="#FFFFFF" />
          <path d="M26 33.5C29 36.5 35 36.5 38 33.5" stroke="#34D399" strokeWidth="2" />
          <path d="M23 46V50H41V46" fill="#60A5FA" stroke={INK} strokeWidth="2" />
          <rect x="15" y="50" width="34" height="9" rx="4.5" fill="#3B9AF2" stroke={INK} strokeWidth="2" />
          <circle cx="32" cy="54.5" r="2.2" fill="#FCD34D" stroke={INK} strokeWidth="1.2" />
          <path d="M57 6L58.3 9.7L62 11L58.3 12.3L57 16L55.7 12.3L52 11L55.7 9.7L57 6Z" fill="#8B5CF6" stroke={INK} strokeWidth="1.2" />
        </svg>
      );

    /* Data Center — server rack with coloured LEDs + database cylinder */
    case "data-center-solutions":
      return (
        <svg {...common}>
          <rect x="7" y="6" width="32" height="52" rx="4.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="11" y="10.5" width="24" height="10" rx="2.2" fill="#BFE0FB" stroke={INK} strokeWidth="1.7" />
          <rect x="11" y="23.5" width="24" height="10" rx="2.2" fill="#BFE0FB" stroke={INK} strokeWidth="1.7" />
          <rect x="11" y="36.5" width="24" height="10" rx="2.2" fill="#BFE0FB" stroke={INK} strokeWidth="1.7" />
          <circle cx="15.5" cy="15.5" r="1.7" fill="#10B981" />
          <circle cx="15.5" cy="28.5" r="1.7" fill="#F59E0B" />
          <circle cx="15.5" cy="41.5" r="1.7" fill="#3B9AF2" />
          <path d="M20 15.5H31M20 28.5H31M20 41.5H31" stroke={INK} strokeWidth="1.7" />
          <path d="M13 51H33M13 54.2H33" stroke={INK} strokeWidth="1.6" />
          <path d="M43 31V49C43 51.4 47 53.5 52 53.5S61 51.4 61 49V31" fill="#3B9AF2" stroke={INK} strokeWidth="2" />
          <path d="M43 40C43 42.4 47 44.5 52 44.5S61 42.4 61 40" stroke={INK} strokeWidth="1.8" />
          <ellipse cx="52" cy="31" rx="9" ry="3.8" fill="#BFE0FB" stroke={INK} strokeWidth="2" />
          <circle cx="56.5" cy="48.6" r="1.3" fill="#34D399" />
        </svg>
      );

    /* Customized CCTV — bullet camera on wall bracket with signal waves */
    case "customized-cctv":
      return (
        <svg {...common}>
          <rect x="4" y="30" width="8" height="28" rx="2.5" fill="#94A3B8" stroke={INK} strokeWidth="2" />
          <circle cx="8" cy="36" r="1.2" fill={INK} />
          <circle cx="8" cy="52" r="1.2" fill={INK} />
          <path d="M12 44H24L29 36" stroke={INK} strokeWidth="5" />
          <path d="M12 44H24L29 36" stroke="#3B9AF2" strokeWidth="2.2" />
          <g transform="rotate(-10 34 26)">
            <rect x="15" y="17" width="33" height="18" rx="4.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <rect x="13" y="13" width="37" height="7" rx="3.5" fill="#3B9AF2" stroke={INK} strokeWidth="2" />
            <rect x="46" y="19.5" width="9" height="14" rx="2.5" fill={INK} />
            <circle cx="50.5" cy="26.5" r="3.2" fill="#60A5FA" />
            <circle cx="49.6" cy="25.6" r="1" fill="#FFFFFF" />
            <circle cx="21.5" cy="26.5" r="2.2" fill="#EF4444" stroke={INK} strokeWidth="1.2" />
            <path d="M27 24.5H39M27 28.5H36" stroke="#94A3B8" strokeWidth="1.8" />
          </g>
          <path d="M55 7C59.5 9.5 61.5 14 61 18.5" stroke="#10B981" strokeWidth="2.4" />
          <path d="M51 10C54.2 11.8 55.8 15 55.5 18" stroke="#10B981" strokeWidth="2.4" />
        </svg>
      );

    /* AI Video Analytics — screen with person/vehicle detection boxes */
    case "ai-video-analytics":
      return (
        <svg {...common}>
          <rect x="4" y="8" width="52" height="36" rx="4.5" fill={INK} stroke={INK} strokeWidth="2" />
          <rect x="7.5" y="11.5" width="45" height="29" rx="2.2" fill="#BFE0FB" />
          <circle cx="25" cy="24" r="4.2" fill="#FDBA74" stroke={INK} strokeWidth="1.7" />
          <path d="M17 39C17 32.5 20.5 29.5 25 29.5S33 32.5 33 39Z" fill="#3B9AF2" stroke={INK} strokeWidth="1.7" />
          <rect x="14" y="17.5" width="22" height="22" rx="1.5" stroke="#10B981" strokeWidth="2.3" />
          <rect x="14" y="12.2" width="13" height="5.3" rx="1" fill="#10B981" />
          <rect x="39.5" y="30.5" width="11" height="6" rx="2" fill="#F59E0B" stroke={INK} strokeWidth="1.5" />
          <circle cx="42.5" cy="37.2" r="1.3" fill={INK} />
          <circle cx="48" cy="37.2" r="1.3" fill={INK} />
          <rect x="37.5" y="27" width="15" height="13" rx="1.5" stroke="#F59E0B" strokeWidth="2.1" />
          <path d="M26 44V50H34V44" fill="#3B9AF2" stroke={INK} strokeWidth="2" />
          <rect x="19" y="50" width="22" height="4.5" rx="2.2" fill="#3B9AF2" stroke={INK} strokeWidth="2" />
          <circle cx="54" cy="12" r="8" fill="#8B5CF6" stroke={INK} strokeWidth="2" />
          <path d="M54 7.6L55.4 10.6L58.4 12L55.4 13.4L54 16.4L52.6 13.4L49.6 12L52.6 10.6L54 7.6Z" fill="#FFFFFF" />
        </svg>
      );

    /* Access Control — biometric terminal + RFID keycard + verified badge */
    case "access-control":
      return (
        <svg {...common}>
          <rect x="7" y="6" width="28" height="48" rx="5.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="11.5" y="11" width="19" height="17" rx="3" fill="#BFE0FB" stroke={INK} strokeWidth="1.7" />
          <path d="M16.5 23.5C16.5 19.5 18.5 17 21 17S25.5 19.5 25.5 23.5" stroke={INK} strokeWidth="1.8" />
          <path d="M19 24.5C19 21.5 19.8 20 21 20S23 21.5 23 24.5" stroke="#3B9AF2" strokeWidth="1.8" />
          <path d="M21 22.5V26" stroke="#3B9AF2" strokeWidth="1.8" />
          <circle cx="16" cy="34" r="1.4" fill={INK} />
          <circle cx="21" cy="34" r="1.4" fill={INK} />
          <circle cx="26" cy="34" r="1.4" fill={INK} />
          <circle cx="16" cy="39.5" r="1.4" fill={INK} />
          <circle cx="21" cy="39.5" r="1.4" fill={INK} />
          <circle cx="26" cy="39.5" r="1.4" fill={INK} />
          <rect x="14" y="45" width="14" height="4.6" rx="2.3" fill="#10B981" stroke={INK} strokeWidth="1.5" />
          <g transform="rotate(14 45 40)">
            <rect x="30" y="30" width="26" height="18" rx="3.2" fill="#F59E0B" stroke={INK} strokeWidth="2" />
            <rect x="34" y="34.5" width="7.5" height="6" rx="1.2" fill="#FCD34D" stroke={INK} strokeWidth="1.4" />
            <path d="M45 36H52M45 40.5H50" stroke={INK} strokeWidth="1.8" />
            <path d="M34 45H52" stroke="#FFFFFF" strokeWidth="1.8" />
          </g>
          <circle cx="51" cy="14" r="9" fill="#10B981" stroke={INK} strokeWidth="2" />
          <path d="M46.6 14.2L49.8 17.4L55.6 10.8" stroke="#FFFFFF" strokeWidth="2.6" />
        </svg>
      );

    /* IoT Automation — smart buildings + Wi-Fi signal + sensor chip badge */
    case "iot-automation":
      return (
        <svg {...common}>
          <path d="M28 13C32.5 8 43.5 8 48 13" stroke="#3B9AF2" strokeWidth="2.6" />
          <path d="M31.5 17.5C34.5 14.2 41.5 14.2 44.5 17.5" stroke="#3B9AF2" strokeWidth="2.6" />
          <circle cx="38" cy="21.5" r="2.4" fill="#F59E0B" stroke={INK} strokeWidth="1.6" />
          <rect x="8" y="24" width="26" height="34" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="8" y="24" width="26" height="7" rx="3" fill="#3B9AF2" stroke={INK} strokeWidth="2" />
          <rect x="12.5" y="35" width="6" height="6" rx="1.2" fill="#FCD34D" stroke={INK} strokeWidth="1.4" />
          <rect x="23.5" y="35" width="6" height="6" rx="1.2" fill="#BFE0FB" stroke={INK} strokeWidth="1.4" />
          <rect x="12.5" y="44" width="6" height="6" rx="1.2" fill="#BFE0FB" stroke={INK} strokeWidth="1.4" />
          <rect x="23.5" y="44" width="6" height="6" rx="1.2" fill="#FCD34D" stroke={INK} strokeWidth="1.4" />
          <rect x="17" y="51.5" width="8" height="6.5" rx="1" fill={INK} />
          <rect x="34" y="36" width="14" height="22" rx="2.5" fill="#10B981" stroke={INK} strokeWidth="2" />
          <rect x="37.5" y="40" width="3.2" height="3.2" rx="0.8" fill="#FFFFFF" />
          <rect x="42" y="40" width="3.2" height="3.2" rx="0.8" fill="#FFFFFF" />
          <rect x="37.5" y="46" width="3.2" height="3.2" rx="0.8" fill="#FFFFFF" />
          <rect x="42" y="46" width="3.2" height="3.2" rx="0.8" fill="#FFFFFF" />
          <circle cx="51" cy="44" r="10" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="46" y="39" width="10" height="10" rx="2.2" fill="#8B5CF6" stroke={INK} strokeWidth="1.7" />
          <rect x="49" y="42" width="4" height="4" rx="0.8" fill="#FFFFFF" />
          <path d="M48.2 36.4V39M53.8 36.4V39M48.2 49V51.6M53.8 49V51.6M43.4 41.8H46M43.4 47.2H46M56 41.8H58.6M56 47.2H58.6" stroke={INK} strokeWidth="1.5" />
        </svg>
      );

    /* Enterprise Network Infrastructure — analytics & structured topology board */
    case "network-infrastructure":
    default:
      return (
        <svg {...common}>
          <rect x="5" y="11" width="38" height="28" rx="3.2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <path d="M24 39V52M15 52H33" stroke={INK} strokeWidth="2.2" />
          <rect x="10" y="26" width="5.5" height="8" rx="1" fill="#3B9AF2" stroke={INK} strokeWidth="1.4" />
          <rect x="18" y="20" width="5.5" height="14" rx="1" fill="#10B981" stroke={INK} strokeWidth="1.4" />
          <rect x="26" y="15.5" width="5.5" height="18.5" rx="1" fill="#F59E0B" stroke={INK} strokeWidth="1.4" />
          <circle cx="37" cy="21" r="4.5" fill="#BFE0FB" stroke={INK} strokeWidth="1.5" />
          <path d="M37 21V16.5A4.5 4.5 0 0 1 41.5 21Z" fill="#EF4444" stroke={INK} strokeWidth="1.2" />
          <circle cx="53" cy="22" r="5.2" fill="#FDBA74" stroke={INK} strokeWidth="2" />
          <path d="M47.6 21C48 15.5 58 15.5 58.4 21C56.4 19.4 49.6 19.4 47.6 21Z" fill={INK} />
          <path d="M44 54C44 42 47.5 34.5 53 34.5S62 42 62 54Z" fill="#3B9AF2" stroke={INK} strokeWidth="2" />
          <path d="M53 35L51.4 41L53 46L54.6 41Z" fill="#EF4444" stroke={INK} strokeWidth="1.2" />
          <path d="M46.5 42L40.5 33.5" stroke={INK} strokeWidth="5" />
          <path d="M46.5 42L40.5 33.5" stroke="#3B9AF2" strokeWidth="2.2" />
          <circle cx="57" cy="9" r="4.4" fill="#FCD34D" stroke={INK} strokeWidth="1.7" />
          <path d="M55.3 13.8H58.7" stroke={INK} strokeWidth="1.6" />
        </svg>
      );
  }
}
