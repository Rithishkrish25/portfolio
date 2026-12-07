import { MapPin, Calendar, Clock, ArrowRight } from "lucide-react";

const RESPONSIBILITIES = [
  "Building and iterating on interactive educational lab interfaces for the Thiran workforce programme.",
  "Implementing features and UI components using React and TypeScript in a production codebase.",
  "Improving responsiveness and resolving cross-browser layout issues across multiple lab modules.",
  "Applying modern frontend practices — component architecture, accessibility and performance — to real user-facing screens.",
] as const;

const TECH_TAGS = ["React","TypeScript","Frontend Development","UI/UX"] as const;

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-reveal bg-[var(--color-bg)] px-6 md:px-8 py-[var(--space-section)] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">

        <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-muted)] mb-4">
          Experience
        </p>

        <h2 id="experience-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.02em] text-[var(--color-text)] leading-[1.08] mb-14 max-w-2xl">
          Where I&rsquo;ve been{" "}
          <span className="text-[var(--color-muted)] font-light">
            working<span style={{ color: "#A67C52" }}>.</span>
          </span>
        </h2>

        {/* ── Editorial layout: year column + content ─────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-0 md:gap-10 items-start">

          {/* Year / date column */}
          <div className="hidden md:flex flex-col items-start pt-8 select-none" aria-hidden="true">
            <span
              className="text-[3.5rem] font-black leading-none tracking-tighter"
              style={{ color: "#A67C52", opacity: 0.25 }}
            >
              2026
            </span>
            {/* Vertical line */}
            <div
              className="mt-4 w-px self-center ml-6"
              style={{ height: 320, background: "linear-gradient(180deg,#A67C52 0%,transparent 100%)", opacity: 0.2 }}
            />
          </div>

          {/* Experience card */}
          <article className="relative bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden hover:border-[var(--color-muted)] transition-all duration-300 hover:shadow-[0_4px_32px_rgba(166,124,82,0.08)]">

            {/* Top bronze accent */}
            <div
              className="h-[3px] w-full"
              style={{ background: "linear-gradient(90deg,#A67C52,#C4A882,transparent)" }}
              aria-hidden="true"
            />

            <div className="p-8 md:p-10">

              {/* Role header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-7">
                <div className="space-y-3">
                  {/* Ongoing badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-subtle)]">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                    </span>
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--color-muted)]">
                      Ongoing
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight text-[var(--color-text)] leading-snug">
                    Full Stack Web Development
                    <span className="block font-light text-[var(--color-muted)]">Intern</span>
                  </h3>
                </div>

                {/* Decorative index */}
                <span
                  className="hidden sm:block text-[4rem] font-black leading-none select-none shrink-0"
                  style={{ color: "var(--color-border)", opacity: 0.6 }}
                  aria-hidden="true"
                >
                  01
                </span>
              </div>

              {/* Meta row */}
              <div className="flex flex-wrap gap-4 mb-7 pb-7 border-b border-[var(--color-border)]">
                <div className="flex items-center gap-2">
                  <div
                    className="w-6 h-6 rounded-md flex items-center justify-center shrink-0"
                    style={{ background: "var(--color-bronze-tint, #F7F0E6)" }}
                  >
                    <MapPin size={12} style={{ color: "#A67C52" }} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-[var(--color-text)]">Tarcin</span>
                    <span className="text-sm text-[var(--color-muted)]"> — Thiran Workforce Programme</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div
                    className="w-6 h-6 rounded-md flex items-center justify-center shrink-0"
                    style={{ background: "var(--color-bronze-tint, #F7F0E6)" }}
                  >
                    <Calendar size={12} style={{ color: "#A67C52" }} aria-hidden="true" />
                  </div>
                  <span className="text-sm text-[var(--color-muted)]">Nov 2026 — May 2027</span>
                </div>

                <div className="flex items-center gap-2">
                  <div
                    className="w-6 h-6 rounded-md flex items-center justify-center shrink-0"
                    style={{ background: "var(--color-bronze-tint, #F7F0E6)" }}
                  >
                    <Clock size={12} style={{ color: "#A67C52" }} aria-hidden="true" />
                  </div>
                  <span className="text-sm text-[var(--color-muted)]">6-month programme</span>
                </div>
              </div>

              {/* Responsibilities */}
              <ul className="space-y-4 mb-7" role="list">
                {RESPONSIBILITIES.map((item, i) => (
                  <li key={item} className="flex items-start gap-4">
                    <div className="flex items-center gap-2 shrink-0 mt-0.5">
                      <span
                        className="text-[10px] font-bold tabular-nums"
                        style={{ color: "#A67C52", opacity: 0.5 }}
                        aria-hidden="true"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <ArrowRight size={12} style={{ color: "#A67C52", opacity: 0.4 }} aria-hidden="true" />
                    </div>
                    <p className="text-sm text-[var(--color-muted)] leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>

              {/* Tech tags */}
              <ul className="flex flex-wrap gap-2" role="list" aria-label="Technologies used">
                {TECH_TAGS.map((tag) => (
                  <li key={tag}>
                    <span
                      className="inline-block px-3 py-1 rounded border text-xs font-medium leading-none"
                      style={{ borderColor: "#C4A882", color: "#A67C52", background: "var(--color-bronze-tint, #F7F0E6)" }}
                    >
                      {tag}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
