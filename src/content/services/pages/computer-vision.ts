import { approvedCompanyCapabilities } from "@/config/capabilities";
import type { ServiceLandingPageContent } from "@/components/services/landing";

export const computerVisionContent: ServiceLandingPageContent = {
  slug: "computer-vision",
  canonicalPath: "/services/computer-vision",
  divisionSlug: "ai-intelligent-automation",
  divisionTitle: "AI & Intelligent Automation",
  breadcrumbLabel: "Computer Vision",
  seo: {
    title: "Computer Vision, Visual Inspection & Image Analysis Systems",
    description:
      "GENZ DIGITAL engineers computer vision pipelines for image recognition, object detection, image analysis, industrial visual inspection, and video understanding using OpenCV, PyTorch, and ONNX Runtime.",
    keywords: [
      "computer vision Bangladesh",
      "image recognition and object detection",
      "industrial visual inspection AI",
      "automated image analysis",
      "video understanding systems",
    ],
  },
  hero: {
    eyebrow: "AI & Intelligent Automation • Visual Intelligence",
    h1: "Applied Computer Vision for Visual Inspection, Object Detection & Image Analysis.",
    subtitle:
      "We build calibrated computer vision pipelines covering image recognition, object detection, automated visual inspection, and video understanding — engineered for real lighting, camera geometry, and edge or server inference.",
    highlights: [
      "Image Recognition & Classification Pipelines",
      "Real-Time & Batch Object Detection",
      "Industrial Visual Inspection & Quality Checks",
      "Privacy-Conscious Video Understanding Architecture",
    ],
    visual: {
      src: "/images/solutions/solution-ai-automation.webp",
      alt: "GENZ DIGITAL computer vision optical processing pipeline visual",
      captionTitle: "Optics, Calibration & Edge-Ready Inference",
      captionSubtitle: "OpenCV • PyTorch • ONNX Runtime • Edge & Server Compute",
    },
  },
  introduction: {
    eyebrow: "Visual Engineering Reality",
    title:
      "Reliable computer vision is as much about lighting, camera angles, and dataset discipline as it is about neural networks.",
    paragraphs: [
      "Moving computer vision from a notebook prototype to a factory line, warehouse, or commercial site requires solving real physical variables: motion blur, glare, occlusions, shifting angles, and throughput constraints.",
      "Because GENZ DIGITAL works across both software/AI and physical camera/infrastructure engineering, we approach Computer Vision holistically — aligning optical setup, OpenCV preprocessing, PyTorch/ONNX inference models, and operator review interfaces into dependable visual systems.",
    ],
    pillars: [
      {
        title: "Site & Optical Validation First",
        description:
          "We test real camera angles, frame rates, and ambient lighting early so model performance reflects actual operating conditions rather than curated stock photos.",
      },
      {
        title: "Edge or On-Premise Inference Options",
        description:
          "Exporting optimized ONNX Runtime pipelines enables low-latency local inference on Linux servers or edge nodes without streaming raw imagery to external clouds.",
      },
      {
        title: "Clear Precision & Recall Tradeoffs",
        description:
          "We tune alert thresholds transparently with your operations team to balance false positives against missed detections, backed by human verification where needed.",
      },
    ],
  },
  problems: {
    eyebrow: "Operational Challenges Addressed",
    title: "Solving High-Volume Visual Review & Inspection Bottlenecks",
    description:
      "Where calibrated computer vision supports human teams across industrial and operational environments.",
    items: [
      {
        number: "01",
        problem: "Manual Visual Quality Inspection Fatiguing Over Long Shifts",
        resolution:
          "Deploy calibrated camera stations with automated defect or anomaly flagging so quality engineers focus their attention on flagged items.",
      },
      {
        number: "02",
        problem: "High Volumes of Field or Asset Photos Waiting for Manual Sorting",
        resolution:
          "Automate image classification, tagging, and metadata extraction so inspection archives become instantly searchable.",
      },
      {
        number: "03",
        problem: "Difficulty Extracting Structured Counts or Events From Recorded Video",
        resolution:
          "Build batch or near-real-time video understanding pipelines that index key visual events, timestamps, and object occurrences for fast review.",
      },
      {
        number: "04",
        problem: "Cloud Latency or Privacy Concerns With Sending Raw Imagery Off-Site",
        resolution:
          "Run optimized ONNX Runtime and OpenCV inference locally on on-premise Linux servers or segmented facility networks.",
      },
    ],
  },
  capabilities: {
    eyebrow: "Computer Vision Capabilities",
    title: "Five Core Computer Vision Engineering Practices",
    description:
      "Distinguishing standard vision pipeline engineering from domain-specific custom dataset pilots.",
    items: [
      {
        code: "CV 01",
        maturityLabel: "Available Capability",
        title: "Image Recognition",
        description:
          "Automated categorization and tagging of operational, commercial, and asset imagery integrated into web portals and storage pipelines.",
        highlights: [
          "Multi-class image classification & metadata tagging",
          "Quality screening (blur, framing & completeness checks)",
          "API-backed batch or on-upload processing",
        ],
      },
      {
        code: "CV 02",
        maturityLabel: "Available Capability",
        title: "Object Detection",
        description:
          "Locating, bounding, and counting specific items, packages, equipment, or vehicles within images and camera frames.",
        highlights: [
          "OpenCV & PyTorch / ONNX Runtime detection pipelines",
          "Configurable confidence thresholds & region-of-interest masks",
          "Structured JSON bounding outputs for downstream apps",
        ],
      },
      {
        code: "CV 03",
        maturityLabel: "Available Capability",
        title: "Image Analysis",
        description:
          "Programmatic measurement, color/contrast verification, alignment checks, and structured feature extraction from captured imagery.",
        highlights: [
          "Classical OpenCV geometry & hybrid deep-learning workflows",
          "Automated comparison against reference baselines",
          "Structured analytical summaries stored in PostgreSQL",
        ],
      },
      {
        code: "CV 04",
        maturityLabel: "Pilot / Custom Scope",
        title: "Visual Inspection",
        description:
          "Automated surface, packaging, label-presence, or assembly verification designed around controlled industrial lighting and real defect samples.",
        highlights: [
          "Requires site lighting assessment & representative defect samples",
          "Flags suspect units for operator quality review",
          "Optional integration with plant telemetry or alerting dashboards",
        ],
      },
      {
        code: "CV 05",
        maturityLabel: "Pilot / Custom Scope",
        title: "Video Understanding",
        description:
          "Multi-frame temporal analysis over recorded or live video to identify equipment activity, workflow stages, or configurable scene events.",
        highlights: [
          "Frame sampling, object tracking & event timeline indexing",
          "Searchable timestamp markers for rapid operational review",
          "Scoped via pilot validation on site-representative footage",
        ],
      },
    ],
  },
  techStack: {
    eyebrow: "Approved Computer Vision Stack",
    title: "Portable Vision Libraries & On-Premise Inference Tooling",
    description:
      "Built strictly with GENZ DIGITAL's approved computer vision, software, and infrastructure technologies.",
    groups: [
      {
        category: "Computer Vision & Inference",
        role: "Frame preprocessing, model training, and optimized production inference",
        technologies: [
          ...approvedCompanyCapabilities.aiAndVision.computerVisionAndAnalytics,
        ],
      },
      {
        category: "Pipeline Services & Storage",
        role: "Event ingestion, operator review UIs, and structured inspection archives",
        technologies: [
          "Python",
          "TypeScript",
          "Next.js",
          "PostgreSQL",
          "Redis",
          "REST & GraphQL APIs",
        ],
      },
      {
        category: "Runtime & Infrastructure Security",
        role: "Local edge or data center deployment with strict network isolation",
        technologies: [
          ...approvedCompanyCapabilities.aiAndVision.runtimeAndGovernance,
        ],
      },
      {
        category: "Optional Cross-Division Bridges",
        role: "Alignment with surveillance hardware, IoT sensors, and server infrastructure",
        technologies: [
          "Enterprise IT Infrastructure & Data Centers",
          "IoT, MQTT & Hardware Middleware",
          "Biometric, RFID & Smart Attendance Systems",
        ],
      },
    ],
  },
  architectureIllustration: {
    eyebrow: "Technology Architecture Illustration",
    title: "Reference Computer Vision Processing Pipeline",
    description:
      "From optical capture through preprocessing, inference, and operator-verified output.",
    stages: [
      {
        step: "STAGE 01",
        title: "Optical Capture & Calibration",
        component: "IP / Industrial Camera • Image Upload",
        description:
          "Consistent framing, resolution, and lighting capture clean visual inputs from the environment.",
      },
      {
        step: "STAGE 02",
        title: "Preprocessing & ROI Masking",
        component: "OpenCV • Privacy Masking",
        description:
          "Frames are resized, normalized, and masked so only authorized zones enter inference.",
      },
      {
        step: "STAGE 03",
        title: "Model Inference",
        component: "PyTorch • ONNX Runtime (Edge/Server)",
        description:
          "Optimized vision models produce class labels, bounding boxes, or anomaly scores with confidence values.",
      },
      {
        step: "STAGE 04",
        title: "Review & System Integration",
        component: "Dashboard • Alert API • Audit Store",
        description:
          "Flagged items surface for operator verification and sync structured metrics into operational records.",
      },
    ],
    footnote:
      "Reference computer vision architecture. Hardware compute sizing and lighting controls are verified during site discovery.",
  },
  governance: {
    eyebrow: "Capability Clarity, Accuracy & Privacy Governance",
    title: "Realistic Engineering & Privacy-Conscious Visual Processing",
    description:
      "Clear boundaries on what vision systems can reliably guarantee and how visual data should be governed.",
    capabilityClarity: {
      heading: "Available vs. Pilot-Validated Vision Capabilities",
      availablePoints: [
        "Image classification, standard object detection, OpenCV geometric/image analysis, and operator review dashboards.",
        "Local containerized ONNX Runtime inference on approved Linux server or edge hardware.",
      ],
      scopedOrDemoPoints: [
        "Industrial visual inspection for subtle material defects and custom multi-frame video understanding require a scoped pilot using real facility samples and calibrated lighting.",
        "Hardware PLC rejection triggers or proprietary machine-line hooks are evaluated individually during site discovery.",
      ],
    },
    accuracyAndLimits: {
      heading: "Environmental Conditions Directly Impact Accuracy",
      body: "No computer vision system delivers 100% accuracy under arbitrary lighting, occlusion, weather, or novel unseen defects. We design explicit confidence thresholds, human-in-the-loop QA stations for critical inspections, and documented operating envelopes (lighting, camera distance, resolution) so reliability stays predictable.",
    },
    privacyAndLawfulUse: {
      heading: "Privacy-Conscious Implementation & Lawful-Use Considerations",
      intro:
        "Visual processing systems must respect individual privacy, organizational governance, and applicable legal standards.",
      principles: [
        "Apply Region-of-Interest (ROI) masking and privacy zones to exclude non-relevant public or personal areas prior to analysis.",
        "Process imagery locally on on-premise infrastructure where required to prevent unnecessary external transfer of visual data.",
        "Enforce data minimization and configurable retention policies — storing structured metadata rather than retaining raw images indefinitely when not required.",
        "Restrict access to captured visual archives via Role-Based Access Control (RBAC), segmented networks, and audit logging.",
        "Deploying organizations remain responsible for ensuring lawful purpose, workplace/site notices, and compliance with applicable local and sector regulations.",
      ],
    },
  },
  process: {
    eyebrow: "Computer Vision Delivery Process",
    title: "Validating Optical Reality Before Scaling Deployment",
    description:
      "A rigorous six-stage workflow designed specifically for visual AI reliability.",
    steps: [
      {
        step: "01",
        title: "Site & Visual Requirements Discovery",
        detail:
          "Assess lighting, camera mounting, object speed, resolution needs, and privacy boundaries.",
      },
      {
        step: "02",
        title: "Sample Capture & Dataset Review",
        detail:
          "Collect representative normal and exception samples under real operating conditions to confirm feasibility.",
      },
      {
        step: "03",
        title: "Model Prototyping & Threshold Tuning",
        detail:
          "Evaluate OpenCV and PyTorch/ONNX models on held-out test sets and calibrate precision/recall thresholds.",
      },
      {
        step: "04",
        title: "Inference Pipeline & Review UI Build",
        detail:
          "Package containerized inference services alongside an intuitive operator review and audit portal.",
      },
      {
        step: "05",
        title: "On-Site Calibration & Shadow Testing",
        detail:
          "Run live shadow verification under shift changes and varying ambient lighting to validate stability.",
      },
      {
        step: "06",
        title: "Production Rollout & Handover",
        detail:
          "Deliver operating envelopes, maintenance checklists, and optional ongoing model-tuning support where agreed.",
      },
    ],
  },
  industries: {
    eyebrow: "Business Use Cases",
    title: "Applied Visual Intelligence Across Operations",
    description:
      "Examples of how organizations apply computer vision responsibly.",
    useCases: [
      {
        industry: "Manufacturing & Packaging",
        scenario:
          "Checking label presence, package completeness, or visible assembly consistency at controlled inspection points.",
        outcomeFocus: "Assisted quality assurance & defect logging",
      },
      {
        industry: "Warehousing & Logistics",
        scenario:
          "Automated carton counting, dock bay occupancy checks, and photo-based parcel condition indexing.",
        outcomeFocus: "Faster receiving verification & visual audit trails",
      },
      {
        industry: "Construction & Industrial Sites",
        scenario:
          "Non-identifying safety-zone checks (e.g., helmet/vest presence in designated work zones) to support safety officers.",
        outcomeFocus: "Proactive workplace safety awareness",
      },
      {
        industry: "Retail & Merchandising",
        scenario:
          "Shelf-availability photo analysis and catalog image quality verification across branches.",
        outcomeFocus: "Consistent product presentation & stock checks",
      },
      {
        industry: "Agriculture & Processing",
        scenario:
          "Pilot-scoped visual sorting and size or color grading assistance under controlled conveyor lighting.",
        outcomeFocus: "Consistent grading assistance",
      },
      {
        industry: "Infrastructure & Facilities",
        scenario:
          "Organizing routine visual maintenance inspection photos and flagging visible equipment anomalies for review.",
        outcomeFocus: "Faster facility inspection documentation",
      },
    ],
  },
  showcase: {
    eyebrow: "Reference Demonstrations",
    title: "Sample Computer Vision Blueprints",
    description:
      "Clearly labeled architectural demonstrations illustrating GENZ DIGITAL's visual AI pipeline design.",
    notice:
      "These showcase cards are sample architectural demonstrations prepared to illustrate our computer vision methodology. Authorized client deployments are published only with explicit approval.",
    items: [
      {
        title: "Conveyor Packaging & Label Presence Inspection Pilot",
        domain: "Visual Inspection",
        summary:
          "A demonstration fixed-camera inspection station using controlled LED lighting and ONNX Runtime inference to flag missing labels or misaligned seals for line-operator review.",
        keyComponents: [
          "Calibrated OpenCV region crop & glare normalization",
          "Low-latency local ONNX Runtime inference on Linux edge host",
          "Operator review screen logging flagged frames & timestamps",
        ],
        tags: ["OpenCV", "ONNX Runtime", "Edge Inference", "Linux"],
      },
      {
        title: "Field Asset Photo Classification & Quality Checker",
        domain: "Image Recognition",
        summary:
          "A demonstration upload service that screens incoming field-inspection images for blur or poor framing, categorizes equipment types automatically, and indexes records in PostgreSQL.",
        keyComponents: [
          "Automated image sharpness & framing pre-check",
          "Structured classification tags returned via REST API",
          "Searchable gallery portal built in Next.js",
        ],
        tags: ["Python", "PyTorch", "Next.js", "PostgreSQL"],
      },
      {
        title: "Recorded Operations Video Event Indexer",
        domain: "Video Understanding",
        summary:
          "A reference batch analysis pipeline indexing long facility recordings by configurable object or activity events so supervisors can jump directly to relevant clips.",
        keyComponents: [
          "Configurable frame-sampling & object-tracking workflow",
          "Privacy-zone masking applied before frame processing",
          "Timestamped event index with role-governed playback",
        ],
        tags: ["OpenCV", "Python", "Privacy Masking", "RBAC"],
      },
    ],
  },
  faqs: {
    eyebrow: "Computer Vision FAQ",
    title: "Key Technical Questions Answered",
    description:
      "Straightforward answers on camera requirements, custom training data, local hosting, and privacy.",
    items: [
      {
        question:
          "Can computer vision run on our existing cameras, or do we need new hardware?",
        answer:
          "It depends on resolution, frame rate, mounting angle, and lighting. During discovery we inspect sample frames from your existing cameras to confirm whether they provide sufficient visual detail before recommending any hardware upgrades.",
      },
      {
        question: "How does visual inspection handle rare or brand-new defect types?",
        answer:
          "Supervised models recognize defect patterns represented in training data, while anomaly-detection approaches flag deviations from normal baselines. In both cases, we calibrate operating limits transparently and keep human quality engineers in the verification loop.",
      },
      {
        question: "Does raw video or image data have to leave our facility?",
        answer:
          "No. We can architect containerized OpenCV and ONNX Runtime pipelines to execute entirely on on-premise Linux servers or local edge nodes inside your segmented network.",
      },
      {
        question:
          "What is the difference between Computer Vision and Video Analytics?",
        answer:
          "Computer Vision covers broad image recognition, object detection, image analysis, visual inspection, and video understanding across photos and video, whereas Video Analytics specializes in continuous multi-camera operational metrics such as people counting, occupancy, queue monitoring, intrusion rules, and traffic analytics.",
      },
      {
        question: "How do you address privacy when analyzing images or video?",
        answer:
          "We design privacy controls directly into the pipeline: ROI masking, local on-premise processing, storing structured counts/events rather than unnecessary raw frames, role-based access, and clear retention limits.",
      },
    ],
  },
  related: {
    eyebrow: "Related Engineering Services",
    title: "Connect Computer Vision With Surveillance & Edge Systems",
    description:
      "Pair visual intelligence with live video analytics, IP camera systems, or industrial IoT.",
    refs: [
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "intelligent-video-analytics",
      },
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "ai-solutions",
      },
      {
        divisionSlug: "ai-intelligent-automation",
        serviceSlug: "ai-automation",
      },
      {
        divisionSlug: "physical-security-surveillance",
        serviceSlug: "customized-cctv-solutions",
      },
      {
        divisionSlug: "iot-smart-automation",
        serviceSlug: "industrial-iot",
      },
      {
        divisionSlug: "data-center-infrastructure",
        serviceSlug: "server-storage-solutions",
      },
    ],
  },
  cta: {
    eyebrow: "Computer Vision Feasibility Review",
    title: "Want to Test Whether Computer Vision Fits Your Visual Workflow?",
    description:
      "Share sample imagery or describe your inspection or analysis scenario with GENZ DIGITAL's engineering team for an objective technical assessment.",
    primaryLabel: "Get a Free Consultation",
    secondaryLabel: "Explore Video Analytics",
    secondaryHref: "/services/video-analytics",
  },
};
