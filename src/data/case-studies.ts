// Case-study content. Verified facts only — no invented metrics, users, or results.

export interface CaseStudyStep {
  title: string;
  detail: string;
}

export interface CaseStudy {
  /** Matches the project id in PORTFOLIO_PROJECTS; also the URL slug. */
  slug: string;
  accent: string;
  problem: string;
  built: readonly string[];
  howItWorks: readonly CaseStudyStep[];
  status: string;
  limitations: readonly string[];
}

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    slug: "edugen-ai",
    accent: "#55C6B5",
    problem:
      "Students and faculty spend hours turning syllabus material into notes, question banks, quizzes, and question papers. Generic AI chatbots answer from general knowledge, so their output can drift away from what a course actually teaches. EduGen AI grounds generation in the syllabus itself, so the material it produces stays tied to the subject being taught.",
    built: [
      "An AI education platform that generates notes, quizzes, question banks, and question papers from syllabus material.",
      "Syllabus-grounded retrieval-augmented generation (RAG), so answers and generated content are based on course material rather than generic model knowledge.",
      "Role-based access for admin, staff, and student accounts, each with their own workspace.",
      "PDF exports so generated notes and question papers can be downloaded and shared.",
      "Authentication secured with bcrypt password hashing and JWTs stored in HTTP-only cookies.",
    ],
    howItWorks: [
      {
        title: "Sign in by role",
        detail:
          "Admin, staff, and student accounts each get role-based access, so faculty manage content while students consume it.",
      },
      {
        title: "Ground the AI in the syllabus",
        detail:
          "Course material is indexed for retrieval, and generation is grounded in that material through a RAG pipeline using Gemini and Ollama models.",
      },
      {
        title: "Generate academic content",
        detail:
          "Users generate notes, quizzes, question banks, and question papers from the grounded material instead of writing each from scratch.",
      },
      {
        title: "Export as PDF",
        detail:
          "Generated content can be exported as PDFs for distribution in class or revision.",
      },
    ],
    status:
      "Live demo available. The frontend runs on Vercel with the Express backend and PostgreSQL database on Render.",
    limitations: [
      "AI features run on a locally hosted Ollama instance, so AI generation may be limited or unavailable in the public demo when that instance is offline.",
      "Built as a student project; it has not been deployed as an official institution system.",
    ],
  },
  {
    slug: "mill-recruitment-ai",
    accent: "#D4A96A",
    problem:
      "Hiring in a mill or manufacturing environment involves large numbers of candidates, structured interview rounds, and applicants who may be more comfortable in Tamil than English. Paper-based processes make candidate tracking slow and inconsistent. This platform was built for Rajapalayam Mills to bring registration, interviews, and evaluation into one system.",
    built: [
      "A recruitment platform built for Rajapalayam Mills covering the hiring flow end to end.",
      "Candidate registration and management in a single admin view.",
      "Interview evaluation with structured question management for consistent rounds.",
      "An admin dashboard for tracking candidates through the process.",
      "Tamil text-to-speech that reads interview questions aloud, with spoken answers captured for accessibility.",
    ],
    howItWorks: [
      {
        title: "Candidates register",
        detail:
          "Applicants register through the platform and their details are stored for the hiring team to review.",
      },
      {
        title: "Questions are managed centrally",
        detail:
          "Interview questions are maintained in the system so every candidate faces a consistent, structured round.",
      },
      {
        title: "Tamil voice interviews",
        detail:
          "Questions are read aloud in Tamil using text-to-speech, and candidates can answer by speaking.",
      },
      {
        title: "Evaluation in the dashboard",
        detail:
          "The admin dashboard brings candidate records and interview evaluation together for the hiring team.",
      },
    ],
    status:
      "Live demo available. Built for Rajapalayam Mills with React and TypeScript on the frontend, Express and PostgreSQL on the backend.",
    limitations: [
      "The public demo shows the candidate-facing experience; admin functionality requires authorised access.",
      "Designed around one organisation's hiring process rather than as a general-purpose ATS.",
    ],
  },
  {
    slug: "real-estate-matcher",
    accent: "#818CF8",
    problem:
      "Property search usually forces people to translate what they want into rigid filters — budget sliders, bedroom counts, locality dropdowns. RealEstateMatcher lets users describe what they are looking for in natural language and returns matching listings from the dataset.",
    built: [
      "Natural-language property search: describe the home you want in plain words instead of filling filter forms.",
      "A LangGraph workflow that interprets the query and drives the matching process step by step.",
      "ChromaDB vector storage for semantic matching against the property dataset.",
      "Gemini API for understanding the intent behind each query, with Pandas handling the CSV dataset.",
    ],
    howItWorks: [
      {
        title: "Describe the property",
        detail:
          "The user writes a natural-language query describing the kind of property they want.",
      },
      {
        title: "Interpret the intent",
        detail:
          "The Gemini API interprets the query so preferences like location, size, and budget are understood in context.",
      },
      {
        title: "Match semantically",
        detail:
          "A LangGraph workflow coordinates retrieval from ChromaDB, matching the query against property listings stored as vectors.",
      },
      {
        title: "Return ranked matches",
        detail:
          "Matching listings from the CSV dataset are returned as recommendations.",
      },
    ],
    status:
      "Source code available on GitHub. There is no live demo yet — it currently runs as a Python project against a CSV dataset.",
    limitations: [
      "Works on a static CSV dataset rather than live property listings.",
      "No hosted demo or web interface yet; it is a backend/AI workflow project.",
    ],
  },
  {
    slug: "toyverse-3d",
    accent: "#FB923C",
    problem:
      "Most browser games are flat 2D experiences. Toyverse 3D explores what a playful, interactive 3D experience feels like entirely in the browser — painting and customising toy vehicles in real time, with no downloads or installs.",
    built: [
      "An interactive 3D vehicle colouring game that runs entirely in the browser.",
      "Three vehicles to paint, with a palette of 12 colours.",
      "Game mechanics including a timer, score, star ratings, and achievements.",
      "Real-time 3D rendering with React Three Fiber and Three.js inside a React and TypeScript app.",
    ],
    howItWorks: [
      {
        title: "Pick a vehicle",
        detail: "Choose one of three toy vehicles rendered as a real-time 3D model.",
      },
      {
        title: "Paint it your way",
        detail:
          "Apply colours from the 12-colour palette directly onto the 3D vehicle.",
      },
      {
        title: "Beat the clock",
        detail:
          "A timer and score keep each round engaging, with star ratings rewarding good results.",
      },
      {
        title: "Earn achievements",
        detail: "Progress is recognised through in-game achievements.",
      },
    ],
    status: "Live demo available — playable in the browser.",
    limitations: [
      "A creative front-end project: progress and achievements live in the browser session, with no accounts or backend.",
      "3D performance depends on the visitor's device and GPU.",
    ],
  },
  {
    slug: "margin-leak",
    accent: "#34D399",
    problem:
      "E-commerce businesses lose revenue quietly — failed deliveries, returns, and operational leakage that never shows up as a single obvious loss. MarginLeak is an analytics project aimed at surfacing where that revenue leaks and which delivery failures cost the most, using the public Olist e-commerce dataset.",
    built: [
      "An in-progress analytics project on e-commerce revenue leakage and delivery-failure intelligence.",
      "Analysis built on the public Olist dataset with PostgreSQL for structured querying and Python for analysis.",
    ],
    howItWorks: [
      {
        title: "Load the Olist data",
        detail:
          "Orders, deliveries, and related records from the Olist dataset are structured in PostgreSQL.",
      },
      {
        title: "Query for leakage patterns",
        detail:
          "SQL analysis looks for where revenue is lost — for example around failed or problematic deliveries.",
      },
      {
        title: "Analyse with Python",
        detail:
          "Python is used to explore and summarise the patterns the queries surface.",
      },
    ],
    status:
      "In progress. There is no live demo or public source code yet, and no results or dashboards are available to show.",
    limitations: [
      "Still in development — findings, dashboards, and a public repository are not ready yet.",
      "Based on the public Olist dataset, not a live business's data.",
    ],
  },
] as const;

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
