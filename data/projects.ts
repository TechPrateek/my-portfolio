export interface Project {
  id: string;
  num: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  longDescription: string;
  features: string[];
  architectureHighlights: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl: string;
  year: string;
  accentGlow: string;
  featured: boolean;
  metrics: { label: string; value: string }[];
}

export const projects: Project[] = [
  {
    id: "kisanshieldai",
    num: "01",
    title: "KISANSHIELD AI",
    category: "AgriTech / AWS Serverless Weather Intelligence",
    tagline: "Bilingual (English / Hindi) crop-stage weather risk intelligence & offline-first PWA for Indian farmers.",
    description:
      "Built for AWS Winter Hacks 2026, KisanShield AI translates hyper-local forecasts into stage-aware weather exposure alerts across 8 major Indian crops with Amazon Bedrock guidance and offline PWA caching.",
    longDescription:
      "Smallholder farmers face crop losses from frost, terminal heat stress, unseasonal rainfall, and lodging winds that generic weather apps ignore. KisanShield AI pairs a React/TypeScript offline-first Progressive Web App with an AWS Serverless backend (API Gateway, AWS Lambda Node.js 22 arm64, DynamoDB, Amazon Bedrock Nova Lite with deterministic fallback, and optional SNS/EventBridge alerts) to monitor multi-plot farms in English and Hindi with voice summaries.",
    features: [
      "Crop Risk Engine evaluating 8 crops (Wheat, Rice, Potato, Mustard, etc.) across 5 growth stages",
      "Zero-refresh bilingual English / Hindi (Devanagari) UI with Web Speech API voice input & summaries",
      "Hyper-local 7-day weather & 24-hour forecast charts via Open-Meteo Geocoding & GPS",
      "Multi-plot My Farms tracker backed by localStorage Guest Mode & DynamoDB Cloud Mode",
      "Farming Assistant powered by Amazon Bedrock (Nova Lite) with deterministic local fallback",
      "Offline-first PWA with Service Worker app-shell caching, Low-Data Mode & LIVE/CACHED/DEMO states",
      "Side-by-side Crop Exposure Comparison & hypothetical Weather Risk Simulator",
    ],
    architectureHighlights: [
      "AWS Serverless SAM infrastructure: API Gateway + Node.js 22 arm64 Lambda handlers",
      "Amazon DynamoDB PAY_PER_REQUEST tables for isolated farm plots and alert state",
      "Amazon Bedrock Converse API integration with rule-based agrometeorological fallback",
      "React + Vite + Tailwind CSS PWA with resilient rural network caching and reconnect retries",
    ],
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "AWS Lambda", "DynamoDB", "Amazon Bedrock", "PWA"],
    liveUrl: "https://kishanshieldai.vercel.app",
    githubUrl: "https://github.com/TechPrateek/KisanShieldAi",
    year: "2026",
    accentGlow: "rgba(34, 197, 94, 0.18)",
    featured: true,
    metrics: [
      { label: "Crops × Stages", value: "8 × 5 Matrix" },
      { label: "Languages", value: "EN + HI Voice" },
      { label: "Backend", value: "AWS Serverless" },
    ],
  },
  {
    id: "krikbuzzlive",
    num: "02",
    title: "KRIKBUZZ LIVE",
    category: "Real-Time Sports / WebSockets & AI Commentary",
    tagline: "Real-time cricket match centre with WebSocket ball-by-ball streaming, predictions, AI commentary & Web Push alerts.",
    description:
      "A high-concurrency live match platform delivering ball-by-ball WebSocket updates with gap-free reconnect replay, over predictions, rate-limited fan chat, and dual-provider AI commentary.",
    longDescription:
      "Krikbuzz Live engineers real-time sports fan engagement from scratch without heavy ORMs. Powered by an Express + WebSocket (ws) hub and Neon PostgreSQL, it streams live deliveries every 3 seconds with sequence-based reconnect replay, scores automated over predictions, moderates fan chat with AI, generates grounded commentary with Cloudflare Workers AI / Google Gemini failover, and delivers VAPID Web Push wicket alerts. Verified under a 50-client sustained 5-minute WebSocket load test with 4,946/4,946 deliveries (100% delivery, 0 duplicates, 133 ms avg latency).",
    features: [
      "Live ball-by-ball WebSocket hub (ws) with sequence-based gap-free reconnect replay",
      "Over Predictions & Leaderboard with automatic scoring on over completion (10/3/0 pts)",
      "Dual-provider AI Ball Commentary with PostgreSQL caching & Cloudflare AI / Gemini failover",
      "Grounded 'Ask the Match' Q&A strictly from PostgreSQL match facts + voice input/read-aloud",
      "Rate-limited Fan Chat (5 msgs/10s) with whole-word filtering & AI abuse moderation",
      "Automated 3-bullet Innings Summaries & opt-in VAPID Web Push wicket alerts",
      "Installable offline PWA shell caching the latest public scorecard",
    ],
    architectureHighlights: [
      "Node.js + Express + ws WebSocket fan-out hub load-tested at 50 concurrent clients (100% delivery)",
      "Raw SQL / pg driver on Neon PostgreSQL with JWT auth and zero-ORM low-latency queries",
      "Resilient AI router using native fetch + AbortController across Cloudflare Workers AI & Gemini",
      "React 18 + Vite 5 frontend with build-time Service Worker and Web Push subscription manager",
    ],
    techStack: ["React", "JavaScript", "Node.js", "Express", "WebSockets", "PostgreSQL", "Cloudflare AI", "Gemini API"],
    liveUrl: "https://frontend-sandy-zeta-affiiuywfj.vercel.app",
    githubUrl: "https://github.com/TechPrateek/KrikbuzzLive",
    year: "2026",
    accentGlow: "rgba(16, 185, 129, 0.18)",
    featured: true,
    metrics: [
      { label: "Load Test", value: "50 Clients 100%" },
      { label: "Avg Latency", value: "133 ms WS" },
      { label: "AI Failover", value: "CF + Gemini" },
    ],
  },
  {
    id: "scamguardai",
    num: "03",
    title: "SCAMGUARD AI",
    category: "AI Risk Intelligence & Abuse Ring Sentinel",
    tagline: "Hybrid AI defense system uniting graph topology, machine learning, and explainable AI to crush organized payment syndicates.",
    description:
      "Built for the Razorpay AI Buildathon 2026, ScamGuardAi pioneers a 4-pillar risk intelligence architecture combining BFS Graph Clustering, 10D Logistic Regression ML, and GenAI investigation.",
    longDescription:
      "Traditional payment fraud solutions evaluate transactions in isolation, leaving merchants vulnerable to organized multi-identity syndicates that share emulators, rotate residential IPs, and launch scripted checkout bursts. ScamGuardAi uncovers coordinated abuse using Breadth-First Search (BFS) graph connected components, extracts 10-dimensional topological feature vectors, calculates exact abuse probabilities via L2 Logistic Regression with mathematical feature attribution, enforces immutable deterministic policy guardrails, and synthesizes plain-English briefings for merchants.",
    features: [
      "Multi-hop BFS Graph Intelligence discovering latent cross-account abuse rings",
      "10-Dimensional Topological Feature Extraction (Density, Shared Devices, Burst Velocity)",
      "Trained L2 Logistic Regression ML model with exact driver mathematical attribution",
      "Deterministic Policy Engine enforcing strict action boundaries (Quarantine, Review, Monitor)",
      "Generative AI Fraud Investigator synthesizing plain-English syndicate briefings",
      "Real-time mitigation actions (Quarantine Ring, Hold Orders, Merchant Override)",
      "Interactive Attack Simulator testing synthetic coordinated syndicate rings",
    ],
    architectureHighlights: [
      "Next.js App Router + TypeScript full-stack reactive architecture",
      "Scikit-learn trained mathematical model exported to zero-overhead JSON production runtime",
      "High-performance interactive SVG topological graph visualization engine",
      "Strict deterministic policy isolation preventing autonomous blocking errors",
    ],
    techStack: ["Next.js", "React 19", "TypeScript", "Machine Learning", "Graph ML", "Scikit-Learn", "Tailwind CSS"],
    liveUrl: "https://scamguardai.vercel.app",
    githubUrl: "https://github.com/TechPrateek/ScamGuardAi",
    year: "2026",
    accentGlow: "rgba(244, 63, 94, 0.18)",
    featured: true,
    metrics: [
      { label: "Model Accuracy", value: "100.0%" },
      { label: "ML Attribution", value: "10-D Exact" },
      { label: "Detection Scope", value: "Multi-Hop" },
    ],
  },
  {
    id: "physioconnect",
    num: "04",
    title: "PHYSIOCONNECT",
    category: "Healthcare / Physiotherapy Platform",
    tagline: "Digital workflow and tele-rehabilitation system connecting therapists & patients.",
    description:
      "A modern digital platform designed around specialized physiotherapy clinical workflows, interactive treatment recovery plans, and structured patient-clinician interactions.",
    longDescription:
      "PhysioConnect modernizes patient physical therapy by structuring asynchronous consultations, dynamic recovery milestone tracking, and exercise regimen compliance. Built with strict privacy boundaries and a modular PostgreSQL database, it enables practitioners to prescribe tailored physical exercises, log kinematic progress, and minimize clinic re-admission rates.",
    features: [
      "Patient appointment scheduling and clinician calendar sync",
      "Custom physiotherapy exercise prescription modules",
      "Visual recovery milestone & rehabilitation progress tracking",
      "Secure patient consultation logging and historical records",
      "Interactive patient intake and pain-mapping questionnaires",
      "Responsive clinician dashboard for multi-patient telemetry",
      "Better-Auth authentication with Razorpay payment gateway integration",
    ],
    architectureHighlights: [
      "Next.js 15 full-stack architecture with zero-latency Server Actions",
      "Prisma ORM enforcing strict relational patient-therapist data boundaries",
      "PostgreSQL with indexed queries for longitudinal recovery analytics",
      "Clean modular component library with accessible WCAG-compliant design",
    ],
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Better-Auth", "Razorpay", "Tailwind CSS"],
    liveUrl: "https://physioconnect-xi.vercel.app",
    githubUrl: "https://github.com/TechPrateek/physioconnect",
    year: "2025",
    accentGlow: "rgba(16, 185, 129, 0.18)",
    featured: true,
    metrics: [
      { label: "Workflows", value: "Automated" },
      { label: "Stack", value: "Full Stack" },
      { label: "Data Integrity", value: "100% ACID" },
    ],
  },
  {
    id: "mechonway",
    num: "05",
    title: "MECHONWAY",
    category: "Roadside Assistance Platform",
    tagline: "On-demand breakdown assistance with real-time geospatial mechanic dispatching.",
    description:
      "A web-based on-demand roadside breakdown assistance platform connecting stranded motorists with nearby verified mechanics using high-accuracy location-based matching.",
    longDescription:
      "MechOnWay eliminates roadside vulnerability by engineering a reliable, low-latency dispatch engine. Stranded drivers can pinpoint their GPS location, request specialized vehicle assistance (towing, battery jump, tire repair, mechanical diagnostics), and receive verified mechanic matching in minutes with real-time tracking, transparent fare estimation, and end-to-end admin orchestration.",
    features: [
      "GPS Geolocation Capture & Reverse Geocoding",
      "Proximity-based nearest mechanic matching algorithm",
      "Real-time status updates and arrival estimation",
      "Transparent upfront pricing and service categorization",
      "Role-based secure authentication (User, Mechanic, Admin)",
      "Centralized admin management & telemetry dashboard",
      "Scalable relational schema design with Prisma & PostgreSQL",
    ],
    architectureHighlights: [
      "Next.js App Router for high-performance server-rendered UI",
      "PostgreSQL + Prisma ORM for type-safe geospatial indexing and transactions",
      "Node.js micro-service endpoints for dispatch coordination",
      "Optimistic UI updates for high reliability under weak network conditions",
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Tailwind CSS"],
    liveUrl: "https://main.d1vqbdcnkkxe6z.amplifyapp.com/",
    githubUrl: "https://github.com/TechPrateek/MechOnWay",
    year: "2025",
    accentGlow: "rgba(245, 158, 11, 0.18)",
    featured: true,
    metrics: [
      { label: "Dispatch Precision", value: "< 50m" },
      { label: "Latency", value: "Sub-100ms" },
      { label: "Architecture", value: "Type-Safe" },
    ],
  },
];
