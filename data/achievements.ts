export interface Achievement {
  id: string;
  metric: string;
  unit?: string;
  title: string;
  detail: string;
  category: "Algorithms" | "Academics" | "Architecture";
  highlight?: boolean;
}

export const achievements: Achievement[] = [
  {
    id: "dsa-500",
    metric: "500",
    unit: "+",
    title: "Algorithmic Problems Solved",
    detail: "Spanning LeetCode, Codolio, GeeksforGeeks, and competitive contests with focus on optimal time-complexity.",
    category: "Algorithms",
    highlight: true,
  },
  {
    id: "leetcode-rating",
    metric: "1566",
    unit: "",
    title: "Peak LeetCode Contest Rating",
    detail: "Achieved across 23 competitive contests with speed, mathematical precision, and edge-case handling.",
    category: "Algorithms",
    highlight: true,
  },
  {
    id: "leetcode-344",
    metric: "344",
    unit: "",
    title: "LeetCode Questions Solved",
    detail: "Solved 259 Easy, 80 Medium, and 5 Hard problems across arrays, trees, sliding windows, DP, and graphs.",
    category: "Algorithms",
    highlight: false,
  },
  {
    id: "live-systems",
    metric: "05",
    unit: "LIVE",
    title: "Production Cloud Deployments",
    detail: "Shipped full-stack AI, AWS Serverless, WebSocket real-time, and healthcare platforms across Vercel, Render & AWS.",
    category: "Architecture",
    highlight: false,
  },
];
