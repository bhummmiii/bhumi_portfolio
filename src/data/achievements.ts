export interface Achievement {
  id: number;
  title: string;
  description: string;
  date: string;
  icon: string; // Lucide icon name
  color: string;
  badge?: string;
  image?: string; // Path to achievement photo
}

export const achievements: Achievement[] = [

  {
    id: 1,
    title: "Client-Side Project Recognition",
    description:
      "Recognized for building a polished, client-facing full-stack website from scratch — covering UI/UX design in Figma, responsive frontend development, RESTful API engineering, and production deployment. Demonstrated end-to-end project ownership.",
    date: "2026",
    icon: "Star",
    color: "#a78bfa",
    badge: "⭐",
    image: "/achievements/client side project/client pht.jpg",
  },
  {
    id: 2,
    title: "SunHacks Hackathon Finalist",
    description:
      "Reached the finals of SunHacks, a competitive hackathon, by building an innovative AI-powered Agent in 48 hours. Demonstrated rapid prototyping, teamwork, and creative problem-solving under extreme time pressure.",
    date: "2026",
    icon: "Award",
    color: "#f472b6",
    badge: "🥇",
    image: "/achievements/sunhacks/sunhacks pht.jpg",
  },
  {
    id: 3,
    title: "Project Competition — 2nd Place Winner",
    description:
      "Won 2nd place at a competitive project exhibition by presenting a full-stack application that solved a real-world problem with clean code architecture, excellent UI/UX, and a compelling live demo.",
    date: "2023",
    icon: "Medal",
    color: "#60a5fa",
    badge: "🥈",
    image: "/achievements/project competition 2nd winner/winner.jpg",
  },
  {
    id: 4,
    title: "DBMS Competition Winner",
    description:
      "Won the DBMS competition by demonstrating deep understanding of database design, normalization, query optimization, and practical implementation skills across complex relational schemas.",
    date: "2025",
    icon: "Medal",
    color: "#38bdf8",
    badge: "🎖️",
    image: "/achievements/dbms/dbms pht.jpg",
  },
  {
    id: 5,
    title: "GGSP Project Competition Participation",
    description:
      "Participated in the GGSP Project Competition, showcasing a well-engineered project with a focus on innovation and real-world impact. Gained valuable experience presenting technical solutions to a panel of judges.",
    date: "2026",
    icon: "Star",
    color: "#34d399",
    badge: "🌟",
    image: "/achievements/project competition participation/ggsp project.jpeg",
  },
  {
    id: 6,
    title: "91.77% in Diploma — Consistent Performer",
    description:
      "Achieved an outstanding 91.77% in Diploma, ranking among the top students. Recognized as a consistent performer across all semesters with excellence in core subjects like Data Structures, Algorithms, DBMS, and Web Technologies.",
    date: "2023",
    icon: "GraduationCap",
    color: "#fbbf24",
    badge: "🎓",
    image: "/achievements/consistent diploma performer/IMG-20240129-WA0015.jpg",
  },
];
