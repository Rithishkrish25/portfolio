// Edit only with verified personal details. Do not add estimated metrics.

export const portfolioProfile = {
  name: "Rithish Krishna A",
  monogram: "RK",
  role: "Full Stack & AI Engineer",
  subtitle: "Software Developer & AI Engineer",
  degreeShort: "B.Tech AI & Data Science",
  summary:
    "Building full-stack web apps and AI-powered tools — from a generative AI academic platform to a natural language property search engine.",
  aboutLead:
    "I’m Rithish Krishna A, a B.Tech Artificial Intelligence and Data Science student at Ramco Institute of Technology.",
  aboutBio: [
    "I’m interested in building practical solutions across Full Stack Development, Artificial Intelligence & Machine Learning, Data Analytics, and Generative AI.",
    "I enjoy turning ideas into useful applications, exploring new technologies, and solving real-world problems through code and data.",
    "I’m continuously improving my technical skills through hands-on projects and practical development experience.",
  ],
  email: "vkrithish25@gmail.com",
  github: "https://github.com/Rithishkrish25",
  githubHandle: "Rithishkrish25",
  linkedin: "https://linkedin.com/in/rithish-krishna-a-a302a1327",
  linkedinHandle: "rithish-krishna-a",
  photo: "/images/profile.jpg",
  resume: "/resume.pdf",
  location: "India",
  year: "2026",
} as const;

export const portfolioDomains = [
  "Full Stack Development",
  "AI & Machine Learning",
  "Data Analytics",
  "Generative AI",
] as const;

export interface EducationItem {
  degree: string;
  institution: string;
  graduation: string;
  graduationShort: string;
  cgpa: string;
}

export const PORTFOLIO_EDUCATION: EducationItem = {
  degree: "B.Tech – Artificial Intelligence and Data Science",
  institution: "Ramco Institute of Technology",
  graduation: "Expected 2028",
  graduationShort: "’28",
  cgpa: "8.2",
};

export interface SkillGroup {
  id: string;
  index: string;
  label: string;
  skills: readonly string[];
}

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: "languages",
    index: "01",
    label: "Programming Languages",
    skills: ["JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    id: "frontend",
    index: "02",
    label: "Frontend Development",
    skills: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "backend",
    index: "03",
    label: "Backend Development",
    skills: ["Node.js", "Express.js"],
  },
  {
    id: "databases",
    index: "04",
    label: "Databases & Tools",
    skills: ["PostgreSQL", "ChromaDB", "Git", "GitHub"],
  },
  {
    id: "ai",
    index: "05",
    label: "AI & Generative AI",
    skills: [
      "Machine Learning",
      "LangGraph",
      "Pandas",
      "Data Analysis",
      "Data Visualisation",
      "LLMs",
      "RAG",
      "AI Agents",
      "Gemini API",
      "Ollama",
      "Prompt Engineering",
    ],
  },
] as const;

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  techs: readonly string[];
  github?: string;
  demo?: string;
  featured?: boolean;
  inProgress?: boolean;
}

export const PORTFOLIO_PROJECTS: readonly ProjectItem[] = [
  {
    id: "edugen-ai",
    index: "01",
    name: "EduGen AI",
    tagline: "Academic content generation powered by AI.",
    description:
      "An AI-powered platform for generating academic content — including notes, question banks, quizzes, and question papers — designed for college students and faculty. Built as a full-stack application with a generative AI backend.",
    category: "Full Stack · Generative AI",
    techs: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Express.js",
      "PostgreSQL",
      "Gemini API",
      "Ollama",
    ],
    github: "https://github.com/Rithishkrish25/EduGen-AI",
    demo: "https://edu-gen-ai-cyan.vercel.app",
    featured: true,
  },
  {
    id: "mill-recruitment-ai",
    index: "02",
    name: "Mill Recruitment AI",
    tagline: "Automated hiring for manufacturing.",
    description:
      "A recruitment automation platform built for mill and manufacturing environments. Handles candidate management, structured interview rounds, and includes Tamil text-to-speech integration for regional accessibility.",
    category: "Full Stack · AI",
    techs: [
      "React",
      "TypeScript",
      "Vite",
      "Express.js",
      "PostgreSQL",
      "Tamil TTS",
    ],
    github: "https://github.com/Rithishkrish25/Mill-Recruitment-AI",
    demo: "https://mill-recruitment-ai.vercel.app",
  },
  {
    id: "real-estate-matcher",
    index: "03",
    name: "RealEstateMatcher",
    tagline: "Natural language property search.",
    description:
      "An AI-powered property recommendation system that accepts natural language queries and returns matching listings from a CSV-based dataset. Uses a LangGraph workflow and ChromaDB vector store.",
    category: "AI · Machine Learning",
    techs: ["Python", "LangGraph", "ChromaDB", "Gemini API", "Pandas"],
    github: "https://github.com/Rithishkrish25/RealEstateMatcher",
  },
  {
    id: "toyverse-3d",
    index: "04",
    name: "Toyverse 3D",
    tagline: "Interactive 3D vehicles in the browser.",
    description:
      "An interactive 3D experience built in the browser using React Three Fiber and Three.js. Renders and animates toy vehicles in a real-time 3D environment with gameplay mechanics.",
    category: "Full Stack · 3D",
    techs: ["React", "TypeScript", "Three.js", "React Three Fiber", "Vite"],
    github: "https://github.com/Rithishkrish25/Toyverse-3D",
    demo: "https://toyverse-rho.vercel.app",
  },
  {
    id: "margin-leak",
    index: "05",
    name: "MarginLeak",
    tagline: "E-commerce revenue leakage analytics.",
    description:
      "A data analytics project focused on identifying revenue leakage and delivery failures in e-commerce operations. Currently in development — no results or dashboards available yet.",
    category: "Data Analytics",
    techs: ["Python", "Pandas", "SQL", "Data Analysis"],
    inProgress: true,
  },
] as const;

export interface ExperienceItem {
  id: string;
  index: string;
  year: string;
  status: string;
  roleTitle: string;
  roleSuffix: string;
  company: string;
  programme: string;
  period: string;
  duration: string;
  responsibilities: readonly string[];
  techs: readonly string[];
}

export const PORTFOLIO_EXPERIENCE: readonly ExperienceItem[] = [
  {
    id: "tarcin-thiran",
    index: "01",
    year: "2026",
    status: "Ongoing",
    roleTitle: "Full Stack Web Development",
    roleSuffix: "Intern",
    company: "Tarcin",
    programme: "Thiran Workforce Programme",
    period: "Nov 2026 — May 2027",
    duration: "6-month programme",
    responsibilities: [
      "Building and iterating on interactive educational lab interfaces for the Thiran workforce programme.",
      "Implementing features and UI components using React and TypeScript in a production codebase.",
      "Improving responsiveness and resolving cross-browser layout issues across multiple lab modules.",
      "Applying modern frontend practices — component architecture, accessibility and performance — to real user-facing screens.",
    ],
    techs: ["React", "TypeScript", "Frontend Development", "UI/UX"],
  },
  {
    id: "mentron",
    index: "02",
    year: "2026",
    status: "",
    roleTitle: "Generative & Agentic AI",
    roleSuffix: "Intern",
    company: "Mentron",
    programme: "",
    period: "June 2026",
    duration: "",
    responsibilities: [],
    techs: [],
  },
  {
    id: "codsoft-ai",
    index: "03",
    year: "2025",
    status: "",
    roleTitle: "AI",
    roleSuffix: "Intern",
    company: "CodSoft",
    programme: "",
    period: "July 2025 – August 2025",
    duration: "",
    responsibilities: [],
    techs: [],
  },
  {
    id: "codsoft-python",
    index: "04",
    year: "2025",
    status: "",
    roleTitle: "Python",
    roleSuffix: "Intern",
    company: "CodSoft",
    programme: "",
    period: "February 2025",
    duration: "",
    responsibilities: [],
    techs: [],
  },
] as const;

