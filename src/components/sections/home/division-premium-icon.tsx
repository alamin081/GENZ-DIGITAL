import type { ServiceSlug } from "@/types";

interface DivisionPremiumIconProps {
  readonly slug: ServiceSlug;
  readonly className?: string;
}

const NAVY = "#0F2547";
const BRAND = "#3B9AF2";
const BRAND_DEEP = "#1668B8";
const BRAND_TINT = "#DBEAFE";

/**
 * Bespoke brand-coloured enterprise SVG iconography for GENZ DIGITAL's five
 * core engineering divisions. Pure Server Component, zero external assets,
 * weighted geometric strokes in deep navy (#0F2547) and brand blue (#3B9AF2).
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
            x="2.75"
            y="4.25"
            width="22.5"
            height="19.5"
            rx="3.75"
            fill="#FFFFFF"
            stroke={NAVY}
            strokeWidth="2.15"
          />
          <path
            d="M3.75 5.25H24.25V9.75H3.75V5.25Z"
            fill={BRAND_TINT}
          />
          <path d="M3 9.75H25" stroke={NAVY} strokeWidth="2.05" />
          <circle cx="6.75" cy="7.2" r="1.15" fill={BRAND} />
          <circle cx="10.1" cy="7.2" r="1.15" fill={BRAND_DEEP} />
          <path
            d="M10.75 13.8L7.75 16.8L10.75 19.8"
            stroke={BRAND}
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.25 13.8L20.25 16.8L17.25 19.8"
            stroke={BRAND}
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.15 13.1L12.85 20.5"
            stroke={BRAND_DEEP}
            strokeWidth="2.1"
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
            d="M14 3.25L16.55 10.45L23.75 13L16.55 15.55L14 22.75L11.45 15.55L4.25 13L11.45 10.45L14 3.25Z"
            fill={BRAND_TINT}
            stroke={BRAND}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M21.5 18.1L22.55 20.95L25.4 22L22.55 23.05L21.5 25.9L20.45 23.05L17.6 22L20.45 20.95L21.5 18.1Z"
            fill={BRAND_DEEP}
          />
          <circle
            cx="6.4"
            cy="6.4"
            r="1.9"
            fill="#FFFFFF"
            stroke={NAVY}
            strokeWidth="2.05"
          />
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
            x="3.75"
            y="3.75"
            width="20.5"
            height="7.75"
            rx="2.25"
            fill={BRAND_TINT}
            stroke={NAVY}
            strokeWidth="2.15"
          />
          <rect
            x="3.75"
            y="14.25"
            width="20.5"
            height="7.75"
            rx="2.25"
            fill="#FFFFFF"
            stroke={NAVY}
            strokeWidth="2.15"
          />
          <circle cx="8" cy="7.65" r="1.45" fill={BRAND} />
          <path
            d="M12.25 7.65H20.25"
            stroke={BRAND_DEEP}
            strokeWidth="2.15"
            strokeLinecap="round"
          />
          <circle cx="8" cy="18.15" r="1.45" fill={BRAND} />
          <path
            d="M12.25 18.15H20.25"
            stroke={BRAND_DEEP}
            strokeWidth="2.15"
            strokeLinecap="round"
          />
          <path
            d="M14 22V25.25M9.25 25.25H18.75"
            stroke={BRAND}
            strokeWidth="2.15"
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
            d="M14 3.25L22.75 6.65V13.4C22.75 18.95 19 23.15 14 25C9 23.15 5.25 18.95 5.25 13.4V6.65L14 3.25Z"
            fill={BRAND_TINT}
            stroke={NAVY}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle
            cx="14"
            cy="13.5"
            r="3.6"
            fill="#FFFFFF"
            stroke={BRAND}
            strokeWidth="2.2"
          />
          <circle cx="14" cy="13.5" r="1.45" fill={BRAND_DEEP} />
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
            x="8.25"
            y="8.25"
            width="11.5"
            height="11.5"
            rx="2.75"
            fill={BRAND_TINT}
            stroke={NAVY}
            strokeWidth="2.15"
          />
          <rect
            x="11.5"
            y="11.5"
            width="5"
            height="5"
            rx="1.25"
            fill={BRAND}
            stroke={BRAND_DEEP}
            strokeWidth="1.2"
          />
          <path
            d="M11.5 3.75V8.25M16.5 3.75V8.25M11.5 19.75V24.25M16.5 19.75V24.25M3.75 11.5H8.25M3.75 16.5H8.25M19.75 11.5H24.25M19.75 16.5H24.25"
            stroke={BRAND_DEEP}
            strokeWidth="2.15"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
