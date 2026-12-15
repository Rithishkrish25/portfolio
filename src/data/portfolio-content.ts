// Edit only with verified personal details. Do not add estimated metrics.

export const portfolioProfile = {
  name: "Rithish Krishna A",
  monogram: "RK",
  role: "Full Stack & AI Engineer",
  subtitle: "Software Developer & AI Engineer",
  degreeShort: "B.Tech AI & Data Science",
  summary:
    "Building full-stack web apps and AI-powered tools — from a QR-based warranty and after-sales platform to a generative AI academic platform.",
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
  linkedin: "https://linkedin.com/in/rithish-krishna-dev",
  linkedinHandle: "rithish-krishna-a",
  fiverr: "https://www.fiverr.com/rithish_krishna",
  fiverrHandle: "rithish_krishna",
  availability: "Open to internships",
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
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs"],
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
  screenshot?: string;
  featured?: boolean;
  inProgress?: boolean;
}

export const PORTFOLIO_PROJECTS: readonly ProjectItem[] = [
  {
    id: "vannam-studio",
    index: "01",
    name: "Vannam Studio",
    tagline: "Design anything, beautifully — a full design platform in the browser.",
    description:
      "A premium Canva-like online design platform built in five phases: a Fabric.js canvas editor with 25 original templates, accounts with cloud projects, presentation / resume / whiteboard / document / video studios, an AI studio (design generator, Magic Write, background remover, Magic Resize) and collaboration with comments, brand kits, version history and a content planner.",
    category: "Full Stack · Design Platform · AI",
    techs: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Fabric.js",
      "Zustand",
      "PostgreSQL",
      "Drizzle ORM",
      "Tailwind CSS",
    ],
    demo: "https://vannam-studio-pheonix17.vercel.app",
    github: "https://github.com/Rithishkrish25/Vannam-Studio",
    screenshot: "/images/projects/vannam-studio.svg",
    featured: true,
  },
  {
    id: "warrantyos",
    index: "02",
    name: "WarrantyOS",
    tagline: "One QR code. The complete life of every product.",
    description:
      "A QR-based warranty and after-sales platform for appliance brands, dealers, service centres, technicians and customers. Scanning a product QR activates the warranty, shows bill and expiry, raises and tracks service claims, and renews AMC — while the brand validates warranty, prevents duplicate claims, assigns technicians and analyses model-wise failures.",
    category: "Full Stack · After-Sales SaaS",
    techs: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Drizzle ORM",
      "React Three Fiber",
    ],
    github: "https://github.com/Rithishkrish25/WarrantyOS",
    demo: "https://warrantyos-two.vercel.app",
    screenshot: "/images/projects/warrantyos.svg",
  },
  {
    id: "edugen-ai",
    index: "03",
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
    screenshot: "/images/projects/edugen.svg",
  },
  {
    id: "mill-recruitment-ai",
    index: "04",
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
    screenshot: "/images/projects/mill.svg",
  },
  {
    id: "real-estate-matcher",
    index: "05",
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
    index: "06",
    name: "Toyverse 3D",
    tagline: "Interactive 3D vehicles in the browser.",
    description:
      "An interactive 3D experience built in the browser using React Three Fiber and Three.js. Renders and animates toy vehicles in a real-time 3D environment with gameplay mechanics.",
    category: "Full Stack · 3D",
    techs: ["React", "TypeScript", "Three.js", "React Three Fiber", "Vite"],
    github: "https://github.com/Rithishkrish25/Toyverse-3D",
    demo: "https://toyverse-rho.vercel.app",
    screenshot: "/images/projects/toyverse.svg",
  },
  {
    id: "margin-leak",
    index: "07",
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
    responsibilities: [
      "Completed a remote internship focused on Generative AI and Agentic AI.",
      "Contributed to assigned tasks and developed technical skills during the internship.",
    ],
    techs: ["LLMs", "Prompt Engineering", "Generative AI"],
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
    responsibilities: [
      "Completed a four-week virtual internship in Artificial Intelligence.",
    ],
    techs: ["Python", "Machine Learning"],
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
    responsibilities: [
      "Completed a four-week virtual internship in Python Programming.",
    ],
    techs: ["Python"],
  },
] as const;


export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: readonly string[];
  techs: readonly string[];
  note?: string;
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: "websites",
    index: "01",
    title: "Premium websites & landing pages",
    description:
      "A fast, mobile-responsive website that presents your business clearly and turns visitors into enquiries — designed to look premium, not like a generic template.",
    deliverables: [
      "Custom landing page or business website",
      "Mobile-responsive layout for phone, tablet and desktop",
      "Contact / enquiry section wired to your email",
      "Clean, maintainable code you can extend later",
    ],
    techs: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    note: "Basic landing page delivered in 3 days",
  },
  {
    id: "ai-chatbots",
    index: "02",
    title: "AI chatbot & RAG MVPs",
    description:
      "A working AI assistant trained on your own documents or data, so customers and teams get accurate answers from your content instead of generic responses.",
    deliverables: [
      "Chatbot grounded in your documents with RAG",
      "Document upload and knowledge-base setup",
      "Clean chat interface ready to embed or demo",
      "Handover notes so you can update content yourself",
    ],
    techs: ["Gemini API", "LangGraph", "ChromaDB", "Python"],
  },
  {
    id: "react-fixes",
    index: "03",
    title: "React / Next.js fixes & UI polish",
    description:
      "Focused help for an existing React or Next.js project — fixing what is broken, tightening the layout, and making the interface feel finished.",
    deliverables: [
      "Bug fixes and broken-layout repairs",
      "Responsive fixes for mobile and tablet views",
      "New sections or components in your existing style",
      "UI polish: spacing, typography and consistency",
    ],
    techs: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
] as const;
