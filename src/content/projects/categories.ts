import type { PortfolioCategory } from "@/types";

export const portfolioCategories: readonly PortfolioCategory[] = [
  {
    slug: "software-engineering",
    label: "Software Engineering",
    shortLabel: "Software",
    description:
      "Custom enterprise software, operational workflow platforms, and system integration architectures.",
    divisionSlug: "software-engineering",
  },
  {
    slug: "web-development",
    label: "Web Development",
    shortLabel: "Web",
    description:
      "High-performance corporate web platforms, B2B commerce portals, and modern Next.js applications.",
    divisionSlug: "software-engineering",
  },
  {
    slug: "ai-automation",
    label: "AI & Automation",
    shortLabel: "AI & Automation",
    description:
      "Document extraction pipelines, intelligent workflow automation, and human-in-the-loop AI tools.",
    divisionSlug: "ai-intelligent-automation",
  },
  {
    slug: "computer-vision",
    label: "Computer Vision",
    shortLabel: "Computer Vision",
    description:
      "Pilot-validated visual inspection stations, object detection, and local edge inference systems.",
    divisionSlug: "ai-intelligent-automation",
  },
  {
    slug: "video-analytics",
    label: "Video Analytics",
    shortLabel: "Video Analytics",
    description:
      "People counting, occupancy tracking, queue visibility, and configurable camera event analytics.",
    divisionSlug: "ai-intelligent-automation",
  },
  {
    slug: "it-infrastructure",
    label: "IT Infrastructure",
    shortLabel: "IT Infrastructure",
    description:
      "Multi-site enterprise networking, structured cabling, fiber backbones, and hybrid IT systems.",
    divisionSlug: "it-infrastructure-data-center",
  },
  {
    slug: "data-center",
    label: "Data Center",
    shortLabel: "Data Center",
    description:
      "On-premise server rooms, redundant compute/storage racks, power/cooling coordination, and DC monitoring.",
    divisionSlug: "it-infrastructure-data-center",
  },
  {
    slug: "cctv-surveillance",
    label: "CCTV & Surveillance",
    shortLabel: "CCTV",
    description:
      "ONVIF IP surveillance, NVR/VMS architectures, multi-site monitoring, and ergonomic control rooms.",
    divisionSlug: "physical-security-surveillance",
  },
  {
    slug: "access-control",
    label: "Access Control",
    shortLabel: "Access Control",
    description:
      "Zoned electronic door locks, RFID and biometric terminals, turnstiles, and auditable entry governance.",
    divisionSlug: "physical-security-surveillance",
  },
  {
    slug: "iot-smart-automation",
    label: "IoT & Smart Automation",
    shortLabel: "IoT & Smart",
    description:
      "Industrial telemetry, smart building BMS integration, electrical sub-metering, and live sensor dashboards.",
    divisionSlug: "iot-smart-automation",
  },
  {
    slug: "cybersecurity",
    label: "Cybersecurity",
    shortLabel: "Cybersecurity",
    description:
      "Network segmentation, infrastructure hardening, security architecture reviews, and centralized log visibility.",
    divisionSlug: "cybersecurity-it-consultancy",
  },
] as const;
