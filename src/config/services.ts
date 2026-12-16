import type { ServiceDefinition, ServiceSlug } from "@/types";

export const servicePillars = [
  {
    id: "digital-intelligence",
    title: "Digital & Intelligent Systems",
    description:
      "Custom software, applied AI, and strategic IT consultancy.",
  },
  {
    id: "infrastructure-security",
    title: "Infrastructure, Edge & Security",
    description:
      "Data centers, intelligent surveillance, access control, and industrial IoT.",
  },
] as const;

export const servicesConfig: readonly ServiceDefinition[] = [
  {
    order: 1,
    slug: "software-engineering",
    pillar: "digital-intelligence",
    title: "Software Engineering",
    shortTitle: "Software Engineering",
    category: "Digital Platforms",
    icon: "code-2",
    summary:
      "Custom enterprise web, mobile, and distributed cloud systems engineered for high availability, maintainability, and measurable business scale.",
    subServices: [
      {
        title: "Custom Software Development",
        slug: "custom-software-development",
        href: "/services#service-custom-software-development",
      },
      {
        title: "Web Development",
        slug: "web-development",
        href: "/services#service-web-development",
      },
      {
        title: "Mobile App Development",
        slug: "mobile-app-development",
        href: "/services#service-mobile-app-development",
      },
      {
        title: "Enterprise Software Solutions",
        slug: "enterprise-software-solutions",
        href: "/services#service-enterprise-software-solutions",
      },
      {
        title: "API & System Integration",
        slug: "api-system-integration",
        href: "/services#service-api-system-integration",
      },
    ],
    keywords: [
      "enterprise software engineering",
      "custom web applications",
      "cloud native architecture",
    ],
  },
  {
    order: 2,
    slug: "ai-intelligent-automation",
    pillar: "digital-intelligence",
    title: "AI & Intelligent Automation",
    shortTitle: "AI & Intelligent Automation",
    category: "Applied Intelligence",
    icon: "brain-circuit",
    summary:
      "Production AI workflows, computer vision, predictive analytics, and intelligent process automation tailored to operational realities.",
    subServices: [
      {
        title: "AI Solutions",
        slug: "ai-solutions",
        href: "/services#service-ai-solutions",
      },
      {
        title: "AI Automation",
        slug: "ai-automation",
        href: "/services#service-ai-automation",
      },
      {
        title: "Computer Vision",
        slug: "computer-vision",
        href: "/services#service-computer-vision",
      },
      {
        title: "Video Analytics",
        slug: "intelligent-video-analytics",
        href: "/services#service-intelligent-video-analytics",
      },
      {
        title: "Business Intelligence",
        slug: "business-intelligence",
        href: "/services#service-business-intelligence",
      },
    ],
    keywords: [
      "AI and intelligent automation Bangladesh",
      "enterprise workflow automation",
      "computer vision systems",
    ],
  },
  {
    order: 3,
    slug: "it-infrastructure-data-center",
    pillar: "infrastructure-security",
    title: "IT Infrastructure & Data Center",
    shortTitle: "IT Infrastructure & Data Center",
    category: "Core Infrastructure",
    icon: "server",
    summary:
      "End-to-end data center design, structured networking, virtualization, high-availability server architecture, and resilient power and cooling integration.",
    subServices: [
      {
        title: "IT Infrastructure",
        slug: "it-infrastructure-solutions",
        href: "/services#service-it-infrastructure-solutions",
      },
      {
        title: "Data Center Solutions",
        slug: "data-center-design-implementation",
        href: "/services#service-data-center-design-implementation",
      },
      {
        title: "Server & Storage Solutions",
        slug: "server-storage-solutions",
        href: "/services#service-server-storage-solutions",
      },
      {
        title: "Network Infrastructure",
        slug: "network-infrastructure",
        href: "/services#service-network-infrastructure",
      },
      {
        title: "Cloud Infrastructure",
        slug: "cloud-infrastructure",
        href: "/services#service-cloud-infrastructure",
      },
      {
        title: "IT Consultancy",
        slug: "it-consultancy",
        href: "/services#service-it-consultancy",
      },
    ],
    keywords: [
      "data center solutions Bangladesh",
      "enterprise network engineering",
      "IT infrastructure modernization",
    ],
  },
  {
    order: 4,
    slug: "physical-security-surveillance",
    pillar: "infrastructure-security",
    title: "Physical Security & Intelligent Surveillance",
    shortTitle: "Physical Security & Intelligent Surveillance",
    category: "Smart Security",
    icon: "shield-alert",
    summary:
      "AI-assisted IP video surveillance, access control, perimeter protection, and centralized command-center integration for mission-critical facilities.",
    subServices: [
      {
        title: "CCTV Camera Solutions",
        slug: "cctv-camera-solutions",
        href: "/services#service-cctv-camera-solutions",
      },
      {
        title: "Customized CCTV Solutions",
        slug: "customized-cctv-solutions",
        href: "/services#service-customized-cctv-solutions",
      },
      {
        title: "Access Control Systems",
        slug: "access-control-systems",
        href: "/services#service-access-control-systems",
      },
      {
        title: "Biometric Access Control",
        slug: "biometric-access-control",
        href: "/services#service-biometric-access-control",
      },
      {
        title: "Integrated Security Management",
        slug: "integrated-security-management",
        href: "/services#service-integrated-security-management",
      },
    ],
    keywords: [
      "intelligent video surveillance",
      "enterprise access control",
      "physical security integration",
    ],
  },
  {
    order: 5,
    slug: "iot-smart-automation",
    pillar: "infrastructure-security",
    title: "IoT & Smart Automation",
    shortTitle: "IoT & Smart Automation",
    category: "Connected Systems",
    icon: "cpu",
    summary:
      "Industrial telemetry, smart building management, energy monitoring, and edge-to-cloud sensor networks built for real-time visibility and control.",
    subServices: [
      {
        title: "IoT Solutions",
        slug: "iot-solutions",
        href: "/services#service-iot-solutions",
      },
      {
        title: "Industrial IoT",
        slug: "industrial-iot",
        href: "/services#service-industrial-iot",
      },
      {
        title: "Smart Automation",
        slug: "smart-building-automation",
        href: "/services#service-smart-building-automation",
      },
      {
        title: "Smart Monitoring Systems",
        slug: "smart-monitoring-systems",
        href: "/services#service-smart-monitoring-systems",
      },
      {
        title: "Hardware & Software Integration",
        slug: "hardware-software-integration",
        href: "/services#service-hardware-software-integration",
      },
    ],
    keywords: [
      "industrial IoT Bangladesh",
      "smart building automation",
      "real-time telemetry systems",
    ],
  },
] as const;

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return servicesConfig.find((service) => service.slug === slug);
}

export function getAllServiceSlugs(): readonly ServiceSlug[] {
  return servicesConfig.map((service) => service.slug);
}
