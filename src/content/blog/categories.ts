import type { BlogCategory, BlogCategorySlug } from "@/types";

export const blogCategories: readonly BlogCategory[] = [
  {
    slug: "software-engineering",
    label: "Software Engineering",
    description:
      "Architecture patterns, domain modeling, API integration, and maintainable TypeScript/PostgreSQL engineering for business platforms.",
    seoDescription:
      "Read original software engineering guides from GENZ DIGITAL covering enterprise architecture, web platforms, API integration, and maintainable system design.",
    divisionSlug: "software-engineering",
    primaryServiceHref: "/services/software-development",
    primaryServiceLabel: "Custom Software Development",
  },
  {
    slug: "artificial-intelligence",
    label: "Artificial Intelligence",
    description:
      "Practical applied AI engineering, RAG pipelines, evaluation discipline, and private deployment boundaries for real enterprise workloads.",
    seoDescription:
      "Explore practical Artificial Intelligence articles by GENZ DIGITAL covering applied ML systems, private LLM integration, and responsible enterprise AI architecture.",
    divisionSlug: "ai-intelligent-automation",
    primaryServiceHref: "/services/ai-solutions",
    primaryServiceLabel: "AI Solutions",
  },
  {
    slug: "ai-automation",
    label: "AI Automation",
    description:
      "Workflow orchestration, OCR document extraction, deterministic validation gates, and human-in-the-loop operational automation.",
    seoDescription:
      "Learn how to engineer reliable AI automation workflows, document extraction pipelines, and human-in-the-loop review systems with GENZ DIGITAL.",
    divisionSlug: "ai-intelligent-automation",
    primaryServiceHref: "/services/ai-automation",
    primaryServiceLabel: "AI Automation",
  },
  {
    slug: "computer-vision",
    label: "Computer Vision",
    description:
      "Controlled lighting design, fixed-station visual inspection pilots, OpenCV pipelines, and local ONNX Runtime edge inference.",
    seoDescription:
      "Technical computer vision guides from GENZ DIGITAL covering visual inspection pilots, OpenCV, ONNX Runtime, and on-premise edge inference.",
    divisionSlug: "ai-intelligent-automation",
    primaryServiceHref: "/services/computer-vision",
    primaryServiceLabel: "Computer Vision",
  },
  {
    slug: "video-analytics",
    label: "Video Analytics",
    description:
      "Camera geometry, RTSP stream sizing, anonymous people counting, queue monitoring, and privacy-conscious operational video analytics.",
    seoDescription:
      "Read practical video analytics engineering guides on people counting, queue monitoring, ONVIF streams, and privacy masking from GENZ DIGITAL.",
    divisionSlug: "ai-intelligent-automation",
    primaryServiceHref: "/services/video-analytics",
    primaryServiceLabel: "Intelligent Video Analytics",
  },
  {
    slug: "it-infrastructure",
    label: "IT Infrastructure",
    description:
      "Enterprise networking, optical fiber backbones, structured Cat6A cabling, high-density wireless, and hybrid cloud readiness.",
    seoDescription:
      "IT infrastructure engineering articles covering enterprise networking, fiber cabling, virtualization, and infrastructure monitoring in Bangladesh.",
    divisionSlug: "it-infrastructure-data-center",
    primaryServiceHref: "/services/it-infrastructure",
    primaryServiceLabel: "IT Infrastructure Solutions",
  },
  {
    slug: "data-center-technology",
    label: "Data Center Technology",
    description:
      "On-premise server room planning, rack elevations, dual-path UPS power, thermal management, RAID/SAN storage, and tested backup recovery.",
    seoDescription:
      "Practical data center technology insights covering server room design, airflow, power continuity, storage redundancy, and environmental monitoring.",
    divisionSlug: "it-infrastructure-data-center",
    primaryServiceHref: "/services/data-center-solutions",
    primaryServiceLabel: "Data Center Solutions",
  },
  {
    slug: "cctv-surveillance",
    label: "CCTV & Surveillance",
    description:
      "ONVIF IP camera planning, NVR/VMS storage math, wide-dynamic-range calibration, dedicated security VLANs, and control room design.",
    seoDescription:
      "Engineering guides on IP CCTV architecture, VMS design, RAID recording retention, and hardened surveillance networking from GENZ DIGITAL.",
    divisionSlug: "physical-security-surveillance",
    primaryServiceHref: "/services/cctv-solutions",
    primaryServiceLabel: "CCTV Camera Solutions",
  },
  {
    slug: "access-control",
    label: "Access Control",
    description:
      "Zoned electronic door locks, encrypted RFID credentials, biometric governance, fire-alarm fail-safe interlocks, and HR attendance integration.",
    seoDescription:
      "Technical guides on zoned access control, encrypted smart cards, biometric privacy, and fail-safe emergency egress integration by GENZ DIGITAL.",
    divisionSlug: "physical-security-surveillance",
    primaryServiceHref: "/services/access-control-systems",
    primaryServiceLabel: "Access Control Systems",
  },
  {
    slug: "iot-smart-automation",
    label: "IoT & Smart Automation",
    description:
      "Open-protocol Modbus, BACnet, and TLS-secured MQTT telemetry for industrial equipment monitoring and smart building automation.",
    seoDescription:
      "Explore IoT and smart building automation engineering guides on Modbus, MQTT, edge gateways, energy sub-metering, and OT/IT security.",
    divisionSlug: "iot-smart-automation",
    primaryServiceHref: "/services/iot-solutions",
    primaryServiceLabel: "IoT Solutions",
  },
  {
    slug: "cybersecurity",
    label: "Cybersecurity",
    description:
      "Defense-in-depth architecture, VLAN/DMZ segmentation, Linux hardening, least-privilege administration, and practical risk assessments.",
    seoDescription:
      "Responsible cybersecurity engineering articles covering network segmentation, server hardening, OT/IT isolation, and security monitoring.",
    divisionSlug: "cybersecurity-it-consultancy",
    primaryServiceHref: "/services/cybersecurity",
    primaryServiceLabel: "Cybersecurity Solutions",
  },
  {
    slug: "technology-trends",
    label: "Technology Trends",
    description:
      "Grounded architectural perspectives on enterprise modernization, edge compute, digital-physical convergence, and open-standards adoption.",
    seoDescription:
      "Grounded enterprise technology trend analyses from GENZ DIGITAL examining software-infrastructure convergence, edge AI, and digital transformation.",
    divisionSlug: "cybersecurity-it-consultancy",
    primaryServiceHref: "/services/it-consultancy",
    primaryServiceLabel: "IT Consultancy",
  },
] as const;

export function getBlogCategoryBySlug(
  slug: string,
): BlogCategory | undefined {
  return blogCategories.find((category) => category.slug === slug);
}

export function getAllBlogCategorySlugs(): readonly BlogCategorySlug[] {
  return blogCategories.map((category) => category.slug);
}
