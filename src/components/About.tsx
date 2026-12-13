import {
  portfolioProfile,
  portfolioDomains,
  PORTFOLIO_EDUCATION,
} from "@/data/portfolio-content";
import Reveal from "@/components/Reveal";

const leadSentence = portfolioProfile.aboutLead.replace(
  /^I’m\s+[^,]+,\s*a\s+/,
  "A ",
);

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-reveal overflow-hidden border-b border-[#D6E0EA]/60 bg-white px-5 py-[var(--space-section)] sm:px-8"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-16">
          {/* ── Heading ───────────────────────────────────────────────── */}
          <Reveal className="lg:col-span-7">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#101B2D]">
              <span
                className="h-[2px] w-8 shrink-0 bg-[#55C6B5]"
                aria-hidden="true"
              />
              01 — About
            </p>
            <h2
              id="about-heading"
              className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-[#101B2D] sm:text-5xl lg:text-[3.9rem]"
            >
              Turning ideas into{" "}
              <span className="font-normal text-[#667085]">
                useful applications
              </span>
              <span className="text-[#0F766E]">.</span>
            </h2>
          </Reveal>

          {/* ── Lead ──────────────────────────────────────────────────── */}
          <Reveal delay={120} className="lg:col-span-5 lg:self-end">
            <p className="border-l-2 border-[#55C6B5] pl-5 text-lg font-medium leading-relaxed text-[#171D29] sm:text-xl">
              {leadSentence}
            </p>
          </Reveal>

          {/* ── Body and focus areas ──────────────────────────────────── */}
          <Reveal delay={80} className="lg:col-span-7">
            <div className="max-w-[62ch] space-y-5">
              {portfolioProfile.aboutBio.slice(1).map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-[#667085] sm:text-lg sm:leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-12 border-t border-[#D6E0EA]/80 pt-8">
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#101B2D]">
                Focus areas
              </h3>
              <ul
                className="mt-6 grid grid-cols-1 gap-x-10 sm:grid-cols-2"
                role="list"
              >
                {portfolioDomains.map((label, i) => (
                  <li
                    key={label}
                    className="flex items-baseline gap-3 border-t border-[#D6E0EA]/60 py-4"
                  >
                    <span
                      className="shrink-0 font-mono text-xs font-semibold tabular-nums text-[#0F766E]"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[15px] font-medium text-[#171D29]">
                      {label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* ── Education ─────────────────────────────────────────────── */}
          <Reveal delay={160} className="lg:col-span-5">
          <aside aria-labelledby="education-heading">
            <div className="rounded-2xl border border-[#D6E0EA]/80 bg-[#F5F6F8] p-6 shadow-[var(--shadow-sm)] sm:p-8">
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#101B2D]">
                <span
                  className="h-[2px] w-8 shrink-0 bg-[#55C6B5]"
                  aria-hidden="true"
                />
                Education
              </p>
              <h3
                id="education-heading"
                className="mt-5 font-display text-xl font-semibold leading-snug text-[#101B2D]"
              >
                {PORTFOLIO_EDUCATION.degree}
              </h3>

              <dl className="mt-7 divide-y divide-[#D6E0EA]/70">
                <div className="py-4 first:pt-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#667085]">
                    Institution
                  </dt>
                  <dd className="mt-1.5 text-[15px] font-medium text-[#171D29]">
                    {PORTFOLIO_EDUCATION.institution}
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#667085]">
                    Graduation
                  </dt>
                  <dd className="mt-1.5 text-[15px] font-medium text-[#171D29]">
                    {PORTFOLIO_EDUCATION.graduation}
                  </dd>
                </div>
                <div className="py-4 last:pb-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#667085]">
                    CGPA
                  </dt>
                  <dd className="mt-1.5 text-[#171D29]">
                    <span className="font-display text-3xl font-bold tracking-tight text-[#101B2D]">
                      {PORTFOLIO_EDUCATION.cgpa}
                    </span>
                    <span className="ml-1.5 text-sm text-[#667085]">/ 10</span>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
