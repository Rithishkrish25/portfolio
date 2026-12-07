import { MapPin, Calendar, BookOpen } from "lucide-react";

const EDUCATION = {
  degree: "B.Tech – Artificial Intelligence and Data Science",
  institution: "Ramco Institute of Technology",
  graduation: "Expected 2028",
  cgpa: "8.2",
} as const;

const INTERESTS = [
  { label: "Full Stack Development", n: "01" },
  { label: "Artificial Intelligence & ML", n: "02" },
  { label: "Data Analytics", n: "03" },
  { label: "Generative AI", n: "04" },
] as const;

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-reveal bg-[var(--color-bg-subtle)] px-6 md:px-8 py-[var(--space-section)] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">

        {/* ── Section label ───────────────────────────────────────────── */}
        <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-muted)] mb-4">
          About Me
        </p>

        {/* ── Heading with watermark ──────────────────────────────────── */}
        <div className="relative mb-14">
          <span
            className="hidden lg:block absolute -top-8 -left-1 font-black uppercase tracking-tighter select-none pointer-events-none leading-none"
            style={{ fontSize: "9rem", color: "var(--color-border)", opacity: 0.28 }}
            aria-hidden="true"
          >
            About
          </span>
          <h2 id="about-heading" className="relative text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.02em] text-[var(--color-text)] leading-[1.08] max-w-2xl">
            Building at the intersection of{" "}
            <span className="font-light" style={{ color: "#A67C52" }}>
              Technology
            </span>{" "}
            <span className="text-[var(--color-muted)] font-light">
              and Innovation.
            </span>
          </h2>
        </div>

        {/* ── Main two-column layout ──────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-16 lg:gap-20 items-start">

          {/* Left — prose + focus areas */}
          <div>
            {/* Pull-quote opening sentence */}
            <div className="relative pl-5 mb-8">
              <div
                className="absolute left-0 top-1 bottom-1 w-[3px] rounded-full"
                style={{ background: "linear-gradient(180deg,#A67C52,#C4A882,transparent)" }}
                aria-hidden="true"
              />
              <p className="text-lg sm:text-xl font-medium text-[var(--color-text)] leading-relaxed">
                I&rsquo;m Rithish Krishna A, a B.Tech Artificial Intelligence and
                Data Science student at Ramco Institute of Technology.
              </p>
            </div>

            <div className="space-y-5 mb-10">
              <p className="text-base sm:text-lg text-[var(--color-muted)] leading-relaxed">
                I&rsquo;m interested in building practical solutions across Full
                Stack Development, Artificial Intelligence &amp; Machine Learning,
                Data Analytics, and Generative AI.
              </p>
              <p className="text-base sm:text-lg text-[var(--color-muted)] leading-relaxed">
                I enjoy turning ideas into useful applications, exploring new
                technologies, and solving real-world problems through code and data.
              </p>
              <p className="text-base sm:text-lg text-[var(--color-muted)] leading-relaxed">
                I&rsquo;m continuously improving my technical skills through
                hands-on projects and practical development experience.
              </p>
            </div>

            {/* Focus areas — numbered editorial list */}
            <div className="border-t border-[var(--color-border)] pt-8">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--color-muted)] mb-6">
                Focus Areas
              </p>
              <ul className="space-y-0" role="list">
                {INTERESTS.map(({ label, n }, i) => (
                  <li
                    key={label}
                    className={`flex items-center gap-5 py-4 ${i < INTERESTS.length - 1 ? "border-b border-[var(--color-border)]" : ""}`}
                  >
                    <span
                      className="text-xs font-bold tabular-nums shrink-0"
                      style={{ color: "#A67C52", opacity: 0.6 }}
                      aria-hidden="true"
                    >
                      {n}
                    </span>
                    <span className="text-sm font-semibold text-[var(--color-text)] tracking-wide">
                      {label}
                    </span>
                    <span
                      className="ml-auto w-4 h-px shrink-0"
                      style={{ background: "#A67C52", opacity: 0.3 }}
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right — education panel */}
          <div className="relative">
            {/* Offset background accent */}
            <div
              className="absolute -top-3 -right-3 w-full h-full rounded-2xl pointer-events-none"
              style={{ border: "1px solid #C4A882", opacity: 0.2, borderRadius: 18 }}
              aria-hidden="true"
            />

            <div className="relative bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden">
              {/* Top bronze accent bar */}
              <div
                className="h-[3px] w-full"
                style={{ background: "linear-gradient(90deg,#A67C52 0%,#C4A882 60%,transparent 100%)" }}
                aria-hidden="true"
              />

              <div className="p-7 space-y-7">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.3em] uppercase mb-1" style={{ color: "#A67C52" }}>
                      Education
                    </p>
                    <h3 className="text-base font-bold text-[var(--color-text)] leading-snug max-w-[200px]">
                      {EDUCATION.degree}
                    </h3>
                  </div>
                  <span
                    className="text-4xl font-black leading-none select-none tracking-tighter"
                    style={{ color: "var(--color-border)", opacity: 0.8 }}
                    aria-hidden="true"
                  >
                    &rsquo;28
                  </span>
                </div>

                {/* Divider */}
                <div className="h-px w-full bg-[var(--color-border)]" aria-hidden="true" />

                {/* Details */}
                <dl className="space-y-5">
                  <div className="flex items-start gap-3">
                    <div
                      className="mt-0.5 w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: "var(--color-bronze-tint, #F7F0E6)" }}
                    >
                      <MapPin size={13} style={{ color: "#A67C52" }} aria-hidden="true" />
                    </div>
                    <div>
                      <dt className="text-[10px] font-semibold tracking-widest uppercase text-[var(--color-muted)] mb-0.5">Institution</dt>
                      <dd className="text-sm font-medium text-[var(--color-text)]">{EDUCATION.institution}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div
                      className="mt-0.5 w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: "var(--color-bronze-tint, #F7F0E6)" }}
                    >
                      <Calendar size={13} style={{ color: "#A67C52" }} aria-hidden="true" />
                    </div>
                    <div>
                      <dt className="text-[10px] font-semibold tracking-widest uppercase text-[var(--color-muted)] mb-0.5">Graduation</dt>
                      <dd className="text-sm font-medium text-[var(--color-text)]">{EDUCATION.graduation}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div
                      className="mt-0.5 w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: "var(--color-bronze-tint, #F7F0E6)" }}
                    >
                      <BookOpen size={13} style={{ color: "#A67C52" }} aria-hidden="true" />
                    </div>
                    <div>
                      <dt className="text-[10px] font-semibold tracking-widest uppercase text-[var(--color-muted)] mb-0.5">CGPA</dt>
                      <dd className="text-sm font-medium text-[var(--color-text)]">
                        <span className="text-2xl font-black tracking-tight" style={{ color: "#A67C52" }}>
                          {EDUCATION.cgpa}
                        </span>
                        <span className="text-xs text-[var(--color-muted)] ml-1">/ 10</span>
                      </dd>
                    </div>
                  </div>
                </dl>

                {/* Bronze accent bar bottom */}
                <div
                  className="h-px w-full rounded-full"
                  style={{ background: "linear-gradient(90deg,#A67C52,#C4A882,transparent)", opacity: 0.35 }}
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
