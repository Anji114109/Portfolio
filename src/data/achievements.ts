import type { AchievementItem, CodingProfileItem } from "@/types/portfolio";

export const achievementsData: AchievementItem[] = [
  {
    id: "ach-leetcode-50",
    title: "50-Day Java Badge",
    issuer: "LeetCode",
    category: "Problem Solving",
    description: "Earned the 50-Day Java Badge on LeetCode.",
    proofUrl: "/assets/achievements/leetcode-50-day-java-badge.png",
  },
  {
    id: "ach-prajwalan-2025",
    title: "Prajwalan 2025",
    category: "Technical Festival",
    date: "2025",
    description: "Participated in the Prajwalan 2025 Technical Festival.",
    proofUrl: "/assets/achievements/prajwalan-2025.jpg",
  },
  {
    id: "ach-udbhav-2k26",
    title: "Udbhav 2K26",
    category: "Leadership",
    date: "2026",
    description: "Participated in Udbhav 2K26 as a leader.",
    proofUrl: "/assets/achievements/udbhav-2k26.png",
  },
];

export const codingProfilesData: CodingProfileItem[] = [
  {
    id: "coding-github",
    platform: "GitHub",
    username: "Anji114109",
    url: "https://github.com/Anji114109",
    icon: "github",
  },
  {
    id: "coding-leetcode",
    platform: "LeetCode",
    username: "Anji114109",
    url: "https://leetcode.com/u/Anji114109/",
    icon: "leetcode",
  },
];
