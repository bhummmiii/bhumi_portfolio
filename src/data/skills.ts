export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  color: string;
  rotation: number;
  skills: Skill[];
}

export interface Skill {
  name: string;
  level: number; // 0-100
  icon?: string;
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    icon: "Code2",
    color: "#fb923c",
    rotation: -2,
    skills: [
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 80 },
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "Java", level: 70 },
      { name: "Python", level: 75 },
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks",
    icon: "Layers",
    color: "#60a5fa",
    rotation: 1.5,
    skills: [
      { name: "React", level: 88 },
      { name: "Node.js", level: 82 },
      { name: "Express", level: 80 },
      { name: "Tailwind CSS", level: 92 },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    icon: "Database",
    color: "#34d399",
    rotation: -1,
    skills: [
      { name: "MongoDB", level: 85 },
      { name: "MySQL", level: 72 },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    icon: "Wrench",
    color: "#a78bfa",
    rotation: 2,
    skills: [
      { name: "VS Code", level: 95 },
      { name: "Postman", level: 85 },
      { name: "Figma", level: 80 },
    ],
  },
  {
    id: "version-control",
    title: "Version Control",
    icon: "GitBranch",
    color: "#f472b6",
    rotation: -1.5,
    skills: [
      { name: "Git", level: 88 },
      { name: "GitHub", level: 90 },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Hosting",
    icon: "Cloud",
    color: "#38bdf8",
    rotation: 1,
    skills: [
      { name: "Vercel", level: 85 },
      { name: "Netlify", level: 75 },
    ],
  },
  {
    id: "containers",
    title: "Containers",
    icon: "Container",
    color: "#fb7185",
    rotation: -2.5,
    skills: [
      { name: "Docker", level: 70 },
    ],
  },
];
