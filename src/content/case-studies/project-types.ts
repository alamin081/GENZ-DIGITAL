import type { CaseStudyProjectType } from "@/types";

export const caseStudyProjectTypes: readonly CaseStudyProjectType[] = [
  {
    slug: "custom-business-software",
    label: "Custom Business Software",
    shortLabel: "Business Software",
    description:
      "Multi-department operational portals, workflow automation, and ERP integration architectures.",
    divisionSlug: "software-engineering",
  },
  {
    slug: "ai-powered-automation",
    label: "AI-Powered Automation",
    shortLabel: "AI Automation",
    description:
      "OCR document extraction, deterministic validation, and human-in-the-loop approval pipelines.",
    divisionSlug: "ai-intelligent-automation",
  },
  {
    slug: "data-center-implementation",
    label: "Data Center Implementation",
    shortLabel: "Data Center",
    description:
      "On-premise server rooms, redundant compute and storage racks, power/cooling coordination, and telemetry.",
    divisionSlug: "it-infrastructure-data-center",
  },
  {
    slug: "enterprise-network-infrastructure",
    label: "Enterprise Network Infrastructure",
    shortLabel: "Enterprise Network",
    description:
      "Multi-building optical fiber backbones, structured Cat6A cabling, enterprise Wi-Fi, and VLAN security.",
    divisionSlug: "it-infrastructure-data-center",
  },
  {
    slug: "customized-cctv-integration",
    label: "Customized CCTV Integration",
    shortLabel: "Customized CCTV",
    description:
      "Multi-shed ONVIF surveillance, RAID retention storage, control rooms, and operational software bookmarking.",
    divisionSlug: "physical-security-surveillance",
  },
  {
    slug: "intelligent-video-analytics",
    label: "Intelligent Video Analytics",
    shortLabel: "Video Analytics",
    description:
      "Privacy-conscious edge footfall counting, occupancy monitoring, and checkout queue analytics.",
    divisionSlug: "ai-intelligent-automation",
  },
  {
    slug: "access-control-implementation",
    label: "Access Control Implementation",
    shortLabel: "Access Control",
    description:
      "Zoned electronic locks, encrypted RFID/biometric terminals, fire-panel fail-safe interlocks, and HR sync.",
    divisionSlug: "physical-security-surveillance",
  },
  {
    slug: "iot-monitoring-systems",
    label: "IoT Monitoring Systems",
    shortLabel: "IoT Monitoring",
    description:
      "Open-protocol Modbus/BACnet/MQTT telemetry for electrical energy sub-metering and facility health.",
    divisionSlug: "iot-smart-automation",
  },
] as const;
