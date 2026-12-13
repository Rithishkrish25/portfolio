import { PORTFOLIO_EXPERIENCE } from "@/data/portfolio-content";
import Reveal from "@/components/Reveal";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-reveal border-b border-[#D6E0EA]/60 bg-[#F5F6F8] px-5 py-[var(--space-section)] sm:px-8"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-x-16">
          {/* ── Heading ───────────────────────────────────────────────── */}
          <Reveal className="lg:col-span-7">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#101B2D]">
              <span
                className="h-[2px] w-8 shrink-0 bg-[#55C6B5]"
                aria-hidden="true"
              />
              05 — Experience
            </p>
            <h2
              id="experience-heading"
              className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-[#101B2D] sm:text-5xl lg:text-[3.9rem]"
            >
              Where I&rsquo;ve been{" "}
              <span className="font-normal text-[#667085]">working</span>
              <span className="text-[#0F766E]">.</span>
            </h2>
          </Reveal>

          {/* ── Introduction ──────────────────────────────────────────── */}
          <Reveal delay={120} className="lg:col-span-5 lg:self-end">
          <p className="max-w-[46ch] text-base leading-relaxed text-[#667085] sm:text-lg">
            Internship experience spanning full-stack web development and AI.
          </p>
          </Reveal>
        </div>

        {/* ── Timeline rows ───────────────────────────────────────────── */}
        <Reveal className="exp-timeline mt-14">
          <span className="exp-timeline__line" aria-hidden="true" />
          <div className="divide-y divide-[#D6E0EA]/80 border-y border-[#D6E0EA]">
          {PORTFOLIO_EXPERIENCE.map((exp, expIndex) => {
            const headingId = `${exp.id}-heading`;
            return (
              <Reveal key={exp.id} delay={Math.min(expIndex * 90, 270)}>
              <article
                key={exp.id}
                aria-labelledby={headingId}
                className="relative grid grid-cols-1 gap-y-4 py-10 pl-8 sm:pl-12 md:grid-cols-12 md:gap-x-10 lg:gap-x-16"
              >
                <span className="exp-timeline__node" aria-hidden="true" />
                {/* ── Meta rail ─────────────────────────────────────── */}
                <div className="md:col-span-12 lg:col-span-3">
                  <p
                    className="font-mono text-sm font-semibold tabular-nums text-[#0F766E]"
                    aria-hidden="true"
                  >
                    {exp.index}
                  </p>
                  <p className="mt-2 text-[15px] font-semibold text-[#101B2D] lg:mt-4">
                    {exp.period}
                  </p>
                  {exp.duration && (
                    <p className="mt-1 text-sm text-[#667085]">
                      {exp.duration}
                    </p>
                  )}
                  {exp.status && (
                    <p className="mt-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
                      <span
                        className="h-[5px] w-[5px] shrink-0 rotate-45 bg-[#55C6B5]"
                        aria-hidden="true"
                      />
                      {exp.status}
                    </p>
                  )}
                </div>

                {/* ── Role ──────────────────────────────────────────── */}
                <div className="md:col-span-12 lg:col-span-9">
                  <h3
                    id={headingId}
                    className="font-display text-2xl font-bold leading-tight tracking-tight text-[#101B2D] sm:text-3xl"
                  >
                    {exp.roleTitle}{" "}
                    <span className="font-normal text-[#667085]">
                      {exp.roleSuffix}
                    </span>
                  </h3>
                  <p className="mt-2.5 text-base text-[#667085]">
                    <span className="font-semibold text-[#171D29]">
                      {exp.company}
                    </span>
                    {exp.programme && <> — {exp.programme}</>}
                  </p>

                  {exp.responsibilities.length > 0 && (
                    <ul className="mt-6 max-w-[62ch] space-y-3.5" role="list">
                      {exp.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span
                            className="mt-[9px] h-[5px] w-[5px] shrink-0 rotate-45 bg-[#55C6B5]"
                            aria-hidden="true"
                          />
                          <p className="text-base leading-relaxed text-[#667085]">
                            {item}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}

                  {exp.techs.length > 0 && (
                    <ul
                      className="mt-7 flex flex-wrap gap-x-5 gap-y-2"
                      role="list"
                      aria-label={`${exp.company} technologies`}
                    >
                      {exp.techs.map((tech) => (
                        <li
                          key={tech}
                          className="flex items-center gap-2 text-sm font-medium text-[#171D29]"
                        >
                          <span
                            className="h-[5px] w-[5px] shrink-0 rotate-45 bg-[#55C6B5]"
                            aria-hidden="true"
                          />
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
              </Reveal>
            );
          })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
