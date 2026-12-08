import type { AdvisoryPageContent } from "@/components/services/advisory";

export const cybersecurityContent: AdvisoryPageContent = {
  slug: "cybersecurity",
  canonicalPath: "/services/cybersecurity",
  divisionSlug: "cybersecurity-it-consultancy",
  divisionTitle: "Cybersecurity & IT Consultancy",
  breadcrumbLabel: "Cybersecurity",
  frameworkVariant: "defense-in-depth",
  seo: {
    title: "Enterprise Cybersecurity, Network Hardening & Risk Assessment in Bangladesh",
    description:
      "GENZ DIGITAL helps enterprises strengthen operational resilience through network security solutions, infrastructure hardening, security architecture, configuration and risk assessments, secure system implementation, and security monitoring integration.",
    keywords: [
      "cybersecurity solutions Bangladesh",
      "enterprise network security Bangladesh",
      "infrastructure security hardening",
      "security architecture and risk assessment",
      "security monitoring integration",
    ],
  },
  hero: {
    eyebrow: "Cybersecurity & IT Consultancy • Practical Risk Reduction",
    h1: "Pragmatic Enterprise Cybersecurity, Network Hardening & Structured Risk Reduction.",
    subtitle:
      "We help organizations identify architectural exposure, segment corporate and facility networks, harden servers and applications, integrate centralized security logging, and implement disciplined controls proportionate to operational risk.",
    highlights: [
      "Network & VLAN Segmentation Architecture",
      "Server, Cloud & Device Hardening Baselines",
      "Structured Configuration & Risk Assessments",
      "Centralized Security Logging & Monitoring Integration",
    ],
    visual: {
      src: "/images/homepage/division-cybersecurity.jpg",
      alt: "Minimalist architectural enterprise optical shielding hardware representing layered network and infrastructure security",
      captionTitle: "Defense-in-Depth Engineering & Governance",
      captionSubtitle: "Segmentation • Hardening • Risk Assessment • Monitoring Integration",
    },
  },
  introduction: {
    eyebrow: "Responsible Security Engineering",
    title:
      "Effective cybersecurity is not a one-time checkbox — it is disciplined architecture that reduces exposure and limits blast radius.",
    paragraphs: [
      "Most real-world enterprise security incidents do not begin with exotic zero-day exploits; they stem from flat unsegmented networks, exposed administrative panels, shared privileged accounts, unpatched servers, or forgotten IP cameras and IoT devices sitting on the same subnet as core business databases.",
      "GENZ DIGITAL approaches cybersecurity from an engineering and systems-architecture foundation. Working across software, networks, servers, cloud platforms, surveillance, and IoT, we help leadership understand practical risks clearly and implement layered technical controls that strengthen resilience without disrupting legitimate operations.",
    ],
    principles: [
      {
        title: "Risk-Prioritized Controls",
        description:
          "We focus engineering effort on high-impact exposure first — identity hygiene, network segmentation, backup isolation, and configuration hardening — rather than selling unnecessary complexity.",
      },
      {
        title: "Full-Stack Visibility (IT + Physical Edge)",
        description:
          "Because GENZ DIGITAL also engineers networks, servers, CCTV, access control, and IoT gateways, we close the cross-domain gaps that siloed vendors frequently overlook.",
      },
      {
        title: "Candid, Evidence-Based Reporting",
        description:
          "Assessments distinguish verified configuration findings from assumptions, delivering clear remediation steps ranked by operational impact and implementation effort.",
      },
    ],
  },
  capabilities: {
    eyebrow: "Cybersecurity Capabilities",
    title: "Seven Core Security Engineering & Assessment Practices",
    description:
      "Practical technical controls and structured reviews tailored to enterprise IT, cloud, and connected facility environments.",
    items: [
      {
        code: "SEC 01",
        title: "Network Security Solutions",
        description:
          "Designing perimeter firewall policies, DMZ boundaries, encrypted site-to-site VPNs, and strict VLAN segmentation separating users, servers, CCTV, IoT, and guest Wi-Fi.",
        deliverables: [
          "Firewall rule-set review & least-privilege policy design",
          "IT / OT / CCTV / Guest VLAN micro-segmentation",
          "Encrypted branch & remote-access VPN architecture",
        ],
      },
      {
        code: "SEC 02",
        title: "Infrastructure Security",
        description:
          "Hardening Linux servers, virtualization hosts, relational databases, cloud accounts, and connected field devices against misconfiguration and unauthorized administrative access.",
        deliverables: [
          "OS, database & hypervisor hardening baselines",
          "Isolated out-of-band management subnets",
          "Encrypted, segregated backup & recovery controls",
        ],
      },
      {
        code: "SEC 03",
        title: "Security Architecture",
        description:
          "Embedding least-privilege access, role governance, encrypted data transport, and clean trust boundaries directly into new software, cloud, and facility blueprints.",
        deliverables: [
          "Trust-boundary & data-flow architecture diagrams",
          "Identity, RBAC & secrets-management design",
          "Architectural security sign-off checklists",
        ],
      },
      {
        code: "SEC 04",
        title: "Security Assessment",
        description:
          "Structured configuration audits, architecture reviews, access-control inspections, and exposure checks identifying misconfigurations across networks, servers, and web platforms.",
        deliverables: [
          "Network, cloud & server configuration review",
          "Account privilege, exposure & backup posture audit",
          "Prioritized technical remediation roadmap",
        ],
      },
      {
        code: "SEC 05",
        title: "Secure System Implementation",
        description:
          "Translating security blueprints into production reality — implementing firewall changes, hardened server deployments, TLS enforcement, and access controls cleanly.",
        deliverables: [
          "Staged hardening rollout with rollback safety",
          "Application & API authentication/authorization alignment",
          "Post-change validation & handover documentation",
        ],
      },
      {
        code: "SEC 06",
        title: "Security Monitoring Integration",
        description:
          "Consolidating firewall logs, authentication events, server alerts, and administrative audit trails into centralized visibility dashboards so anomalies surface promptly.",
        deliverables: [
          "Syslog, auth & critical-host log centralization",
          "Actionable alert rules for failed logins & config drift",
          "Structured log-retention & review workflows",
        ],
      },
      {
        code: "SEC 07",
        title: "Risk Assessment",
        description:
          "Evaluating operational impact, single points of failure, data sensitivity, and technical threat surfaces so executives can allocate security budgets objectively.",
        deliverables: [
          "Critical asset & data-dependency inventory",
          "Likelihood-versus-impact risk register",
          "Executive summary & phased risk-reduction plan",
        ],
      },
    ],
  },
  challengesAndSolutions: {
    eyebrow: "Business Challenges & Proposed Solutions",
    title: "Addressing Common Enterprise Exposure Points Methodically",
    description:
      "How layered engineering replaces reactive firefighting with predictable security hygiene.",
    pairs: [
      {
        number: "01",
        challengeTitle: "Flat Networks Where One Compromised Device Reaches Core Servers",
        challengeDetail:
          "Workstations, guest Wi-Fi, IP cameras, printers, and production databases share a single flat LAN with unrestricted east-west visibility.",
        solutionTitle: "Segmented VLANs, DMZ & Least-Privilege Firewall Policies",
        solutionDetail:
          "Separate corporate users, management interfaces, production servers, surveillance/IoT hardware, and guest access onto distinct VLANs governed by explicit inter-zone firewall rules.",
      },
      {
        number: "02",
        challengeTitle: "Exposed Administrative Consoles & Shared Root Credentials",
        challengeDetail:
          "Servers, switches, NVRs, or cloud accounts rely on shared passwords, default credentials, or publicly reachable management ports.",
        solutionTitle: "Individual RBAC Identities, MFA & Private Management Paths",
        solutionDetail:
          "Eliminate shared accounts, restrict administrative interfaces strictly to private VPN/management subnets, enforce MFA where supported, and log every privileged session.",
      },
      {
        number: "03",
        challengeTitle: "Ransomware & Outage Risk From Unverified or Connected Backups",
        challengeDetail:
          "Backups sit on the same writable network share as production servers — or have never been tested for actual restoration.",
        solutionTitle: "Segmented, Encrypted Backup Architecture & Restore Verification",
        solutionDetail:
          "Design isolated off-site or immutable backup targets separated from day-to-day administrative credentials, paired with scheduled test restores.",
      },
      {
        number: "04",
        challengeTitle: "No Visibility Into Suspicious Logins or Configuration Drift",
        challengeDetail:
          "Security teams only discover unauthorized access or misconfigurations weeks later because logs remain scattered across devices and rotate unread.",
        solutionTitle: "Centralized Security Logging & Threshold Alert Integration",
        solutionDetail:
          "Aggregate firewall, server authentication, and critical application logs into one searchable monitoring plane with focused alerts for high-severity events.",
      },
    ],
  },
  framework: {
    eyebrow: "Security Engineering Framework",
    title: "Defense-in-Depth Control Architecture",
    description:
      "Layering independent technical controls so no single misconfiguration or compromised credential compromises the entire enterprise.",
    governanceStatement:
      "Every technical control is paired with clear ownership, documented configuration baselines, and periodic review cycles so security posture stays maintainable over time.",
    footnote:
      "Reference security control framework. Exact control depth is tailored to organizational risk profile, operational scope, and infrastructure footprint.",
  },
  responsiblePractice: {
    heading: "Responsible Security Language & Transparent Scope Boundaries",
    intro:
      "GENZ DIGITAL communicates honestly about what technical security engineering can and cannot guarantee.",
    commitments: [
      "No organization or technology can guarantee 100% immunity from cyber incidents — our goal is measurable risk reduction, attack-surface minimization, and faster recovery readiness.",
      "Our security assessments focus on architecture reviews, configuration audits, access-control inspections, and exposure analysis; we do not make unsupported claims of offensive penetration testing unless explicitly scoped through authorized, qualified arrangements.",
      "We do not claim unverified security certifications, vendor security badges, or formal regulatory compliance sign-offs on behalf of third-party auditors.",
      "All assessment and hardening work is performed strictly on client-owned systems under explicit written authorization and confidentiality safeguards.",
    ],
    transparencyNote:
      "Where formal statutory audits or third-party certification attestations are required by your regulator, GENZ DIGITAL focuses on preparing your technical architecture, hardening baselines, and documentation so your environment is ready for independent auditors.",
  },
  methodology: {
    eyebrow: "Security Engagement Methodology",
    title: "Six Structured Phases From Asset Discovery to Verified Hardening",
    description:
      "Measured, documented execution protecting operational continuity at every step.",
    steps: [
      {
        step: "01",
        title: "Scope, Asset & Crown-Jewel Discovery",
        detail:
          "Map critical applications, databases, network perimeters, cloud accounts, and connected facility devices under written authorization.",
        output: "Verified asset & exposure inventory",
      },
      {
        step: "02",
        title: "Architecture & Configuration Assessment",
        detail:
          "Inspect firewall rules, VLAN boundaries, server baselines, access privileges, encryption posture, and backup isolation.",
        output: "Evidence-backed findings report",
      },
      {
        step: "03",
        title: "Risk Prioritization & Target Design",
        detail:
          "Rank findings by operational impact and define a practical target security architecture aligned with business budgets.",
        output: "Prioritized remediation roadmap",
      },
      {
        step: "04",
        title: "Staged Hardening & Segmentation",
        detail:
          "Implement firewall segmentation, credential hygiene, OS/database baselines, and secure access pathways during planned windows.",
        output: "Hardened production configurations",
      },
      {
        step: "05",
        title: "Monitoring Integration & Verification",
        detail:
          "Connect critical logs to centralized alerting and verify each implemented control against documented acceptance checks.",
        output: "Verified controls & alert dashboards",
      },
      {
        step: "06",
        title: "Runbook Handover & Periodic Review",
        detail:
          "Equip internal IT teams with hardening baselines, backup-test schedules, and optional agreed periodic posture reviews.",
        output: "Security baselines & maintenance guide",
      },
    ],
  },
  useCases: {
    eyebrow: "Enterprise Use Cases",
    title: "Practical Cybersecurity Engagements Across Organizations",
    description:
      "Representative scenarios where structured security engineering reduces operational risk.",
    items: [
      {
        organizationType: "Corporate Groups",
        title: "Multi-Branch Network Segmentation & VPN Hardening",
        scenario:
          "Replacing flat office networks and exposed remote-desktop ports with segmented VLANs and encrypted branch-to-HQ VPNs.",
        advisoryOutcome: "Reduced lateral-movement & external exposure",
      },
      {
        organizationType: "Manufacturing & Industrial",
        title: "IT / OT, CCTV & IoT Isolation",
        scenario:
          "Separating factory floor devices, IP surveillance NVRs, and attendance terminals from corporate finance and ERP servers.",
        advisoryOutcome: "Contained blast radius across plant & office IT",
      },
      {
        organizationType: "Scaling Startups & SaaS",
        title: "Pre-Launch Cloud & Application Security Architecture",
        scenario:
          "Reviewing IAM roles, private database subnets, API authorization boundaries, and backup policies before customer onboarding.",
        advisoryOutcome: "Clean security foundation prior to growth",
      },
      {
        organizationType: "Financial & Commercial Firms",
        title: "Internal Configuration, Access & Risk Assessment",
        scenario:
          "Auditing privileged accounts, server baselines, firewall rules, and recovery readiness ahead of internal governance reviews.",
        advisoryOutcome: "Prioritized remediation register for leadership",
      },
      {
        organizationType: "Healthcare & Institutions",
        title: "Server, Storage & Clinical Network Hardening",
        scenario:
          "Isolating guest Wi-Fi, hardening local database hosts, and establishing segregated backup recovery procedures.",
        advisoryOutcome: "Stronger protection for sensitive records",
      },
      {
        organizationType: "Data Center Operators",
        title: "Management Plane & Physical-Logical Alignment",
        scenario:
          "Isolating server IPMI/switch management subnets alongside biometric server-room access and centralized log tracking.",
        advisoryOutcome: "Unified physical and logical access governance",
      },
    ],
  },
  faqs: {
    eyebrow: "Cybersecurity FAQ",
    title: "Straightforward Answers on Scope & Security Realism",
    description:
      "Clarity on assessments, hardening, monitoring, and working alongside internal IT teams.",
    items: [
      {
        question: "Can any cybersecurity engagement guarantee we will never be breached?",
        answer:
          "No honest security partner will ever guarantee 100% immunity. Threats evolve continuously. Our engineering work focuses on systematically reducing avoidable exposure, segmenting networks to contain impact, improving visibility, and ensuring clean recovery backups.",
      },
      {
        question:
          "What is included in a GENZ DIGITAL Security Assessment?",
        answer:
          "Our security assessments cover architecture review, network and firewall rule inspection, server/cloud configuration checks, access and privilege hygiene, backup isolation verification, and prioritized risk remediation planning. We do not make unsupported penetration-testing claims outside explicitly authorized specialist scopes.",
      },
      {
        question:
          "Do you work with our existing internal IT administrators rather than replacing them?",
        answer:
          "Yes. We collaborate directly with internal IT teams — documenting every change, transferring hardening baselines, and leaving your staff with cleaner visibility and control.",
      },
      {
        question: "Can you secure our CCTV, access control, and IoT networks as well as corporate IT?",
        answer:
          "Yes. Physical security recorders, IP cameras, and IoT gateways are often overlooked security weak points. We segment them onto dedicated VLANs, harden device credentials, and eliminate unsafe public exposure.",
      },
      {
        question: "Do you issue formal compliance certifications?",
        answer:
          "No. Formal certifications are issued only by accredited independent auditing bodies. GENZ DIGITAL helps engineer the technical controls, documentation, and risk-remediation posture needed to strengthen your readiness.",
      },
    ],
  },
  related: {
    eyebrow: "Related Engineering & Advisory Services",
    title: "Align Security Controls Across Your Entire Stack",
    description:
      "Combine cybersecurity engineering with IT consultancy, network infrastructure, cloud architecture, and secure software.",
    refs: [
      {
        divisionSlug: "cybersecurity-it-consultancy",
        serviceSlug: "it-consultancy",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "network-infrastructure",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "cloud-infrastructure",
      },
      {
        divisionSlug: "it-infrastructure-data-center",
        serviceSlug: "it-infrastructure-solutions",
      },
      {
        divisionSlug: "software-engineering",
        serviceSlug: "custom-software-development",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "access-control-systems",
      },
    ],
  },
  cta: {
    eyebrow: "Confidential Security Discussion",
    title: "Want an Objective Review of Your Network, Infrastructure, or Application Security?",
    description:
      "Speak with GENZ DIGITAL's security architects to scope a practical risk assessment, segmentation plan, or hardening roadmap.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore IT Consultancy",
    secondaryHref: "/services/it-consultancy",
  },
};
