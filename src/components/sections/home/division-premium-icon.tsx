import type { ServiceSlug } from "@/types";

interface DivisionPremiumIconProps {
  readonly slug: ServiceSlug;
  readonly className?: string;
}

/**
 * Bespoke monochrome enterprise SVG iconography for GENZ DIGITAL's five core
 * engineering divisions. Pure Server Component, zero external dependencies,
 * crisp geometric strokes in #111827 with subtle neutral depth.
 */
export function DivisionPremiumIcon({
  slug,
  className = "size-7",
}: DivisionPremiumIconProps) {
  switch (slug) {
    case "software-engineering":
      return (
        <svg
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect
            x="3"
            y="4.5"
            width="22"
            height="19"
            rx="3.5"
            stroke="#111827"
            strokeWidth="1.6"
          />
          <path d="M3.5 9.5H24.5" stroke="#111827" strokeWidth="1.5" />
          <circle cx="6.75" cy="7" r="0.9" fill="#111827" />
          <circle cx="9.75" cy="7" r="0.9" fill="#111827" opacity="0.45" />
          <path
            d="M11 14L8.25 16.75L11 19.5"
            stroke="#111827"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 14L19.75 16.75L17 19.5"
            stroke="#111827"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 13.25L13 20.25"
            stroke="#111827"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "ai-intelligent-automation":
      return (
        <svg
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M14 3.5L16.35 10.65L23.5 13L16.35 15.35L14 22.5L11.65 15.35L4.5 13L11.65 10.65L14 3.5Z"
            fill="#111827"
            fillOpacity="0.06"
            stroke="#111827"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M21.5 18.5L22.4 21.1L25 22L22.4 22.9L21.5 25.5L20.6 22.9L18 22L20.6 21.1L21.5 18.5Z"
            fill="#111827"
          />
          <circle cx="6.5" cy="6.5" r="1.5" stroke="#111827" strokeWidth="1.4" />
        </svg>
      );

    case "it-infrastructure-data-center":
      return (
        <svg
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect
            x="4"
            y="4"
            width="20"
            height="7.5"
            rx="2"
            fill="#111827"
            fillOpacity="0.05"
            stroke="#111827"
            strokeWidth="1.6"
          />
          <rect
            x="4"
            y="14.5"
            width="20"
            height="7.5"
            rx="2"
            stroke="#111827"
            strokeWidth="1.6"
          />
          <circle cx="8" cy="7.75" r="1.15" fill="#111827" />
          <path
            d="M12 7.75H20"
            stroke="#111827"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="8" cy="18.25" r="1.15" fill="#111827" />
          <path
            d="M12 18.25H20"
            stroke="#111827"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M14 22V25M9.5 25H18.5"
            stroke="#111827"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "physical-security-surveillance":
      return (
        <svg
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M14 3.5L22.5 6.8V13.4C22.5 18.8 18.85 22.9 14 24.75C9.15 22.9 5.5 18.8 5.5 13.4V6.8L14 3.5Z"
            fill="#111827"
            fillOpacity="0.05"
            stroke="#111827"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="13.5" r="3.25" stroke="#111827" strokeWidth="1.6" />
          <circle cx="14" cy="13.5" r="1.15" fill="#111827" />
        </svg>
      );

    case "iot-smart-automation":
      return (
        <svg
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect
            x="8.5"
            y="8.5"
            width="11"
            height="11"
            rx="2.5"
            fill="#111827"
            fillOpacity="0.06"
            stroke="#111827"
            strokeWidth="1.6"
          />
          <rect
            x="11.75"
            y="11.75"
            width="4.5"
            height="4.5"
            rx="1"
            fill="#111827"
          />
          <path
            d="M11.5 4.5V8.5M16.5 4.5V8.5M11.5 19.5V23.5M16.5 19.5V23.5M4.5 11.5H8.5M4.5 16.5H8.5M19.5 11.5H23.5M19.5 16.5H23.5"
            stroke="#111827"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
