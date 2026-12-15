import { siteConfig } from "@/config/site";
import type { ServiceIconName } from "@/types";

export interface RealPhotoAsset {
  readonly src: string;
  readonly alt: string;
  readonly objectPosition?: string;
}

export interface ExecutiveProfile {
  readonly id: string;
  readonly name: string;
  readonly designation: string;
  readonly currentIndustryRole: string | null;
  readonly company: string;
  readonly location: string;
  readonly photo: RealPhotoAsset | null;
  readonly biography: string | null;
  readonly expertise: readonly string[];
  readonly missionStatement: string;
  readonly visionStatement: string;
  readonly contactEmail: string;
  readonly contactEmailHref: string;
  readonly whatsappHref: string;
  readonly facebookHref: string | null;
}

export interface TeamMemberProfile {
  readonly id: string;
  readonly slotNumber: string;
  readonly initials: string;
  readonly name: string | null;
  readonly designation: string | null;
  readonly department: string;
  readonly bio: string | null;
  readonly skills: readonly string[];
  readonly photo: RealPhotoAsset | null;
  readonly uploadSpec: {
    readonly targetPath: string;
    readonly recommendedSize: string;
  };
}

export interface OfficeSpaceShowcase {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly category: string;
  readonly description: string;
  readonly locationLabel: string;
  readonly photo: RealPhotoAsset | null;
  readonly uploadSpec: {
    readonly targetPath: string;
    readonly recommendedSize: string;
  };
}

export interface EngineeringEnvironmentItem {
  readonly id: string;
  readonly code: string;
  readonly domain: string;
  readonly title: string;
  readonly summary: string;
  readonly scopeTag: string;
  readonly icon: ServiceIconName;
  readonly serviceHref: string;
  readonly accent: "brand" | "cyan" | "emerald";
  readonly photo: RealPhotoAsset | null;
  readonly uploadSpec: {
    readonly targetPath: string;
    readonly recommendedSize: string;
  };
}

/**
 * Central Registry for Phase 1 — Real Company Photography
 * -------------------------------------------------------
 * Authenticity Rule:
 * - Only genuine GENZ DIGITAL photographs are placed in `photo`.
 * - Any slot without a verified real photograph keeps `photo: null` and renders
 *   an enterprise upload-ready architectural placeholder frame (never AI/stock
 *   misrepresented as real GENZ DIGITAL staff, office, or field photography).
 * - To publish a newly captured real photo, drop the image into `targetPath`
 *   and populate `photo: { src, alt }` below — zero layout changes required.
 */
export const companyPhotographyContent = {
  executive: {
    id: "md-al-amin",
    name: siteConfig.companyProfile.founderName,
    designation: siteConfig.companyProfile.founderDesignation,
    currentIndustryRole: "System Designer — Dream Technology(s) Ltd. (Bangladesh)",
    company: siteConfig.name,
    location: siteConfig.address.formatted,
    photo: {
      src: "/images/team/md-al-amin-founder-ceo.jpg",
      alt: "MD AL AMIN — Founder and Chief Executive Officer (CEO) of GENZ DIGITAL",
      objectPosition: "object-top",
    },
    biography:
      "As a System Designer at Dream Technology(s) Ltd. in Bangladesh, MD AL AMIN focuses on structured system design, technical planning, and practical IT solutions built to address real operational challenges. Grounded in analytical problem-solving and clear architectural thinking, this hands-on industry experience strengthens his leadership as Founder & CEO of GENZ DIGITAL, uniting disciplined technical execution with modern digital solutions for growing businesses.",
    expertise: [
      "System Design",
      "Technical Planning",
      "IT Solutions",
      "Problem-Solving",
    ],
    missionStatement: siteConfig.companyProfile.mission,
    visionStatement: siteConfig.companyProfile.vision,
    contactEmail: siteConfig.contact.email,
    contactEmailHref: siteConfig.contact.emailHref,
    whatsappHref: siteConfig.contact.whatsappHref,
    facebookHref: siteConfig.socialLinks[0]?.href ?? null,
  } satisfies ExecutiveProfile,

  coFounder: {
    id: "md-husne-jaman-shahed",
    name: "MD Husne Jaman Shahed",
    designation: "Co-Founder",
    currentIndustryRole: null,
    company: siteConfig.name,
    location: siteConfig.address.formatted,
    photo: {
      src: "/images/team/md-husne-jaman-shahed-co-founder.webp",
      alt: "MD Husne Jaman Shahed — Co-Founder of GENZ DIGITAL",
      objectPosition: "object-top",
    },
    biography:
      "As Co-Founder of GENZ DIGITAL, MD Husne Jaman Shahed drives modern digital product engineering, client technology delivery, and scalable web and intelligent system initiatives — helping organizations turn operational goals into clean, dependable software and connected digital experiences.",
    expertise: [
      "Product Engineering",
      "Software Architecture",
      "Digital Strategy",
      "Client Delivery",
    ],
    missionStatement:
      "Delivering clean, scalable, and dependable technology engineered for lasting business growth.",
    visionStatement: siteConfig.companyProfile.vision,
    contactEmail: siteConfig.contact.email,
    contactEmailHref: siteConfig.contact.emailHref,
    whatsappHref: siteConfig.contact.whatsappHref,
    facebookHref: siteConfig.socialLinks[0]?.href ?? null,
  } satisfies ExecutiveProfile,

  teamSummary: {
    eyebrow: "Our People & Engineering Team",
    title: "Built by a Focused Five-Member Team Committed to Craft",
    description:
      "GENZ DIGITAL currently operates as a 5-member team led by Founder & CEO MD AL AMIN. Individual member portraits, names, and biographies below will be published as soon as verified real team profiles are supplied.",
    totalTeamMembers: siteConfig.companyProfile.teamSize,
  },

  /**
   * Remaining 4 team members (slots 02–05 alongside Founder & CEO slot 01 = 5 total).
   * Zero fabricated names, designations, bios, or stock portraits.
   */
  teamMembers: [
    {
      id: "team-member-02",
      slotNumber: "02",
      initials: "02",
      name: null,
      designation: null,
      department: "Software & Web Engineering",
      bio: null,
      skills: [],
      photo: null,
      uploadSpec: {
        targetPath: "public/images/team/member-02.jpg",
        recommendedSize: "800 × 1000 px (4:5) or 800 × 800 px (1:1)",
      },
    },
    {
      id: "team-member-03",
      slotNumber: "03",
      initials: "03",
      name: null,
      designation: null,
      department: "AI & Automation Systems",
      bio: null,
      skills: [],
      photo: null,
      uploadSpec: {
        targetPath: "public/images/team/member-03.jpg",
        recommendedSize: "800 × 1000 px (4:5) or 800 × 800 px (1:1)",
      },
    },
    {
      id: "team-member-04",
      slotNumber: "04",
      initials: "04",
      name: null,
      designation: null,
      department: "Infrastructure, Networks & Security",
      bio: null,
      skills: [],
      photo: null,
      uploadSpec: {
        targetPath: "public/images/team/member-04.jpg",
        recommendedSize: "800 × 1000 px (4:5) or 800 × 800 px (1:1)",
      },
    },
    {
      id: "team-member-05",
      slotNumber: "05",
      initials: "05",
      name: null,
      designation: null,
      department: "Operations, IoT & Client Delivery",
      bio: null,
      skills: [],
      photo: null,
      uploadSpec: {
        targetPath: "public/images/team/member-05.jpg",
        recommendedSize: "800 × 1000 px (4:5) or 800 × 800 px (1:1)",
      },
    },
  ] satisfies readonly TeamMemberProfile[],

  officeSection: {
    eyebrow: "Office & Workspace",
    title: "Grounded in Bangladesh, Structured for Focused Delivery",
    description:
      "Located at Kuril Moishan Bari Road, Home 01, Bangladesh, our workspace supports software engineering, system staging, and client technical consultations. Real office photography will appear here directly as soon as captured.",
    address: siteConfig.address.formatted,
    hours: `${siteConfig.contact.businessHours} (${siteConfig.contact.businessHoursTimezone})`,
    spaces: [
      {
        id: "office-headquarters",
        code: "SPACE 01",
        title: "Headquarters & Client Reception",
        category: "Primary Office",
        description:
          "GENZ DIGITAL's official Bangladesh operating base at Kuril Moishan Bari Road, Home 01 — serving local enterprise visits and regional coordination.",
        locationLabel: siteConfig.address.streetAddress,
        photo: null,
        uploadSpec: {
          targetPath: "public/images/company/office-headquarters.jpg",
          recommendedSize: "1600 × 1000 px (16:10 Landscape)",
        },
      },
      {
        id: "office-workspace",
        code: "SPACE 02",
        title: "Engineering Workspace & Dev Stations",
        category: "Core Operations",
        description:
          "Dedicated software development, AI prototyping, architecture documentation, and hardware bench-staging workstations.",
        locationLabel: "Internal Engineering Floor",
        photo: null,
        uploadSpec: {
          targetPath: "public/images/company/office-workspace.jpg",
          recommendedSize: "1600 × 1000 px (16:10 Landscape)",
        },
      },
      {
        id: "office-meeting",
        code: "SPACE 03",
        title: "Consultation & Architecture Review Room",
        category: "Client Collaboration",
        description:
          "Structured meeting environment for technical discovery workshops, system blueprint walkthroughs, and remote video consultations.",
        locationLabel: `Consultation Hours: ${siteConfig.contact.businessHours}`,
        photo: null,
        uploadSpec: {
          targetPath: "public/images/company/office-meeting-room.jpg",
          recommendedSize: "1600 × 1000 px (16:10 Landscape)",
        },
      },
    ] satisfies readonly OfficeSpaceShowcase[],
  },

  engineeringGallery: {
    eyebrow: "Engineering Environment Gallery",
    title: "Inside Six Specialized Engineering Practices",
    description:
      "Authentic work-in-progress documentation across software codebases, AI testing, structured cabling, server room deployments, IoT benches, and security hardening. Real field and lab photos are added strictly as captured and authorized.",
    items: [
      {
        id: "env-software",
        code: "LAB 01",
        domain: "Software Development",
        title: "Full-Stack Codebases & Architecture Reviews",
        summary:
          "TypeScript, Next.js, Node.js, PostgreSQL schema design, API testing, and production deployment workflows.",
        scopeTag: "Web, Mobile & Enterprise Apps",
        icon: "code-2",
        serviceHref: "/services/software-development",
        accent: "brand",
        photo: null,
        uploadSpec: {
          targetPath: "public/images/engineering/env-software.jpg",
          recommendedSize: "1600 × 900 px (16:9 Landscape)",
        },
      },
      {
        id: "env-ai",
        code: "LAB 02",
        domain: "AI Engineering",
        title: "Applied AI, OCR & Computer Vision Evaluation",
        summary:
          "Model calibration, document extraction validation, edge inference benchmarking, and human-in-the-loop pipelines.",
        scopeTag: "Applied AI & Vision Pilots",
        icon: "brain-circuit",
        serviceHref: "/services/ai-solutions",
        accent: "cyan",
        photo: null,
        uploadSpec: {
          targetPath: "public/images/engineering/env-ai.jpg",
          recommendedSize: "1600 × 900 px (16:9 Landscape)",
        },
      },
      {
        id: "env-networking",
        code: "FIELD 03",
        domain: "Networking",
        title: "Structured Cabling, Switching & Fiber Backbones",
        summary:
          "Cat6A termination, optical fiber splicing, VLAN switch configuration, and high-density wireless deployment.",
        scopeTag: "L2/L3 Switching & Fiber",
        icon: "server",
        serviceHref: "/services/network-infrastructure",
        accent: "brand",
        photo: null,
        uploadSpec: {
          targetPath: "public/images/engineering/env-networking.jpg",
          recommendedSize: "1600 × 900 px (16:9 Landscape)",
        },
      },
      {
        id: "env-datacenter",
        code: "FIELD 04",
        domain: "Data Center",
        title: "Server Rack Assembly, Power & Thermal Discipline",
        summary:
          "Structured rack dressing, dual-path UPS integration, virtualization staging, and environmental telemetry checks.",
        scopeTag: "Server Rooms & Core Compute",
        icon: "server",
        serviceHref: "/services/data-center-solutions",
        accent: "cyan",
        photo: null,
        uploadSpec: {
          targetPath: "public/images/engineering/env-datacenter.jpg",
          recommendedSize: "1600 × 900 px (16:9 Landscape)",
        },
      },
      {
        id: "env-iot",
        code: "BENCH 05",
        domain: "IoT & Smart Automation",
        title: "Edge Gateways, Industrial Sensors & BMS Controls",
        summary:
          "Modbus/BACnet/MQTT gateway staging, sub-metering sensor calibration, and real-time facility telemetry testing.",
        scopeTag: "Industrial IoT & Smart BMS",
        icon: "cpu",
        serviceHref: "/services/iot-solutions",
        accent: "emerald",
        photo: null,
        uploadSpec: {
          targetPath: "public/images/engineering/env-iot.jpg",
          recommendedSize: "1600 × 900 px (16:9 Landscape)",
        },
      },
    ] satisfies readonly EngineeringEnvironmentItem[],
  },
} as const;
