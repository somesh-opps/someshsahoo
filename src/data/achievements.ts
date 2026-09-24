export type Achievement = {
  title: string;
  category: "Award" | "Competition" | "Milestone";
  event: string;
  year: string;
  description?: string;
  featured?: boolean;
};

export const achievements: Achievement[] = [
  {
    title: "Winner",
    category: "Competition",
    event: "HexaFalls 2 (36-Hour Hackathon) - JIS University",
    year: "2026",
    featured: true
  },
  {
    title: "Winner",
    category: "Competition",
    event: "Codexify (8-Hour Hackathon) - Urekon, UEM Kolkata",
    year: "2026",
    featured: true
  },
  {
    title: "Winner",
    category: "Award",
    event: "Innovation Battle Project Competition - UEM Kolkata",
    year: "2025",
    featured: true
  },
  {
    title: "Google AI Program",
    category: "Milestone",
    event: "Google",
    year: "2024",
    description: "Completed Google's intensive AI training program. Mastered foundational concepts in AI and how to integrate it into real-world products."
  },
  {
    title: "Cassini Hackathon",
    category: "Competition",
    event: "Cassini",
    year: "2024",
    description: "Participated in an international innovation challenge focused on space technologies and applied problem-solving."
  },
  {
    title: "Endurance Milestone",
    category: "Milestone",
    event: "Half-Marathon",
    year: "2024",
    description: "Completed a demanding half-marathon event, reflecting discipline, consistency, and long-term commitment."
  }
];
