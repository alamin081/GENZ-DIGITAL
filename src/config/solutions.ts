import type { ServiceIconName, ServiceSlug } from "@/types";

export interface CoreSolutionShowcaseItem {
  readonly number: string;
  readonly id: string;
  readonly divisionSlug: ServiceSlug;
  readonly title: string;
  readonly shortTitle: string;
  readonly summary: string;
  readonly focus: string;
  readonly href: string;
  readonly icon: ServiceIconName;
  readonly image: {
    readonly src: string;
    readonly alt: string;
  };
  readonly highlights: readonly string[];
}

/**
 * Centralized 6 Core Solutions Registry
 * -------------------------------------
 * Single source of truth for GENZ DIGITAL's six core technology solutions
 * across Homepage, Services Hub, Navigation, and visual storytelling blocks.
 */
export const coreSolutionsConfig: readonly CoreSolutionShowcaseItem[] = [
  {
    number: "01",
    id: "software-engineering",
    divisionSlug: "software-engineering",
    title: "Software Engineering",
    shortTitle: "Software Engineering",
    summary:
      "Custom ERP, CRM, SaaS platforms, mobile apps, and API ecosystems engineered for enterprise reliability and scale.",
    focus: "Web, Mobile & Enterprise Platforms",
    href: "/services/software-engineering",
    icon: "code-2",
    image: {
      src: "/images/solutions/solution-software-engineering.webp",
      alt: "Enterprise ERP, SaaS, and mobile business dashboard engineered by GENZ DIGITAL",
    },
    highlights: ["Custom Software", "Web & Mobile Apps", "API Integration"],
  },
  {
    number: "02",
    id: "ai-intelligent-automation",
    divisionSlug: "ai-intelligent-automation",
    title: "Artificial Intelligence & Intelligent Automation",
    shortTitle: "AI & Automation",
    summary:
      "Applied AI pipelines, OCR document extraction, computer vision, and video analytics with human-in-the-loop controls.",
    focus: "Applied AI & Process Automation",
    href: "/services/ai-intelligent-automation",
    icon: "brain-circuit",
    image: {
      src: "/images/solutions/solution-ai-automation.webp",
      alt: "Applied AI workflow automation and neural data pipeline visualization",
    },
    highlights: ["AI Automation", "Computer Vision", "Video Analytics"],
  },
  {
    number: "03",
    id: "it-infrastructure-networking",
    divisionSlug: "it-infrastructure-networking",
    title: "IT Infrastructure & Networking",
    shortTitle: "IT & Networking",
    summary:
      "Structured Cat6A and fiber-optic backbones, managed L2/L3 switching, enterprise Wi-Fi, VLAN isolation, and NOC monitoring.",
    focus: "Enterprise Connectivity & Networks",
    href: "/services/it-infrastructure-networking",
    icon: "network",
    image: {
      src: "/images/solutions/solution-it-networking.webp",
      alt: "Managed Layer-3 enterprise network switches, Cat6A patch panels, and fiber optics",
    },
    highlights: ["Structured Cabling", "L2/L3 Fiber Core", "NOC Monitoring"],
  },
  {
    number: "04",
    id: "data-center-infrastructure",
    divisionSlug: "data-center-infrastructure",
    title: "Data Center & Infrastructure Solutions",
    shortTitle: "Data Center Solutions",
    summary:
      "High-availability server rooms, precision rack cooling and UPS power, virtualization clusters, SAN/NAS storage, and hybrid cloud.",
    focus: "Core Compute, Storage & Cloud",
    href: "/services/data-center-infrastructure",
    icon: "server",
    image: {
      src: "/images/solutions/solution-data-center.webp",
      alt: "Modern high-availability enterprise data center server aisle and precision racks",
    },
    highlights: ["Server Room Builds", "SAN/NAS & HA", "Hybrid Cloud"],
  },
  {
    number: "05",
    id: "physical-security-surveillance",
    divisionSlug: "physical-security-surveillance",
    title: "Physical Security & Surveillance",
    shortTitle: "Physical Security",
    summary:
      "ONVIF IP CCTV networks, multi-screen VMS control rooms, ANPR gate integration, and biometric/RFID access control systems.",
    focus: "CCTV, VMS & Access Control",
    href: "/services/physical-security-surveillance",
    icon: "shield-alert",
    image: {
      src: "/images/solutions/solution-physical-security.webp",
      alt: "Enterprise security operations control room with IP CCTV video wall and biometric gates",
    },
    highlights: ["Customized CCTV", "Biometric Access", "Control Rooms"],
  },
  {
    number: "06",
    id: "iot-smart-automation",
    divisionSlug: "iot-smart-automation",
    title: "IoT & Smart Systems",
    shortTitle: "IoT & Smart Systems",
    summary:
      "Industrial Modbus/MQTT telemetry, smart building BMS controls, electrical sub-metering, and real-time environmental dashboards.",
    focus: "Industrial IoT & Smart Buildings",
    href: "/services/iot-smart-automation",
    icon: "cpu",
    image: {
      src: "/images/solutions/solution-iot-smart-systems.webp",
      alt: "Industrial IoT edge gateway and smart building energy telemetry hardware",
    },
    highlights: ["Industrial IoT", "Smart BMS", "Edge Telemetry"],
  },
] as const;

export const featuredSolutionsConfig = coreSolutionsConfig;
export type FeaturedSolutionItem = CoreSolutionShowcaseItem;
