import { ArrowUpRight, GitBranch, Construction } from "lucide-react";

/* ─── Types ─────────────────────────────────────────────────────────────── */
interface Project {
  id: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  techs: readonly string[];
  github?: string;
  demo?: string;
  inProgress?: boolean;
}

/* ─── Data ──────────────────────────────────────────────────────────────── */
const FEATURED: Project = {
  id: "edugen-ai",
  index: "01",
  name: "EduGen AI",
  tagline: "Academic content generation powered by AI.",
  description:
    "An AI-powered platform for generating academic content — including notes, question banks, quizzes, and question papers — designed for college students and faculty. Built as a full-stack application with a generative AI backend.",
  category: "Full Stack · Generative AI",
  techs: ["Next.js", "TypeScript", "Tailwind CSS", "Express.js", "PostgreSQL", "Gemini API", "Ollama"],
  github: "https://github.com/Rithishkrish25/EduGen-AI",
  demo: "https://edu-gen-ai-cyan.vercel.app",
};

const PROJECTS: Project[] = [
  {
    id: "mill-recruitment-ai",
    index: "02",
    name: "Mill Recruitment AI",
    tagline: "Automated hiring for manufacturing.",
    description:
      "A recruitment automation platform built for mill and manufacturing environments. Handles candidate management, structured interview rounds, and includes Tamil text-to-speech integration for regional accessibility.",
    category: "Full Stack · AI",
    techs: ["React", "TypeScript", "Vite", "Express.js", "PostgreSQL", "Tamil TTS"],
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
];

/* ─── Typographic preview panels (no fake screenshots) ──────────────────── */
function EduGenPreview() {
  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between p-8"
      style={{ background: "linear-gradient(135deg, #1C1C1E 0%, #2D2A26 100%)" }}
      aria-hidden="true"
    >
      {/* Faint grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "linear-gradient(#C4A882 1px,transparent 1px),linear-gradient(90deg,#C4A882 1px,transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      {/* Top badge */}
      <div className="relative flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
        <span className="text-xs font-medium text-white/60 tracking-widest uppercase">Live</span>
      </div>
      {/* Centre typographic composition */}
      <div className="relative text-center py-4">
        <p className="text-xs font-semibold tracking-[0.3em] uppercase mb-3" style={{ color: "#C4A882" }}>
          Generate
        </p>
        <div className="space-y-1">
          {["Notes", "Quizzes", "Q-Banks", "Papers"].map((item, i) => (
            <div
              key={item}
              className="text-white font-bold tracking-tight leading-none"
              style={{ fontSize: `${2.2 - i * 0.3}rem`, opacity: 1 - i * 0.15 }}
            >
              {item}
            </div>
          ))}
        </div>
        <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5">
          <span className="text-xs text-white/70 font-medium">Powered by Gemini · Ollama</span>
        </div>
      </div>
      {/* Bottom tech strip */}
      <div className="relative flex flex-wrap gap-2 justify-center">
        {["Next.js", "PostgreSQL", "Express.js"].map((t) => (
          <span key={t} className="text-[10px] font-medium px-2.5 py-1 rounded border border-white/15 text-white/50">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectPreview({ name, index, category, inProgress }: {
  name: string; index: string; category: string; inProgress?: boolean;
}) {
  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col items-center justify-center"
      style={{ background: "linear-gradient(145deg, #F7F0E6 0%, #EDE8DF 100%)" }}
      aria-hidden="true"
    >
      {/* Faint diagonal lines */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, #A67C52 0, #A67C52 1px, transparent 0, transparent 50%)",
          backgroundSize: "14px 14px",
        }}
      />
      {/* Large index number */}
      <span
        className="absolute top-4 left-5 text-[4.5rem] font-black leading-none select-none"
        style={{ color: "#A67C52", opacity: 0.12 }}
      >
        {index}
      </span>
      {/* Project name */}
      <div className="relative text-center px-4">
        <p
          className="text-[10px] font-semibold tracking-[0.3em] uppercase mb-3"
          style={{ color: "#A67C52" }}
        >
          {category.split("·")[0].trim()}
        </p>
        <p
          className="font-black tracking-tighter leading-none"
          style={{ fontSize: "clamp(1.4rem,4vw,2rem)", color: "#1C1C1E" }}
        >
          {name}
        </p>
      </div>
      {/* In progress badge */}
      {inProgress && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#A67C52]/30 bg-white/60">
          <Construction size={10} className="text-[#A67C52]" />
          <span className="text-[10px] font-semibold uppercase tracking-wide text-[#A67C52]">In Progress</span>
        </div>
      )}
    </div>
  );
}

/* ─── Shared link buttons ───────────────────────────────────────────────── */
function ProjectLinks({ name, github, demo }: { name: string; github?: string; demo?: string }) {
  return (
    <div className="flex items-center gap-2.5">
      {github && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} GitHub repository`}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded border border-[var(--color-border)] text-xs font-medium text-[var(--color-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-muted)] transition-colors duration-200"
        >
          <GitBranch size={13} aria-hidden="true" />
          Code
        </a>
      )}
      {demo && (
        <a
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} live demo`}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded text-xs font-semibold transition-all duration-200 hover:gap-2.5"
          style={{ border: "1px solid #A67C52", color: "#A67C52" }}
        >
          <ArrowUpRight size={13} aria-hidden="true" />
          Live Demo
        </a>
      )}
      {/* No-demo label — only shown when there is a GitHub repo but no live demo */}
      {github && !demo && (
        <span className="text-[11px] text-[var(--color-muted)] opacity-60 italic">
          No live demo
        </span>
      )}
    </div>
  );
}

/* ─── Component ─────────────────────────────────────────────────────────── */
export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-reveal bg-[var(--color-bg-subtle)] px-6 md:px-8 py-[var(--space-section)]"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-muted)] mb-4">
              Selected Work
            </p>
            <h2 id="projects-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--color-text)] leading-[1.1] max-w-2xl">
              Things I&rsquo;ve{" "}
              <span className="text-[var(--color-muted)] font-light">
                built<span style={{ color: "#A67C52" }}>.</span>
              </span>
            </h2>
          </div>
          <span
            className="hidden md:block text-[6rem] font-black leading-none select-none tracking-tighter"
            style={{ color: "var(--color-border)", opacity: 0.6 }}
            aria-hidden="true"
          >
            05
          </span>
        </div>

        {/* ── FEATURED: EduGen AI ─────────────────────────────────────── */}
        <article className="group relative mb-6 rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-muted)] transition-all duration-300 hover:shadow-[0_8px_32px_rgba(166,124,82,0.1)]">
          {/* Bronze hover accent */}
          <div
            className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: "linear-gradient(90deg,#A67C52,#C4A882,transparent)" }}
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left — text */}
            <div className="p-8 md:p-10 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span
                    className="text-[3.5rem] font-black leading-none select-none"
                    style={{ color: "var(--color-border)" }}
                    aria-hidden="true"
                  >
                    01
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.25em] uppercase" style={{ color: "#A67C52" }}>
                      Featured Project
                    </p>
                    <p className="text-xs text-[var(--color-muted)]">{FEATURED.category}</p>
                  </div>
                </div>

                <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text)] leading-tight mb-3">
                  {FEATURED.name}
                </h3>
                <p className="text-base font-light text-[var(--color-muted)] mb-5 leading-relaxed">
                  {FEATURED.tagline}
                </p>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-6 opacity-85">
                  {FEATURED.description}
                </p>

                <ul className="flex flex-wrap gap-2 mb-8" role="list" aria-label="EduGen AI technologies">
                  {FEATURED.techs.map((t) => (
                    <li key={t}>
                      <span className="inline-block px-2.5 py-1 rounded border border-[var(--color-border)] text-xs font-medium text-[var(--color-muted)] bg-[var(--color-bg-subtle)] leading-none">
                        {t}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-3">
                <ProjectLinks name={FEATURED.name} github={FEATURED.github} demo={FEATURED.demo} />
              </div>
            </div>

            {/* Right — typographic preview */}
            <div className="relative min-h-[280px] lg:min-h-0 overflow-hidden">
              <EduGenPreview />
            </div>
          </div>
        </article>

        {/* ── REMAINING PROJECTS — asymmetric editorial grid ──────────── */}
        {/*
          Layout:
          Row 1: Mill Recruitment AI (wide, 2/3) | RealEstateMatcher (narrow, 1/3)
          Row 2: Toyverse 3D (narrow, 1/3)       | MarginLeak (wide, 2/3)
        */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {/* Mill Recruitment AI — wide card */}
          {(() => {
            const p = PROJECTS[0];
            return (
              <article
                key={p.id}
                className="group md:col-span-2 relative rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-muted)] transition-all duration-300 hover:shadow-[0_4px_24px_rgba(166,124,82,0.08)] flex flex-col"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(90deg,#A67C52,#C4A882,transparent)" }}
                  aria-hidden="true"
                />
                {/* Preview panel */}
                <div className="h-44 flex-shrink-0">
                  <ProjectPreview name={p.name} index={p.index} category={p.category} />
                </div>
                <div className="p-6 flex flex-col gap-4 flex-1">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[10px] font-semibold tracking-[0.25em] uppercase" style={{ color: "#A67C52" }}>
                        {p.index} — {p.category}
                      </p>
                    </div>
                    <h3 className="text-xl font-bold text-[var(--color-text)] mb-1">{p.name}</h3>
                    <p className="text-xs text-[var(--color-muted)] font-light mb-3">{p.tagline}</p>
                    <p className="text-sm text-[var(--color-muted)] leading-relaxed line-clamp-3">{p.description}</p>
                  </div>
                  <div className="mt-auto space-y-3">
                    <ul className="flex flex-wrap gap-1.5" role="list" aria-label={`${p.name} technologies`}>
                      {p.techs.map((t) => (
                        <li key={t}><span className="inline-block px-2 py-0.5 rounded border border-[var(--color-border)] text-[10px] font-medium text-[var(--color-muted)] bg-[var(--color-bg-subtle)]">{t}</span></li>
                      ))}
                    </ul>
                    <ProjectLinks name={p.name} github={p.github} demo={p.demo} />
                  </div>
                </div>
              </article>
            );
          })()}

          {/* RealEstateMatcher — narrow card */}
          {(() => {
            const p = PROJECTS[1];
            return (
              <article
                key={p.id}
                className="group md:col-span-1 relative rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-muted)] transition-all duration-300 hover:shadow-[0_4px_24px_rgba(166,124,82,0.08)] flex flex-col"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(90deg,#A67C52,#C4A882,transparent)" }}
                  aria-hidden="true"
                />
                <div className="h-44 flex-shrink-0">
                  <ProjectPreview name={p.name} index={p.index} category={p.category} />
                </div>
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.25em] uppercase mb-1" style={{ color: "#A67C52" }}>
                      {p.index} — {p.category.split("·")[0].trim()}
                    </p>
                    <h3 className="text-lg font-bold text-[var(--color-text)] mb-1">{p.name}</h3>
                    <p className="text-xs text-[var(--color-muted)] font-light mb-3">{p.tagline}</p>
                    <p className="text-sm text-[var(--color-muted)] leading-relaxed line-clamp-3">{p.description}</p>
                  </div>
                  <div className="mt-auto space-y-3">
                    <ul className="flex flex-wrap gap-1.5" role="list" aria-label={`${p.name} technologies`}>
                      {p.techs.map((t) => (
                        <li key={t}><span className="inline-block px-2 py-0.5 rounded border border-[var(--color-border)] text-[10px] font-medium text-[var(--color-muted)] bg-[var(--color-bg-subtle)]">{t}</span></li>
                      ))}
                    </ul>
                    <ProjectLinks name={p.name} github={p.github} demo={p.demo} />
                  </div>
                </div>
              </article>
            );
          })()}

          {/* Toyverse 3D — narrow card */}
          {(() => {
            const p = PROJECTS[2];
            return (
              <article
                key={p.id}
                className="group md:col-span-1 relative rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-muted)] transition-all duration-300 hover:shadow-[0_4px_24px_rgba(166,124,82,0.08)] flex flex-col"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(90deg,#A67C52,#C4A882,transparent)" }}
                  aria-hidden="true"
                />
                <div className="h-44 flex-shrink-0">
                  <ProjectPreview name={p.name} index={p.index} category={p.category} />
                </div>
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.25em] uppercase mb-1" style={{ color: "#A67C52" }}>
                      {p.index} — {p.category.split("·")[0].trim()}
                    </p>
                    <h3 className="text-lg font-bold text-[var(--color-text)] mb-1">{p.name}</h3>
                    <p className="text-xs text-[var(--color-muted)] font-light mb-3">{p.tagline}</p>
                    <p className="text-sm text-[var(--color-muted)] leading-relaxed line-clamp-3">{p.description}</p>
                  </div>
                  <div className="mt-auto space-y-3">
                    <ul className="flex flex-wrap gap-1.5" role="list" aria-label={`${p.name} technologies`}>
                      {p.techs.map((t) => (
                        <li key={t}><span className="inline-block px-2 py-0.5 rounded border border-[var(--color-border)] text-[10px] font-medium text-[var(--color-muted)] bg-[var(--color-bg-subtle)]">{t}</span></li>
                      ))}
                    </ul>
                    <ProjectLinks name={p.name} github={p.github} demo={p.demo} />
                  </div>
                </div>
              </article>
            );
          })()}

          {/* MarginLeak — wide card, in progress */}
          {(() => {
            const p = PROJECTS[3];
            return (
              <article
                key={p.id}
                className="group md:col-span-2 relative rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-300 flex flex-col"
                style={{ borderStyle: "dashed", background: "var(--color-bronze-tint, #F7F0E6)" }}
              >
                <div className="h-44 flex-shrink-0">
                  <ProjectPreview name={p.name} index={p.index} category={p.category} inProgress />
                </div>
                <div className="p-6 flex flex-col gap-4 flex-1">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <p className="text-[10px] font-semibold tracking-[0.25em] uppercase" style={{ color: "#A67C52" }}>
                        {p.index} — {p.category}
                      </p>
                      <div
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border"
                        style={{ borderColor: "#C4A882", background: "rgba(166,124,82,0.08)" }}
                      >
                        <Construction size={10} style={{ color: "#A67C52" }} aria-hidden="true" />
                        <span className="text-[9px] font-bold uppercase tracking-widest" style={{ color: "#A67C52" }}>In Progress</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-[var(--color-text)] mb-1">{p.name}</h3>
                    <p className="text-xs text-[var(--color-muted)] font-light mb-3">{p.tagline}</p>
                    <p className="text-sm text-[var(--color-muted)] leading-relaxed opacity-70">{p.description}</p>
                  </div>
                  <ul className="flex flex-wrap gap-1.5 mt-auto" role="list" aria-label={`${p.name} technologies`}>
                    {p.techs.map((t) => (
                      <li key={t}><span className="inline-block px-2 py-0.5 rounded border border-[var(--color-border)] text-[10px] font-medium text-[var(--color-muted)] bg-white/60">{t}</span></li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })()}

        </div>
      </div>
    </section>
  );
}
