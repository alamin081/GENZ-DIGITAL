import type { IndustryDetailContent } from "@/types";

export const educationIndustry: IndustryDetailContent = {
  slug: "education",
  canonicalPath: "/industries/education",
  name: "Education & Academic Campuses",
  shortName: "Education",
  icon: "graduation-cap",
  cardSummary:
    "Custom education management portals, proportionate campus surveillance, lab and administrative access control, high-density campus Wi-Fi, and smart attendance integration.",
  solutionHighlights: [
    "Education Management Systems & Portals",
    "Proportionate Campus Surveillance",
    "Lab, Library & Admin Access Control",
    "High-Density Campus Network & Wi-Fi",
    "Automated Smart Attendance Systems",
  ],
  seo: {
    title: "Education Management Software, Campus Networks & Security in Bangladesh",
    description:
      "GENZ DIGITAL builds custom education management portals, high-density campus networks and Wi-Fi, proportionate campus CCTV surveillance, lab access control, and smart attendance systems for schools, colleges, and universities.",
    keywords: [
      "education management software Bangladesh",
      "university campus Wi-Fi and fiber network",
      "campus CCTV and access control",
      "smart attendance systems for schools and colleges",
      "academic institution IT infrastructure",
    ],
  },
  hero: {
    eyebrow: "Industries • Education & Campuses",
    h1: "Connected Academic Portals, High-Density Campus Networks & Safe Facility Access.",
    subtitle:
      "Universities, colleges, schools, and training institutes serve hundreds or thousands of concurrent users across multiple buildings. We engineer dependable campus connectivity, administrative portals, smart attendance, and proportionate campus safety systems.",
    visual: {
      src: "/images/industries/industry-education.webp",
      alt: "Structured fiber and Cat6A network cabling powering high-density multi-building campus infrastructure",
      captionTitle: "Multi-Building Campus Connectivity & Portals",
      captionSubtitle: "Academic Portals • Campus Fiber/Wi-Fi • Smart Attendance • Safety",
    },
  },
  overview: {
    eyebrow: "Campus Engineering Needs",
    title:
      "Academic institutions face intense peak concurrency — during admissions, exams, morning entry, and lecture transitions.",
    paragraphs: [
      "Unlike steady-state offices, campuses experience sharp surges: hundreds of students connecting to Wi-Fi simultaneously inside auditoriums, registration portals spiking on admission deadlines, and morning gate congestion requiring rapid, accurate attendance tracking.",
      "GENZ DIGITAL designs scalable campus foundations — uniting fast web portals, fiber-linked multi-building networks with segmented staff/student/guest Wi-Fi, automated RFID/biometric attendance integration, and proportionate common-area campus surveillance.",
    ],
  },
  challenges: {
    eyebrow: "Education Sector Challenges",
    title: "Common Technology Bottlenecks Across Schools & Universities",
    description:
      "Technical hurdles affecting academic administration, connectivity, and campus safety.",
    items: [
      {
        number: "01",
        title: "Overloaded Registration, Result & Administrative Portals",
        detail:
          "Legacy portals slow down or crash during peak admission windows, fee deadlines, and exam result publications.",
      },
      {
        number: "02",
        title: "Wi-Fi Collapse in Lecture Halls, Labs & Libraries",
        detail:
          "Under-planned access points and flat networks struggle when hundreds of student laptops and smartphones connect in the same hall.",
      },
      {
        number: "03",
        title: "Manual Attendance Tracking & Administrative Overhead",
        detail:
          "Paper roll calls and disconnected staff punch machines consume teaching hours and delay administrative reporting.",
      },
      {
        number: "04",
        title: "Uncontrolled Entry Into Computer Labs, Server Rooms & Archives",
        detail:
          "Shared physical keys make it difficult to protect expensive lab hardware, exam record rooms, and campus network closets.",
      },
    ],
  },
  solutions: {
    eyebrow: "Education Solution Mapping",
    title: "Five Technology Pillars for Modern Educational Institutions",
    description:
      "Designed to scale smoothly across academic buildings, labs, and administrative blocks.",
    items: [
      {
        code: "EDU 01",
        title: "Education Management Systems",
        summary:
          "Fast, responsive web portals for admissions, student/faculty directories, academic notices, fee workflows, and administrative dashboards.",
        capabilities: [
          "Peak-ready Next.js & PostgreSQL portal architecture",
          "Role-scoped views for admins, faculty & students",
          "Clean reporting & REST API integration hooks",
        ],
      },
      {
        code: "EDU 02",
        title: "Campus Surveillance",
        summary:
          "Proportionate fiber-linked IP CCTV covering perimeter gates, walkways, parking, and common lobbies with centralized security-office management.",
        capabilities: [
          "Focused strictly on gates, perimeters & public corridors",
          "VLAN-isolated PoE/fiber surveillance backbone",
          "Role-governed playback & retention controls",
        ],
      },
      {
        code: "EDU 03",
        title: "Access Control",
        summary:
          "Encrypted RFID smart-card and electronic door access governing computer labs, libraries, exam-control rooms, and server rooms.",
        capabilities: [
          "Unified institutional ID & door-access smart cards",
          "Scheduled lab hours & emergency fail-safe egress",
          "Instant lost-card revocation from central console",
        ],
      },
      {
        code: "EDU 04",
        title: "Network Infrastructure",
        summary:
          "Inter-building optical fiber backbones, high-density enterprise Wi-Fi tuned for lecture halls, and strict staff/student/guest VLAN separation.",
        capabilities: [
          "RF density planning for classrooms & auditoriums",
          "Dedicated VLANs protecting exam & admin servers",
          "Dual-ISP failover & bandwidth policy shaping",
        ],
      },
      {
        code: "EDU 05",
        title: "Smart Attendance",
        summary:
          "Automated RFID smart-card and biometric attendance terminals synchronized directly with institutional HR and academic management software.",
        capabilities: [
          "Fast gate/building entry throughput",
          "Automated sync eliminating manual sheet entry",
          "Multi-campus centralized attendance reporting",
        ],
      },
    ],
  },
  serviceConnections: {
    eyebrow: "Connected GENZ DIGITAL Services",
    title: "Engineering Services Built for Academic Campuses",
    description:
      "Explore our specialized capabilities powering schools, colleges, and universities.",
    refs: [
      { divisionSlug: "software-engineering", serviceSlug: "web-development" },
      {
        divisionSlug: "it-infrastructure-networking",
        serviceSlug: "network-infrastructure",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "cctv-camera-solutions",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "access-control-systems",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "smart-attendance-systems",
      },
      {
        divisionSlug: "it-infrastructure-networking",
        serviceSlug: "network-infrastructure",
      },
    ],
  },
  scenarios: {
    eyebrow: "Application Scenarios",
    title: "Connected Campus Scenarios",
    description:
      "How unified campus systems improve daily operations for students, faculty, and administrators.",
    items: [
      {
        tag: "Campus Connectivity",
        title: "Multi-Building Fiber Ring & Lecture-Hall Wi-Fi",
        context:
          "A college campus links four academic buildings via optical fiber, deploying high-density access points across classrooms while keeping student Wi-Fi strictly isolated from examination and finance servers.",
        integratedStack:
          "Fiber Cabling + Enterprise Wi-Fi + VLAN Firewall Segmentation",
        operationalValue:
          "Reliable classroom connectivity with protected administrative networks",
      },
      {
        tag: "Smart Campus ID",
        title: "Unified RFID Card for Library, Labs & Attendance",
        context:
          "Students and faculty use one encrypted institutional smart card for campus gate attendance, computer-lab access schedules, and administrative offices.",
        integratedStack:
          "RFID Access Control + Smart Attendance Middleware + Web Portal",
        operationalValue:
          "Streamlined campus entry and accurate daily attendance records",
      },
      {
        tag: "Digital Admissions",
        title: "Peak-Ready Academic Website & Applicant Portal",
        context:
          "An institution replaces a slow legacy website with a static-generated Next.js public site paired with a containerized applicant and notice portal.",
        integratedStack:
          "Next.js Web Development + PostgreSQL + Cloud/Hybrid Infrastructure",
        operationalValue:
          "Fast mobile access for parents and applicants even on result days",
      },
    ],
  },
  process: {
    eyebrow: "Campus Implementation Process",
    title: "Five Academic-Calendar-Aligned Delivery Stages",
    description:
      "Scheduled thoughtfully around semester breaks and examination calendars.",
    steps: [
      {
        step: "01",
        title: "Campus Survey & Concurrency Audit",
        detail:
          "Map buildings, hall densities, existing fiber/switches, portal traffic peaks, and safety zones.",
      },
      {
        step: "02",
        title: "Campus Master Architecture",
        detail:
          "Design VLAN segmentation, Wi-Fi density plans, smart-card policies, and portal schemas.",
      },
      {
        step: "03",
        title: "Staging & Portal Testing",
        detail:
          "Load-test portals and pre-configure campus switches, APs, and attendance sync ahead of breaks.",
      },
      {
        step: "04",
        title: "Term-Break Site Rollout",
        detail:
          "Execute fiber cabling, AP mounting, door access, and surveillance installation during recess periods.",
      },
      {
        step: "05",
        title: "Admin Training & Handover",
        detail:
          "Equip campus IT and administrative staff with clean documentation and optional agreed support.",
      },
    ],
    sectorNote:
      "Campus surveillance and attendance deployments emphasize proportionate safety in gates and common corridors, respecting classroom, faculty, and student privacy norms.",
  },
  faqs: {
    eyebrow: "Education Solutions FAQ",
    title: "Questions From Academic & Campus IT Leaders",
    description:
      "Practical answers on high-density Wi-Fi, peak portal traffic, and smart card integration.",
    items: [
      {
        question: "How do you keep student Wi-Fi from exposing examination or finance servers?",
        answer:
          "We place student devices, faculty devices, administrative servers, and security systems on separate VLANs governed by firewall rules so student Wi-Fi has zero access to internal institutional databases.",
      },
      {
        question: "Can campus cabling and Wi-Fi upgrades be completed during semester breaks?",
        answer:
          "Yes. We pre-stage hardware and complete architecture design ahead of time so physical classroom and corridor installations occur cleanly during scheduled breaks.",
      },
      {
        question: "Can smart attendance work with encrypted RFID student/staff ID cards instead of biometrics?",
        answer:
          "Yes. Many schools and universities prefer encrypted RFID smart cards for student entry and lab access while using optional biometrics strictly for authorized staff or restricted server rooms.",
      },
      {
        question: "Can you modernize our public university or school website alongside internal portals?",
        answer:
          "Yes. Our Web Development team builds fast, mobile-first institutional websites paired with custom applicant, notice, or administrative portals.",
      },
    ],
  },
  cta: {
    eyebrow: "Campus Technology Consultation",
    title: "Upgrading Your Campus Network, Academic Portal, or Security Infrastructure?",
    description:
      "Speak with GENZ DIGITAL's engineering team to plan a scalable, budget-conscious campus roadmap.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore All Industries",
    secondaryHref: "/industries",
  },
};
