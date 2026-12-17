import type { ServiceSlug } from "@/types";

interface DivisionPremiumIconProps {
  readonly slug: ServiceSlug;
  readonly className?: string;
  readonly monochrome?: boolean;
}

const NAVY = "#0F2547";
const BRAND = "#3B9AF2";
const BRAND_DEEP = "#1668B8";
const BRAND_TINT = "#DBEAFE";

/**
 * Bespoke enterprise SVG iconography for GENZ DIGITAL's six core engineering
 * divisions. Supports both brand-coloured mode (homepage capabilities) and
 * crisp monochrome mode (navigation mega menu).
 */
export function DivisionPremiumIcon({
  slug,
  className = "size-7",
  monochrome = false,
}: DivisionPremiumIconProps) {
  const ink = monochrome ? "#111827" : NAVY;
  const primary = monochrome ? "#111827" : BRAND;
  const deep = monochrome ? "#111827" : BRAND_DEEP;
  const tint = monochrome ? "none" : BRAND_TINT;
  const surface = monochrome ? "none" : "#FFFFFF";
  const sw = monochrome ? "1.75" : "2.15";
  const swAccent = monochrome ? "1.8" : "2.2";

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
            fill={surface}
            stroke={ink}
            strokeWidth={sw}
          />
          {!monochrome ? (
            <path d="M3.75 5.25H24.25V9.75H3.75V5.25Z" fill={tint} />
          ) : null}
          <path d="M3 9.75H25" stroke={ink} strokeWidth={sw} />
          <circle cx="6.75" cy="7.2" r="1.05" fill={primary} />
          <circle cx="10.1" cy="7.2" r="1.05" fill={deep} />
          <path
            d="M10.75 13.8L7.75 16.8L10.75 19.8"
            stroke={primary}
            strokeWidth={swAccent}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.25 13.8L20.25 16.8L17.25 19.8"
            stroke={primary}
            strokeWidth={swAccent}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.15 13.1L12.85 20.5"
            stroke={deep}
            strokeWidth={sw}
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
            fill={tint}
            stroke={primary}
            strokeWidth={swAccent}
            strokeLinejoin="round"
          />
          <path
            d="M21.5 18.1L22.55 20.95L25.4 22L22.55 23.05L21.5 25.9L20.45 23.05L17.6 22L20.45 20.95L21.5 18.1Z"
            fill={deep}
          />
          <circle
            cx="6.4"
            cy="6.4"
            r="1.8"
            fill={surface}
            stroke={ink}
            strokeWidth={sw}
          />
        </svg>
      );

    case "it-infrastructure-networking":
      return (
        <svg
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect
            x="10.25"
            y="3.5"
            width="7.5"
            height="5.5"
            rx="1.75"
            fill={tint}
            stroke={ink}
            strokeWidth={sw}
          />
          <rect
            x="3.25"
            y="18.75"
            width="7.5"
            height="5.5"
            rx="1.75"
            fill={surface}
            stroke={ink}
            strokeWidth={sw}
          />
          <rect
            x="17.25"
            y="18.75"
            width="7.5"
            height="5.5"
            rx="1.75"
            fill={surface}
            stroke={ink}
            strokeWidth={sw}
          />
          <path
            d="M14 9V14M7 18.75V14H21V18.75"
            stroke={primary}
            strokeWidth={swAccent}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="14" r="1.65" fill={deep} />
        </svg>
      );

    case "data-center-infrastructure":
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
            fill={tint}
            stroke={ink}
            strokeWidth={sw}
          />
          <rect
            x="3.75"
            y="14.25"
            width="20.5"
            height="7.75"
            rx="2.25"
            fill={surface}
            stroke={ink}
            strokeWidth={sw}
          />
          <circle cx="8" cy="7.65" r="1.35" fill={primary} />
          <path
            d="M12.25 7.65H20.25"
            stroke={deep}
            strokeWidth={sw}
            strokeLinecap="round"
          />
          <circle cx="8" cy="18.15" r="1.35" fill={primary} />
          <path
            d="M12.25 18.15H20.25"
            stroke={deep}
            strokeWidth={sw}
            strokeLinecap="round"
          />
          <path
            d="M14 22V25.25M9.25 25.25H18.75"
            stroke={primary}
            strokeWidth={sw}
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
            fill={tint}
            stroke={ink}
            strokeWidth={swAccent}
            strokeLinejoin="round"
          />
          <circle
            cx="14"
            cy="13.5"
            r="3.5"
            fill={surface}
            stroke={primary}
            strokeWidth={swAccent}
          />
          <circle cx="14" cy="13.5" r="1.35" fill={deep} />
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
            fill={tint}
            stroke={ink}
            strokeWidth={sw}
          />
          <rect
            x="11.5"
            y="11.5"
            width="5"
            height="5"
            rx="1.25"
            fill={monochrome ? "none" : primary}
            stroke={deep}
            strokeWidth={monochrome ? "1.65" : "1.2"}
          />
          <path
            d="M11.5 3.75V8.25M16.5 3.75V8.25M11.5 19.75V24.25M16.5 19.75V24.25M3.75 11.5H8.25M3.75 16.5H8.25M19.75 11.5H24.25M19.75 16.5H24.25"
            stroke={deep}
            strokeWidth={sw}
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
