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
    slug: "vannam-studio",
    accent: "#7C3AED",
    problem:
      "Small businesses, creators and students need posters, social posts, resumes and presentations every week, but professional design tools are either expensive, locked behind watermarks, or too complex to learn. Vannam Studio is an original, premium design platform that runs entirely in the browser — start from a template or an AI prompt, edit everything, collaborate, and download in HD.",
    built: [
      "Phase 1 — Core editor: 11 design formats plus custom sizes, 25 original editable templates, a Fabric.js canvas with text (14 professional fonts), shapes, stickers, free photos, uploads, filters, backgrounds, layers, pages, undo/redo and keyboard shortcuts, exporting PNG, JPG and multi-page PDF.",
      "Phase 2 — Accounts and cloud: email/password auth, My Projects with folders, favourites, trash and search, per-user uploads, public share links and cloud autosave on PostgreSQL (Neon) via Drizzle ORM.",
      "Phase 3 — More studios: presentation decks with fullscreen present mode and speaker notes, a resume builder with live-updating sections, a whiteboard with sticky notes and connectors, a rich-text document editor, and a basic video editor with timeline, trim, overlays, music and WebM export.",
      "Phase 4 — AI studio: prompt-to-design generator producing three editable variants, Magic Write for headlines and captions, background remover with transparent PNG, AI artwork generation and Magic Resize to every format with a ZIP download pack.",
      "Phase 5 — Collaboration and brand: email invites with view/comment/edit permissions enforced on the server, comments with replies and pinning, live presence with cursors, brand kits applied in one click, version history with restore, and a content planner calendar with download packs.",
    ],
    howItWorks: [
      {
        title: "Start from a template or a prompt",
        detail:
          "Pick one of 25 original templates across 11 formats, or describe the design in the AI studio and get three editable variants with matched photos, palettes and typography.",
      },
      {
        title: "Edit on a professional canvas",
        detail:
          "Drag, resize and rotate anything; style text with professional fonts and effects; swap photos, apply filters, reorder layers and add pages — with autosave to the cloud when signed in.",
      },
      {
        title: "Create every format in one place",
        detail:
          "The same account holds presentations, resumes, whiteboards, documents and videos, each with its own editor and export, all listed in My Projects with type badges.",
      },
      {
        title: "Collaborate and stay on brand",
        detail:
          "Invite teammates as viewers, commenters or editors, discuss with pinned comments, see live cursors, apply a saved brand kit in one click and restore any earlier version.",
      },
      {
        title: "Plan and download",
        detail:
          "Schedule finished designs in the content planner, then download HD PNG, JPG, PDF, WebM video or a ZIP pack of every size from Magic Resize.",
      },
    ],
    status:
      "Live at vannam-studio-pheonix17.vercel.app with all five phases working and verified end-to-end (editor export, cloud save, AI generation, background removal, two-user collaboration). Built with Next.js 15, React 19, TypeScript, Fabric.js and Zustand; data lives in permanent PostgreSQL (Neon) via Drizzle ORM.",
    limitations: [
      "AI features currently run on an offline engine; server-side Gemini paths are built and switch on when a Gemini API key is configured.",
      "Video export is WebM (not MP4) and video/music files must be re-uploaded after reopening a project; email invites do not send real email yet — invitees see designs under Shared with me after signing in.",
    ],
  },
  {
    slug: "warrantyos",
    accent: "#14B8A6",
    problem:
      "After an appliance is sold, its life is scattered across paper bills, dealer registers, call-centre notes and service-centre job cards. Customers cannot prove warranty or track a repair, brands cannot validate claims instantly, duplicate claims slip through, and nobody sees which models fail most or what service really costs. WarrantyOS puts the complete life of a product behind one QR code on the appliance itself.",
    built: [
      "A customer QR service pass: scan to activate warranty with bill upload, see bill and expiry date, raise a claim with photos and preferred time, track the technician, view service history and renew AMC — no app install needed.",
      "Role-based workspaces for five roles — brand admin, dealer, service centre manager, technician and QR-link customer — with access enforced on the server, so each role only sees its own products, jobs and payouts.",
      "A claim workflow state machine (New → Verified → Assigned → Technician On The Way → Diagnosis → Waiting For Part → Repaired → Quality Check → Closed) with duplicate-claim prevention and customer OTP or signature confirmation at closure.",
      "Smart technician assignment scored on pincode, skill, availability and current workload, with the reasons shown; a mobile-first technician job view with navigation, diagnosis, spare-part selection and service photos.",
      "An admin command centre and analytics: active warranties, open claims, SLA breaches, AMC renewals, claim cost, failure rate by model, repeat repairs, resolution time and service-centre payout calculation.",
      "A realistic interactive 3D appliance viewer (React Three Fiber) with service-part hotspots and exploded view on the landing and product pages, plus notification and audit logs for every important action.",
    ],
    howItWorks: [
      {
        title: "Scan the product QR",
        detail:
          "The customer scans the QR sticker on the fridge, washing machine, AC or TV and confirms purchase details with a bill upload. Warranty start and expiry are calculated automatically.",
      },
      {
        title: "Raise a claim from the same link",
        detail:
          "Issue category, description, photos, preferred time and address are captured in one form. A second open claim for the same product and issue is detected and blocked.",
      },
      {
        title: "Brand verifies, system assigns",
        detail:
          "Warranty is validated instantly by serial number or QR. The claim moves through a server-enforced workflow, and technicians are ranked by pincode, skill, availability and workload.",
      },
      {
        title: "Repair, OTP closure, payout",
        detail:
          "The technician works from a mobile job view — diagnosis, spare parts with stock decrement, service photos — and closes with customer OTP or signature. The service-centre payout is calculated automatically.",
      },
      {
        title: "Analyse failures and costs",
        detail:
          "Analytics surface failure rate by model, repeat repairs, SLA performance, claim cost and AMC conversion, so the brand can act on patterns instead of individual complaints.",
      },
    ],
    status:
      "Live demo available with one-click demo logins for every role on the login page, and a public customer QR demo at warrantyos-two.vercel.app/w/avr_demo_fridge_2026. Built with Next.js 16, React 19 and TypeScript; data lives in permanent PostgreSQL (Neon) via Drizzle ORM. Covered by 13 Vitest unit tests and 5 Playwright end-to-end tests.",
    limitations: [
      "Demo uses a fictional brand (Aurevia Appliances) with realistic Tamil Nadu seed data — there are no real customers or revenue behind it yet.",
      "AMC payment is Razorpay test mode and WhatsApp/SMS/email are simulated events in a notification log; real providers need production keys and accounts.",
    ],
  },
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
