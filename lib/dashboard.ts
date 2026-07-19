import type { UserRole } from "@/constants/theme";

export type Metric = {
  title: string;
  value: string;
  delta: string;
};

export function getMobileDashboard(role: UserRole, fullName: string) {
  if (role === "admin") {
    return {
      greeting: `Hello, ${fullName || "Admin"}`,
      headline: "Platform overview",
      metrics: [
        { title: "Candidates", value: "12.4k", delta: "+8.4%" },
        { title: "Companies", value: "326", delta: "+3.1%" },
        { title: "Open roles", value: "1,094", delta: "-1.8%" },
      ] satisfies Metric[],
      highlights: [
        "12 applications need review",
        "3 companies published new roles",
        "Match quality at 94%",
      ],
    };
  }

  if (role === "company") {
    return {
      greeting: `Hello, ${fullName || "Recruiter"}`,
      headline: "Hiring pipeline",
      metrics: [
        { title: "Open roles", value: "8", delta: "+2 week" },
        { title: "Matches", value: "64", delta: "+12.5%" },
        { title: "Applications", value: "27", delta: "4 waiting" },
      ] satisfies Metric[],
      highlights: [
        "Lina Moreau · 88% match",
        "Karim Haddad · interview scheduled",
        "Emily Chen · offer sent",
      ],
    };
  }

  return {
    greeting: `Hello, ${fullName || "Candidate"}`,
    headline: "Your matches",
    metrics: [
      { title: "New matches", value: "5", delta: "+2 today" },
      { title: "Applications", value: "3", delta: "1 review" },
      { title: "Profile", value: "78%", delta: "+6%" },
    ] satisfies Metric[],
    highlights: [
      "Platform Engineer · 94% match",
      "React Native · 86% match",
      "Backend Engineer · 72% match",
    ],
  };
}
