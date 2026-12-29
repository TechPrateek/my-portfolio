export interface TimelineItem {
  year: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  type: "Education" | "Engineering" | "Competitive" | "Focus";
}

export const journeyTimeline: TimelineItem[] = [
  {
    year: "Dec 2026",
    period: "AWS Winter Hacks & Real-Time Systems",
    title: "Serverless AgriTech & High-Concurrency WebSockets",
    subtitle: "KisanShield AI & Krikbuzz Live",
    description:
      "Architected KisanShield AI for AWS Winter Hacks 2026 using AWS Lambda (Node.js 22), DynamoDB, Amazon Bedrock, and an offline-first bilingual PWA. Built Krikbuzz Live with a custom Express + WebSocket (ws) hub, Neon PostgreSQL, Cloudflare/Gemini AI failover, and verified 100% delivery under a 50-client sustained load test.",
    tags: [
      "AWS Lambda",
      "DynamoDB",
      "Amazon Bedrock",
      "WebSockets",
      "Offline PWA",
      "Neon PostgreSQL",
    ],
    type: "Engineering",
  },
  {
    year: "Aug – Sep 2026",
    period: "AI Risk, Graph ML & Red-Teaming",
    title: "FinTech Fraud Intelligence & LLM Evaluation",
    subtitle: "PayPilot AI, ScamGuard AI & LLM Reliability Lab",
    description:
      "Engineered PayPilot AI (Next.js + FastAPI + LightGBM) and ScamGuard AI for the Razorpay AI Buildathon 2026 with BFS multi-hop graph clustering and 10-D Logistic Regression attribution. Built LLM Reliability Lab for Hack Devengers 2.0 to benchmark frontier LLMs across hallucination and prompt-injection stress suites.",
    tags: [
      "FastAPI",
      "LightGBM",
      "Graph ML",
      "Scikit-Learn",
      "LLM Evals",
      "Next.js 15",
    ],
    type: "Engineering",
  },
  {
    year: "2025",
    period: "Full-Stack Production Foundations",
    title: "Healthcare Workflows & Geo-Dispatch Systems",
    subtitle: "PhysioConnect & MechOnWay",
    description:
      "Shipped PhysioConnect with clinical tele-rehabilitation workflows, Better-Auth, and Razorpay payments, alongside MechOnWay on AWS Amplify for real-time roadside assistance proximity matching backed by Prisma and PostgreSQL.",
    tags: [
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Razorpay",
      "AWS Amplify",
    ],
    type: "Focus",
  },
  {
    year: "2024 – 2028",
    period: "Undergraduate Program",
    title: "B.Tech in Computer Science & Engineering",
    subtitle: "Galgotias College of Engineering and Technology",
    description:
      "Pursuing Bachelor of Technology in Computer Science & Engineering at Galgotias College of Engineering and Technology. Concentrating on Data Structures & Algorithms (344+ LeetCode solved, 1566 rating), Operating Systems, DBMS, Computer Networks, and scalable Full-Stack & Cloud Engineering.",
    tags: [
      "GCET Greater Noida",
      "B.Tech CSE",
      "344 LeetCode",
      "1566 Rating",
      "OS & DBMS",
    ],
    type: "Education",
  },
];
