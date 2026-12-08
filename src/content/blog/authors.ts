import type { BlogAuthor } from "@/types";

/**
 * Editorial engineering author registry.
 * Uses GENZ DIGITAL discipline teams rather than fabricated individual names.
 * Verified named author bios can be added cleanly as individual contributors publish.
 */
export const blogAuthors: Readonly<Record<string, BlogAuthor>> = {
  "software-architecture-team": {
    id: "software-architecture-team",
    name: "GENZ DIGITAL Software Architecture Team",
    role: "Software & Systems Engineering",
    division: "Software Engineering",
    bio: "Engineers specializing in TypeScript, Next.js, Node.js, Python, PostgreSQL, and enterprise API integration for multi-branch organizations.",
  },
  "ai-vision-team": {
    id: "ai-vision-team",
    name: "GENZ DIGITAL AI & Vision Engineering Team",
    role: "Applied AI, Automation & Computer Vision",
    division: "AI & Intelligent Automation",
    bio: "Specialists building pilot-validated OCR extraction, human-in-the-loop AI workflows, and privacy-conscious edge video analytics.",
  },
  "infrastructure-dc-team": {
    id: "infrastructure-dc-team",
    name: "GENZ DIGITAL Infrastructure & Data Center Team",
    role: "Enterprise Networking & Server Room Engineering",
    division: "IT Infrastructure & Data Center",
    bio: "Architects focused on optical fiber backbones, structured Cat6A cabling, redundant server rooms, power/cooling coordination, and NOC visibility.",
  },
  "security-iot-team": {
    id: "security-iot-team",
    name: "GENZ DIGITAL Physical Security & IoT Team",
    role: "Surveillance, Access Control & Industrial Telemetry",
    division: "Physical Security & IoT Automation",
    bio: "Systems integrators uniting ONVIF IP CCTV, life-safety-compliant access control, and open-protocol Modbus/BACnet/MQTT facility telemetry.",
  },
  "cybersecurity-advisory-team": {
    id: "cybersecurity-advisory-team",
    name: "GENZ DIGITAL Cybersecurity & Advisory Team",
    role: "Security Architecture & IT Consultancy",
    division: "Cybersecurity & IT Consultancy",
    bio: "Advisors focused on VLAN/DMZ segmentation, OT/IT isolation, infrastructure hardening, and vendor-neutral technology roadmapping.",
  },
};

export function getBlogAuthor(authorId: string): BlogAuthor {
  return (
    blogAuthors[authorId] ?? {
      id: "genz-digital-editorial",
      name: "GENZ DIGITAL Engineering Editorial",
      role: "Technology Engineering",
      division: "GENZ DIGITAL",
      bio: "Multidisciplinary engineers sharing practical architectural notes across software, AI, infrastructure, security, and IoT.",
    }
  );
}
