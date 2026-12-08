import type { ServiceDefinition, ServiceSlug } from "@/types";

export const servicePillars = [
  {
    id: "digital-intelligence",
    title: "Digital & Intelligent Systems",
    description:
      "Custom software, applied AI, and strategic cybersecurity advisory.",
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
        href: "/services/software-development",
      },
      {
        title: "Web Development",
        slug: "web-development",
        href: "/services/web-development",
      },
      {
        title: "Mobile App Development",
        slug: "mobile-app-development",
        href: "/services/mobile-app-development",
      },
      {
        title: "Enterprise Software Solutions",
        slug: "enterprise-software-solutions",
        href: "/services/software-engineering/enterprise-software-solutions",
      },
      {
        title: "API & System Integration",
        slug: "api-system-integration",
        href: "/services/software-engineering/api-system-integration",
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
        href: "/services/ai-solutions",
      },
      {
        title: "AI Automation",
        slug: "ai-automation",
        href: "/services/ai-automation",
      },
      {
        title: "Computer Vision",
        slug: "computer-vision",
        href: "/services/computer-vision",
      },
      {
        title: "Video Analytics",
        slug: "intelligent-video-analytics",
        href: "/services/video-analytics",
      },
      {
        title: "Business Intelligence",
        slug: "business-intelligence",
        href: "/services/ai-intelligent-automation/business-intelligence",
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
        href: "/services/it-infrastructure",
      },
      {
        title: "Data Center Solutions",
        slug: "data-center-design-implementation",
        href: "/services/data-center-solutions",
      },
      {
        title: "Server & Storage Solutions",
        slug: "server-storage-solutions",
        href: "/services/it-infrastructure-data-center/server-storage-solutions",
      },
      {
        title: "Network Infrastructure",
        slug: "network-infrastructure",
        href: "/services/network-infrastructure",
      },
      {
        title: "Cloud Infrastructure",
        slug: "cloud-infrastructure",
        href: "/services/cloud-infrastructure",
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
        href: "/services/cctv-solutions",
      },
      {
        title: "Customized CCTV Solutions",
        slug: "customized-cctv-solutions",
        href: "/services/custom-cctv-solutions",
      },
      {
        title: "Access Control Systems",
        slug: "access-control-systems",
        href: "/services/access-control-systems",
      },
      {
        title: "Biometric Access Control",
        slug: "biometric-access-control",
        href: "/services/biometric-access-control",
      },
      {
        title: "Integrated Security Management",
        slug: "integrated-security-management",
        href: "/services/physical-security-surveillance/integrated-security-management",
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
        href: "/services/iot-solutions",
      },
      {
        title: "Industrial IoT",
        slug: "industrial-iot",
        href: "/services/iot-smart-automation/industrial-iot",
      },
      {
        title: "Smart Automation",
        slug: "smart-building-automation",
        href: "/services/smart-automation",
      },
      {
        title: "Smart Monitoring Systems",
        slug: "smart-monitoring-systems",
        href: "/services/iot-smart-automation/smart-monitoring-systems",
      },
      {
        title: "Hardware & Software Integration",
        slug: "hardware-software-integration",
        href: "/services/iot-smart-automation/hardware-software-integration",
      },
    ],
    keywords: [
      "industrial IoT Bangladesh",
      "smart building automation",
      "real-time telemetry systems",
    ],
  },
  {
    order: 6,
    slug: "cybersecurity-it-consultancy",
    pillar: "digital-intelligence",
    title: "Cybersecurity & IT Consultancy",
    shortTitle: "Cybersecurity & IT Consultancy",
    category: "Advisory & Assurance",
    icon: "lock",
    summary:
      "Security architecture reviews, compliance readiness, vulnerability assessments, and strategic IT advisory to protect critical enterprise assets.",
    subServices: [
      {
        title: "Cybersecurity",
        slug: "cybersecurity-solutions",
        href: "/services/cybersecurity",
      },
      {
        title: "Network Security",
        slug: "network-security",
        href: "/services/cybersecurity-it-consultancy/network-security",
      },
      {
        title: "Infrastructure Security",
        slug: "infrastructure-security",
        href: "/services/cybersecurity-it-consultancy/infrastructure-security",
      },
      {
        title: "Security Assessment",
        slug: "security-assessment",
        href: "/services/cybersecurity-it-consultancy/security-assessment",
      },
      {
        title: "IT Consultancy",
        slug: "it-consultancy",
        href: "/services/it-consultancy",
      },
    ],
    keywords: [
      "cybersecurity consultancy Bangladesh",
      "enterprise security audit",
      "IT strategy advisory",
    ],
  },
] as const;

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return servicesConfig.find((service) => service.slug === slug);
}

export function getAllServiceSlugs(): readonly ServiceSlug[] {
  return servicesConfig.map((service) => service.slug);
}
