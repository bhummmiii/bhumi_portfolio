export interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  techStack: string[];
  metrics: { label: string; value: string }[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  color: string;
  accentColor: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Client-Based Full Stack Website",
    subtitle: "End-to-end web solution — from Figma to deployment",
    description:
      "A complete client project built from the ground up. Started with wireframes in Figma, developed a responsive frontend, engineered a robust backend with RESTful APIs, connected a scalable database, and deployed to production. The project demonstrates the full software development lifecycle.",
    problem:
      "The client needed a modern, fast, and SEO-friendly web presence that could handle dynamic content and scale with their growing user base. Their existing site was outdated, slow, and not mobile-responsive.",
    solution:
      "Designed a clean, intuitive UI in Figma first, then built a performant React frontend with server-side considerations. The backend was architected with Node.js and Express, using MongoDB for flexible data storage. Deployed with CI/CD pipelines for continuous improvement.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Figma", "Tailwind CSS", "Vercel"],
    metrics: [
      { label: "Load Time", value: "< 2s" },
      { label: "Lighthouse", value: "95+" },
      { label: "Pages", value: "12+" },
      { label: "API Endpoints", value: "20+" },
    ],
    githubUrl: "https://github.com/bhummmiii/fullstack",
    featured: true,
    color: "#fb923c",
    accentColor: "#fed7aa",
  },
  {
    id: 2,
    title: "E-Waste Recycling Platform — PBL",
    subtitle: "Connecting responsible disposal with technology",
    description:
      "A full-stack platform built as a Project-Based Learning initiative that bridges the gap between e-waste generators and certified recyclers. Users can schedule pickups, browse recycling centers, track their environmental impact, and learn about proper e-waste disposal methods through an educational dashboard.",
    problem:
      "E-waste is one of the fastest-growing waste streams globally. Most people don't know how to properly dispose of electronic waste, leading to toxic leaching into soil and water, and health risks in communities near informal recycling hubs.",
    solution:
      "Built an accessible web platform where users can list e-waste items with photos, schedule doorstep pickups, and connect with certified recyclers in their area. Integrated gamification elements like impact scores and green badges to encourage participation and repeated use.",
    techStack: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"],
    metrics: [
      { label: "Features", value: "15+" },
      { label: "User Flows", value: "8" },
      { label: "DB Collections", value: "6" },
      { label: "Team Size", value: "4" },
    ],
    githubUrl: "https://github.com/bhummmiii/E-waste-recycling_PBL",
    featured: false,
    color: "#34d399",
    accentColor: "#a7f3d0",
  },
  {
    id: 3,
    title: "AI Agent — SunHacks Hackathon",
    subtitle: "Intelligent automation built in 48 hours",
    description:
      "An AI-powered agent developed during the SunHacks hackathon that leverages large language models and tool-use capabilities to automate complex workflows. The agent can understand natural language instructions, break them into actionable steps, interact with external APIs, and deliver results — all through a conversational interface.",
    problem:
      "Many repetitive knowledge-work tasks require context switching between multiple tools and services. Non-technical users struggle to automate these workflows, and existing solutions require extensive configuration and coding knowledge.",
    solution:
      "Engineered an AI agent that accepts natural language prompts and autonomously orchestrates tool calls, API requests, and data processing pipelines. Built with a modular architecture that allows easy addition of new capabilities. The conversational UI makes it accessible to non-technical users.",
    techStack: ["Python", "LangChain", "OpenAI API", "FastAPI", "React", "WebSockets"],
    metrics: [
      { label: "Build Time", value: "48hrs" },
      { label: "Tools Integrated", value: "5+" },
      { label: "Accuracy", value: "92%" },
      { label: "Award", value: "Finalist" },
    ],
    githubUrl: "https://github.com/bhummmiii/AI-Agent_SUNHACKS",
    featured: true,
    color: "#f472b6",
    accentColor: "#fbcfe8",
  },
  {
    id: 4,
    title: "Travel Together",
    subtitle: "Find your perfect travel companion",
    description:
      "A social platform for travelers to find companions for trips. Users create detailed trip plans, match with like-minded travelers based on interests, budget, and travel style, and collaborate on shared itineraries. Features real-time chat for coordination and shared expense tracking to split costs fairly.",
    problem:
      "Solo traveling can be daunting, expensive, and sometimes unsafe. Many people want to explore new places but lack companions who share similar interests, budgets, and travel styles. Existing social media groups are unstructured and unreliable.",
    solution:
      "Developed a smart matching algorithm that pairs travelers based on destination, dates, interests, and budget range. The platform includes trip planning tools with day-by-day itinerary builders, an integrated chat system for real-time communication, and shared expense tracking for transparent cost splitting.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "JWT"],
    metrics: [
      { label: "Match Algorithm", value: "Smart" },
      { label: "Real-time", value: "Chat" },
      { label: "Features", value: "10+" },
      { label: "API Routes", value: "15+" },
    ],
    githubUrl: "https://github.com/bhummmiii/travel_together",
    featured: false,
    color: "#60a5fa",
    accentColor: "#bfdbfe",
  },
  {
    id: 5,
    title: "Aushadhi Raksha — Kumbh Mela",
    subtitle: "Medicine safety at India's largest gathering",
    description:
      "A specialized platform built to address medicine safety challenges during the Kumbh Mela — one of the world's largest religious gatherings with over 100 million attendees. The system helps verify medicine authenticity, track medicine distribution, and connect pilgrims with verified medical practitioners and pharmacies near the event grounds.",
    problem:
      "During Kumbh Mela, millions of pilgrims need access to safe and authentic medicines. The massive scale creates opportunities for counterfeit drugs, lack of proper medical records, and difficulty in locating nearby pharmacies or medical help in an unfamiliar, crowded environment.",
    solution:
      "Built a comprehensive platform with medicine verification via QR scanning, a directory of verified pharmacies and medical camps near the Kumbh Mela grounds, and a first-aid guide in multiple languages. The backend handles high concurrent traffic expected during the event.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "QR Code API", "Maps API"],
    metrics: [
      { label: "Scale", value: "100M+" },
      { label: "Languages", value: "Multi" },
      { label: "Verification", value: "QR" },
      { label: "Real-time", value: "Yes" },
    ],
    githubUrl: "https://github.com/bhummmiii/aushadhi-raksha_KUMBHMELA",
    featured: false,
    color: "#a78bfa",
    accentColor: "#ddd6fe",
  },
];
