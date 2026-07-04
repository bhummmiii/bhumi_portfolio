export interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  color: string;
  size: "sm" | "md" | "lg"; // Pinterest-style varying sizes
  verifyUrl?: string;
}

export const certifications: Certification[] = [
  {
    id: 1,
    title: "Hedera Blockchain Certification",
    issuer: "Hedera",
    date: "2025",
    color: "#6366f1",
    size: "lg",
    verifyUrl: "/certifications/HEDERA_CERT.pdf",
  },
  {
    id: 2,
    title: "Nation Building Certificate",
    issuer: "Nation Building Initiative",
    date: "2026",
    color: "#f59e0b",
    size: "md",
    verifyUrl: "/certifications/NationBuilding_cert.pdf",
  },
  {
    id: 3,
    title: "Full Stack Web Development",
    issuer: "Board Infinity",
    date: "2026",
    color: "#fb923c",
    size: "lg",
    verifyUrl: "/certifications/Full_Stack_Cert.pdf",
  },
  {
    id: 4,
    title: "Innovera Certification",
    issuer: "Innovera",
    date: "2024",
    color: "#14b8a6",
    size: "md",
    verifyUrl: "/certifications/Innovera_Cert.pdf",
  },
  {
    id: 5,
    title: "MongoDB Certification",
    issuer: "MongoDB University",
    date: "2025",
    color: "#34d399",
    size: "lg",
    verifyUrl: "/certifications/MongoDB_Cert.pdf",
  },
  {
    id: 6,
    title: "DPDPA Data Privacy Certification",
    issuer: "DPDPA Authority",
    date: "2026",
    color: "#a78bfa",
    size: "sm",
    verifyUrl: "/certifications/DPDPA_Certificate.png",
  },
  {
    id: 7,
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2026",
    color: "#f97316",
    size: "lg",
    verifyUrl: "/certifications/AWS_Certificate.pdf",
  },
  {
    id: 8,
    title: "Deloitte CyberSecurity",
    issuer: "Deloitte",
    date: "2025",
    color: "#60a5fa",
    size: "md",
    verifyUrl: "/certifications/Deloitte_CyberSecurity.pdf",
  },
  {
    id: 9,
    title: "DBMS Mini Competition",
    issuer: "Academic Competition",
    date: "2025",
    color: "#38bdf8",
    size: "md",
    verifyUrl: "/certifications/DBMS_MINICOMP.pdf",
  },
  {
    id: 10,
    title: "PBL Miniproject Competition",
    issuer: "Academic PBL",
    date: "2025",
    color: "#f472b6",
    size: "sm",
    verifyUrl: "/certifications/PBL_Miniproject_comp.jpeg",
  },
  {
    id: 11,
    title: "AI NCAT Certification",
    issuer: "Naukri Campus",
    date: "2026",
    color: "#818cf8",
    size: "md",
    verifyUrl: "/certifications/AINCAT_Cert.pdf",
  },
  {
    id: 12,
    title: "iCAT Certification",
    issuer: "iCAT",
    date: "2026",
    color: "#fbbf24",
    size: "sm",
    verifyUrl: "/certifications/iCAT_Certificate.pdf",
  },
  {
    id: 13,
    title: "Java & Data Structures Miniproject",
    issuer: "Academic Certification",
    date: "2024",
    color: "#ef4444",
    size: "md",
    verifyUrl: "/certifications/Java-Ds-Minproject_Cert.pdf",
  }

];
