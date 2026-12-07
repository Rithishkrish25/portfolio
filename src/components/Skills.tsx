import { Globe, BrainCircuit, BarChart2, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface SkillCategory {
  id: string;
  index: string;
  label: string;
  sublabel: string;
  Icon: LucideIcon;
  skills: readonly string[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "fullstack",
    index: "01",
    label: "Full Stack",
    sublabel: "Development",
    Icon: Globe,
    skills: ["HTML","CSS","JavaScript","TypeScript","React","Next.js","Node.js","Express.js","PostgreSQL","Git","GitHub","Tailwind CSS"],
  },
  {
    id: "aiml",
    index: "02",
    label: "AI / Machine",
    sublabel: "Learning",
    Icon: BrainCircuit,
    skills: ["Python","Machine Learning","LangGraph","ChromaDB","Pandas"],
  },
  {
    id: "data",
    index: "03",
    label: "Data",
    sublabel: "Analytics",
    Icon: BarChart2,
    skills: ["Python","Pandas","Data Analysis","Data Visualisation","SQL","PostgreSQL"],
  },
  {
    id: "genai",
    index: "04",
    label: "Generative",
    sublabel: "AI",
    Icon: Sparkles,
    skills: ["LLMs","RAG","AI Agents","Gemini API","Ollama","Prompt Engineering"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-reveal bg-[var(--color-bg)] px-6 md:px-8 py-[var(--space-section)] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">

        {/* Header row */}
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-muted)] mb-4">
              Skills &amp; Technologies
            </p>
            <h2 id="skills-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.02em] text-[var(--color-text)] leading-[1.08] max-w-2xl">
              The tools I{" "}
              <span className="text-[var(--color-muted)] font-light">
                build with<span style={{ color: "#A67C52" }}>.</span>
              </span>
            </h2>
          </div>
          {/* Decorative count */}
          <span
            className="hidden md:block text-[5rem] font-black leading-none select-none tracking-tighter"
            style={{ color: "var(--color-border)", opacity: 0.5 }}
            aria-hidden="true"
          >
            04
          </span>
        </div>

        {/*
          Balanced 2×2 grid on desktop:
          Row 1: Full Stack (tall, row-span-2 left col) | AI/ML (top-right)
          Row 2:                                        | Data (bottom-right)
          Row 3: Generative AI — full width

          lg: 2-column explicit grid with row-span on the Full Stack card.
          md: 2 columns, all cards auto-height.
          sm/mobile: single column.
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Full Stack — featured tall card, spans 2 rows on lg */}
          {(() => {
            const c = SKILL_CATEGORIES[0];
            return (
              <article
                key={c.id}
                className="group relative md:row-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl overflow-hidden flex flex-col hover:border-[var(--color-muted)] transition-all duration-300 hover:shadow-[0_4px_24px_rgba(166,124,82,0.07)]"
              >
                {/* Hover accent */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(90deg,#A67C52,#C4A882,transparent)" }}
                  aria-hidden="true"
                />
                {/* Top visual band */}
                <div
                  className="h-20 flex items-end px-7 pb-4 shrink-0"
                  style={{ background: "linear-gradient(135deg,#F7F0E6 0%,#EDE8DF 100%)" }}
                >
                  <div className="flex items-end justify-between w-full">
                    <c.Icon size={28} style={{ color: "#A67C52" }} aria-hidden="true" />
                    <span
                      className="text-5xl font-black leading-none select-none"
                      style={{ color: "#A67C52", opacity: 0.15 }}
                      aria-hidden="true"
                    >
                      {c.index}
                    </span>
                  </div>
                </div>
                <div className="p-7 flex flex-col gap-5 flex-1">
                  <div>
                    <h3 className="text-xl font-bold text-[var(--color-text)] leading-tight">
                      {c.label}
                    </h3>
                    <p className="text-xl font-light text-[var(--color-muted)] leading-tight">{c.sublabel}</p>
                    <p className="text-xs text-[var(--color-muted)] mt-1">{c.skills.length} technologies</p>
                  </div>
                  <ul className="flex flex-wrap gap-2 flex-1" role="list" aria-label={`${c.label} skills`}>
                    {c.skills.map((skill) => (
                      <li key={skill}>
                        <span className="inline-block px-2.5 py-1 rounded border border-[var(--color-border)] text-xs font-medium text-[var(--color-muted)] bg-[var(--color-bg-subtle)] leading-none">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })()}

          {/* AI/ML + Data Analytics + Generative AI — compact cards */}
          {SKILL_CATEGORIES.slice(1).map((c) => (
            <article
              key={c.id}
              className="group relative bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl overflow-hidden flex flex-col hover:border-[var(--color-muted)] transition-all duration-300 hover:shadow-[0_4px_24px_rgba(166,124,82,0.07)]"
            >
              <div
                className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(90deg,#A67C52,#C4A882,transparent)" }}
                aria-hidden="true"
              />
              {/* Top band */}
              <div
                className="h-16 flex items-end px-6 pb-3 shrink-0"
                style={{ background: "linear-gradient(135deg,#F7F0E6 0%,#EDE8DF 100%)" }}
              >
                <div className="flex items-end justify-between w-full">
                  <c.Icon size={22} style={{ color: "#A67C52" }} aria-hidden="true" />
                  <span
                    className="text-3xl font-black leading-none select-none"
                    style={{ color: "#A67C52", opacity: 0.15 }}
                    aria-hidden="true"
                  >
                    {c.index}
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col gap-4 flex-1">
                <div>
                  <h3 className="text-base font-bold text-[var(--color-text)] leading-tight">
                    {c.label}
                  </h3>
                  <p className="text-base font-light text-[var(--color-muted)] leading-tight">{c.sublabel}</p>
                  <p className="text-xs text-[var(--color-muted)] mt-1">{c.skills.length} technologies</p>
                </div>
                {/* Separator */}
                <div className="h-px w-full" style={{ background: "var(--color-border)" }} aria-hidden="true" />
                <ul className="flex flex-wrap gap-1.5 flex-1" role="list" aria-label={`${c.label} skills`}>
                  {c.skills.map((skill) => (
                    <li key={skill}>
                      <span className="inline-block px-2 py-1 rounded border border-[var(--color-border)] text-[11px] font-medium text-[var(--color-muted)] bg-[var(--color-bg-subtle)] leading-none">
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}
