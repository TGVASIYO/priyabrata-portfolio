export interface ProjectModuleStatus {
  label: string;
  state: "Implemented" | "Experimental" | "In Development";
  detail: string;
}

export interface ProjectModuleGroup {
  code: string;
  title: string;
  items: string[];
}

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  role: string;
  period: string;
  tagline?: string;
  summary: string;
  longDescription: string;
  image: string;
  imageAlt: string;
  accent: "blue" | "purple" | "cyan";
  highlights: string[];
  responsibilities: string[];
  stack: { category: string; tech: string }[];
  tags: string[];
  architectureFlow?: string[];
  modalityStatus?: ProjectModuleStatus[];
  moduleGroups?: ProjectModuleGroup[];
  repoUrl?: string;
  demoUrl?: string;
}

export interface OtherProject {
  title: string;
  category: string;
  status: "Completed" | "In Progress" | "Proposed" | "Exploring";
  description: string;
  tags: string[];
}

export const PROFILE = {
  name: "Priyabrata Patra",
  initials: "PP",
  role: "AI & Software Developer",
  headline: "Building intelligent systems with AI, ML & Software Engineering.",
  tagline: "Turning ideas into intelligent, practical solutions.",
  shortIntro:
    "Integrated M.Tech Artificial Intelligence student at VIT Bhopal University crafting backend-driven AI applications, local LLM voice pipelines, and reliable software architectures.",
  location: "Bhubaneswar, India",
  university: "VIT Bhopal University",
  degree: "Integrated M.Tech in Artificial Intelligence",
  school: "School of Artificial Intelligence",
  stage: "2nd Year · 3rd Semester",
  cgpa: "8.67",
  graduation: "2025 – 2030",
  email: "priyabratapatra69@gmail.com",
  phone: "+91 6370165040",
  github: {
    handle: "TGVASIYO",
    url: "https://github.com/TGVASIYO",
  },
  linkedin: {
    handle: "in/priyabrata-patra-bb47b0366",
    url: "https://www.linkedin.com/in/priyabrata-patra-bb47b0366",
  },
  // Portrait photo saved in public/images/avatar.jpg
  avatarUrl: "/images/avatar.jpg",
  aboutParagraphs: [
    "I am Priyabrata Patra, an Integrated M.Tech student specializing in Artificial Intelligence at VIT Bhopal University. I focus on building intelligent software solutions and exploring how applied AI can solve practical, real-world problems.",
    "My work spans machine learning, generative AI, backend API engineering, and intelligent automation. I enjoy integrating pretrained deep learning models into clean modular architectures, running local LLMs for privacy-first apps, and collaborating on team builds that bridge research and engineering.",
    "Outside the classroom, I stay active in university tech communities while steadily sharpening my core programming, system design, and problem-solving fundamentals.",
  ],
  interests: [
    "AI Engineering",
    "Machine Learning",
    "Generative AI",
    "Backend Systems",
  ],
};

export const STATS = [
  { value: "8.67", label: "Current CGPA", sub: "VIT Bhopal University" },
  { value: "03", label: "Featured Builds", sub: "AI, Voice & Backend" },
  { value: "2030", label: "Integrated M.Tech", sub: "CSE (AI) · 2025–2030" },
  { value: "OCI", label: "Oracle Certified", sub: "AI Foundations 2025" },
];

export const PILLARS = [
  {
    title: "AI & Deep Learning Systems",
    description:
      "Integrating pretrained detection and inference models into structured Python pipelines with careful evaluation.",
    accent: "blue",
  },
  {
    title: "Local Generative AI & Voice",
    description:
      "Building private, offline-first experiences combining Ollama, local LLMs, wake-word triggers, and STT/TTS pipelines.",
    accent: "purple",
  },
  {
    title: "FastAPI Backend Engineering",
    description:
      "Designing modular REST APIs, real-time WebSocket alerts, audit logs, and relational database workflows.",
    accent: "cyan",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Programming Languages",
    description: "Core languages used across coursework, DSA, and application builds.",
    items: [
      { name: "Python" },
      { name: "C++" },
      { name: "C" },
      { name: "Java", note: "Foundations" },
    ],
  },
  {
    title: "AI & Machine Learning",
    description: "Applied modeling, local LLMs, and multimodal evaluation.",
    items: [
      { name: "Machine Learning" },
      { name: "Deep Learning" },
      { name: "Generative AI" },
      { name: "LLMs" },
      { name: "Computer Vision" },
      { name: "AI Model Evaluation" },
      { name: "RAG", note: "Exploring" },
    ],
  },
  {
    title: "Backend & Databases",
    description: "APIs, real-time messaging, and persistent storage.",
    items: [
      { name: "FastAPI" },
      { name: "REST APIs" },
      { name: "WebSockets" },
      { name: "Python Backend" },
      { name: "OpenAPI" },
      { name: "SQLite" },
      { name: "MySQL" },
    ],
  },
  {
    title: "Data & Analytics",
    description: "Data preparation, exploratory analysis, and dashboard storytelling.",
    items: [
      { name: "Data Cleaning" },
      { name: "Exploratory Data Analysis" },
      { name: "Data Visualization" },
      { name: "Tableau Public" },
      { name: "Excel" },
    ],
  },
  {
    title: "Tools & Cloud Platforms",
    description: "Ecosystem used to train, run, version, and deploy projects.",
    items: [
      { name: "PyTorch" },
      { name: "Ollama" },
      { name: "OpenCV" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Oracle Cloud (OCI)" },
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "deepshield-ai",
    title: "DeepShield AI",
    subtitle: "AI-Generated Content Detection System",
    category: "AI / ML",
    status: "Ongoing Development",
    role: "Backend & ML Integration Developer",
    period: "2026",
    summary:
      "Multimodal AI content detection platform built to identify AI-generated and manipulated digital media across images, video, and audio using modular FastAPI pipelines.",
    longDescription:
      "DeepShield AI is an artificial intelligence-based verification platform designed to evaluate whether digital media is authentic or synthetically generated. The backend follows a modular detection architecture built around Python, FastAPI, and PyTorch so each media modality can be loaded, tested, and scored independently.",
    image: "/images/deepshield.jpg",
    imageAlt: "Abstract dark glass media verification scanner visual for DeepShield AI",
    accent: "blue",
    highlights: [
      "Integrated pretrained Smaug AI Image Detector (~910 MB model weights) outputting AI probability scores.",
      "Built experimental frame-based video analysis pipeline using MARS and OpenCV.",
      "Architected modular FastAPI REST endpoints ready for frontend integration.",
    ],
    responsibilities: [
      "Backend architecture and modular API design using Python and FastAPI.",
      "Integration and local configuration of pretrained AI detection models.",
      "Image detection pipeline producing calibrated AI probability outputs.",
      "Experimental video frame extraction and detection testing with MARS.",
      "Model evaluation against real-world and AI-generated media samples.",
    ],
    stack: [
      { category: "Language", tech: "Python" },
      { category: "Backend", tech: "FastAPI · REST APIs" },
      { category: "Deep Learning", tech: "PyTorch" },
      { category: "Image Model", tech: "Smaug AI Image Detector (~910 MB)" },
      { category: "Video Pipeline", tech: "MARS (Experimental)" },
      { category: "Vision Processing", tech: "OpenCV" },
    ],
    tags: ["Python", "FastAPI", "PyTorch", "OpenCV", "Smaug Detector", "MARS"],
    modalityStatus: [
      {
        label: "Image Detection",
        state: "Implemented",
        detail: "Pretrained Smaug AI Image Detector integrated; returns probability scores via REST API.",
      },
      {
        label: "Video Detection",
        state: "Experimental",
        detail: "Frame-based MARS pipeline experimentally integrated and tested on sample clips.",
      },
      {
        label: "Audio Detection",
        state: "In Development",
        detail: "Planned multimodal extension; architecture prepared pending full implementation & evaluation.",
      },
    ],
    architectureFlow: [
      "Media Upload (REST)",
      "Modular Router",
      "OpenCV Preprocessing",
      "Pretrained Detector",
      "AI Probability Score",
    ],
  },
  {
    id: "aura",
    title: "AURA",
    subtitle: "Private Offline AI Desktop Assistant",
    category: "Generative AI",
    status: "Team Project",
    role: "Voice Module Developer (STT + TTS)",
    period: "2026",
    tagline: "Private by design. Natural by default.",
    summary:
      "An offline desktop AI companion powered by locally hosted Qwen3-4B via Ollama, featuring natural voice interaction, wake-word detection, SQLite memory, and a Live2D animated avatar.",
    longDescription:
      "AURA rethinks personal assistants without cloud dependency. Every conversation runs locally on-device for privacy and low latency, pairing a local language model with real-time speech recognition, synthesized voice responses, and an emotion-aware 2D avatar.",
    image: "/images/aura.jpg",
    imageAlt: "Luminous frosted-glass acoustic orb visual representing AURA offline voice assistant",
    accent: "purple",
    highlights: [
      "Built the Speech-to-Text (STT) and Text-to-Speech (TTS) voice interaction module.",
      "Powered locally by Qwen3-4B through Ollama with zero external cloud calls.",
      "Designed around wake phrase \"Hey AURA\" (openWakeWord), Live2D avatar, and SQLite state.",
    ],
    responsibilities: [
      "Voice input capture and Speech-to-Text (STT) pipeline integration.",
      "Text-to-Speech (TTS) integration for natural spoken responses.",
      "Real-time voice conversation loop wiring into the assistant core.",
      "Coordinating offline audio flow with team avatar and LLM components.",
    ],
    stack: [
      { category: "Local LLM", tech: "Qwen3-4B" },
      { category: "Model Runtime", tech: "Ollama" },
      { category: "Core Integration", tech: "Python" },
      { category: "Voice Input / Output", tech: "STT & TTS Pipelines" },
      { category: "Wake Word", tech: "openWakeWord (\"Hey AURA\")" },
      { category: "Avatar & Storage", tech: "Live2D · SQLite" },
    ],
    tags: ["Python", "Ollama", "Qwen3-4B", "STT / TTS", "openWakeWord", "Live2D", "SQLite"],
    architectureFlow: [
      "User Voice Input",
      "Speech-to-Text",
      "Qwen3-4B (Ollama)",
      "Text-to-Speech",
      "Voice + Live2D Avatar",
    ],
  },
  {
    id: "genesis-2026",
    title: "GENESIS 2026",
    subtitle: "Backend Engineering · VIT Bhopal Samvitya 2026",
    category: "Backend Engineering",
    status: "Team Project",
    role: "Backend Module Developer (M3 & M7)",
    period: "2026",
    summary:
      "Engineered core wallet management (M3) and administrative dashboard backend modules (M7) with FastAPI REST endpoints, audit logs, telemetry, and real-time WebSocket alerts.",
    longDescription:
      "For VIT Bhopal Samvitya 2026's collaborative platform GENESIS 2026, I owned two mission-critical backend modules covering transactional wallet lifecycle operations and full real-time administrative observability and control endpoints.",
    image: "/images/genesis.jpg",
    imageAlt: "Isometric dark frosted-glass backend architecture modules connected by glowing fiber conduits",
    accent: "cyan",
    highlights: [
      "Built M3 Wallet Management covering bootstrap, balance ops, top-ups, history, and freeze controls.",
      "Engineered M7 Admin Backend with telemetry, audit search, WebSocket alerts, and era controls.",
      "Documented and exposed clean REST endpoints with FastAPI and OpenAPI specs.",
    ],
    responsibilities: [
      "Wallet initialization, bootstrap, balance management, and transaction history APIs.",
      "Administrative top-up, wallet freeze, and leaderboard-related freeze controls.",
      "Admin telemetry overview, trade & audit log search, and alert management.",
      "WebSocket alert streams, jitter/price overrides, whale simulation, and pause/resume endpoints.",
    ],
    stack: [
      { category: "Language", tech: "Python" },
      { category: "Framework", tech: "FastAPI" },
      { category: "Interfaces", tech: "REST APIs · WebSockets · OpenAPI" },
      { category: "Persistence", tech: "SQLite / Database Integration" },
      { category: "Collaboration", tech: "Git · GitHub" },
    ],
    tags: ["Python", "FastAPI", "REST APIs", "WebSockets", "OpenAPI", "SQLite"],
    moduleGroups: [
      {
        code: "M3",
        title: "Wallet Management",
        items: [
          "Wallet initialization & bootstrap",
          "Transaction history endpoints",
          "Admin wallet top-ups",
          "User balance management",
          "Wallet freezing controls",
          "Leaderboard freeze integration",
        ],
      },
      {
        code: "M7",
        title: "Admin Dashboard Backend",
        items: [
          "Telemetry & overview endpoints",
          "User info & balance management",
          "Trade & audit log search",
          "Alert & WebSocket live alerts",
          "Jitter config & price overrides",
          "Whale simulation & era controls",
        ],
      },
    ],
  },
];

export const OTHER_PROJECTS: OtherProject[] = [
  {
    title: "Factory Downtime & Machine Health Analysis",
    category: "Data Analytics",
    status: "Completed",
    description:
      "Built interactive dashboards analyzing unhealthy downtime across factories and machine types, highlighting high-risk equipment with comparative bar charts and filters for maintenance planning.",
    tags: ["Tableau Public", "Excel", "EDA", "Dashboarding"],
  },
  {
    title: "Bank Management System",
    category: "Software Engineering",
    status: "Completed",
    description:
      "Database-driven application handling customer account lifecycle, deposits, withdrawals, and transaction history using Python integrated directly with MySQL.",
    tags: ["Python", "MySQL", "Database Design"],
  },
  {
    title: "Weather Forecast Application",
    category: "Desktop GUI",
    status: "Completed",
    description:
      "Lightweight desktop weather forecasting interface crafted with Python and Tkinter, focused on clean usability and quick forecast lookup.",
    tags: ["Python", "Tkinter", "GUI"],
  },
  {
    title: "CivicGuide AI",
    category: "Applied AI Concept",
    status: "Proposed",
    description:
      "Exploring an AI-powered civic information assistant grounded in Retrieval-Augmented Generation (RAG) or ontology-based agent workflows.",
    tags: ["RAG", "Agents", "Concept Stage"],
  },
  {
    title: "RAG-Based Applications",
    category: "Research & Learning",
    status: "Exploring",
    description:
      "Actively studying document chunking, vector retrieval, and grounded question answering architectures to bridge local LLMs with structured knowledge.",
    tags: ["RAG", "Embeddings", "LLMs"],
  },
];

export const EDUCATION = [
  {
    degree: "Integrated M.Tech, Computer Science & Engineering (AI)",
    institution: "VIT Bhopal University",
    detail: "School of Artificial Intelligence · 2nd Year / 3rd Semester",
    period: "2025 – 2030",
    score: "CGPA: 8.67",
    current: true,
  },
  {
    degree: "Class XII (CBSE)",
    institution: "Demonstration Multipurpose School, RIE (BBSR)",
    detail: "Senior Secondary Education",
    period: "2022 – 2024",
    score: "76.2%",
    current: false,
  },
  {
    degree: "Class X (CBSE)",
    institution: "Demonstration Multipurpose School, RIE (BBSR)",
    detail: "Secondary Education",
    period: "2012 – 2022",
    score: "86.6%",
    current: false,
  },
];

export const CERTIFICATIONS = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    year: "2025",
    badge: "Certified",
    highlights: [
      "Core AI/ML concepts, neural networks, and generative AI fundamentals.",
      "Familiarity with OCI AI Services, practical use cases, and responsible AI principles.",
    ],
  },
  {
    title: "Deloitte Australia Data Analytics Job Simulation",
    issuer: "Deloitte · Forage",
    year: "Verified",
    badge: "Completed",
    highlights: [
      "Completed practical simulation tasks in data analysis and forensic technology.",
      "Created an interactive Tableau dashboard and used Excel for classification & insights.",
    ],
  },
  {
    title: "ISRO AI/ML Learning Module",
    issuer: "ISRO",
    year: "Module 2",
    badge: "Learning",
    highlights: [
      "Completed Module 2 focused on foundational artificial intelligence and machine learning concepts.",
    ],
  },
];

export const CAMPUS_ACTIVITIES = [
  {
    org: "GenAI Community",
    role: "Active Member",
    note: "Participated in generative AI initiatives and interview prep centered on AURA and applied GenAI.",
  },
  {
    org: "AI Innovator",
    role: "Core Team",
    note: "Contributing to peer learning, technical collaboration, and AI community events at VIT Bhopal.",
  },
  {
    org: "Edu4U",
    role: "Technical Team",
    note: "Supporting technical execution and student-focused learning resources.",
  },
  {
    org: "Android Club",
    role: "Club Member",
    note: "Engaging with developer workshops and cross-domain engineering teams on campus.",
  },
];
