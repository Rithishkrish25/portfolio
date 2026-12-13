import {
  AppWindow,
  BrainCircuit,
  CodeXml,
  Database,
  Server,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio-content";
import Reveal from "@/components/Reveal";

const ICON_MAP: Record<string, LucideIcon> = {
  languages: CodeXml,
  frontend: AppWindow,
  backend: Server,
  databases: Database,
  ai: BrainCircuit,
};

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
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
              02 — Skills
            </p>
            <h2
              id="skills-heading"
              className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-[#101B2D] sm:text-5xl lg:text-[3.9rem]"
            >
              Technologies I{" "}
              <span className="font-normal text-[#667085]">build with</span>
              <span className="text-[#0F766E]">.</span>
            </h2>
          </Reveal>

          {/* ── Introduction ──────────────────────────────────────────── */}
          <Reveal delay={120} className="lg:col-span-5 lg:self-end">
          <p className="max-w-[46ch] text-base leading-relaxed text-[#667085] sm:text-lg">
            A practical stack spanning full-stack development, machine
            learning, data analytics and generative AI — drawn from the
            technologies used across my projects.
          </p>
          </Reveal>
        </div>

        {/* ── Category rows ───────────────────────────────────────────── */}
        <div className="mt-14 divide-y divide-[#D6E0EA]/80 border-y border-[#D6E0EA]">
          {SKILL_GROUPS.map((group, groupIndex) => {
            const Icon = ICON_MAP[group.id] ?? CodeXml;
            const headingId = `${group.id}-heading`;
            return (
              <Reveal key={group.id} delay={Math.min(groupIndex * 90, 270)}>
              <article
                key={group.id}
                aria-labelledby={headingId}
                className="grid grid-cols-1 gap-y-5 py-8 lg:grid-cols-12 lg:gap-x-16"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D6E0EA]/80 bg-white text-[#101B2D] shadow-sm">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <div>
                      <p
                        className="font-mono text-xs font-semibold tabular-nums text-[#0F766E]"
                        aria-hidden="true"
                      >
                        {group.index}
                      </p>
                      <h3
                        id={headingId}
                        className="mt-1 font-display text-xl font-semibold leading-snug text-[#101B2D]"
                      >
                        {group.label}
                      </h3>
                      <p className="mt-1.5 text-xs font-medium text-[#667085]">
                        {group.skills.length} skills
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <ul
                    className="grid grid-cols-1 gap-x-8 gap-y-2.5 min-[480px]:grid-cols-2 lg:grid-cols-3"
                    role="list"
                    aria-label={`${group.label} skills`}
                  >
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2.5 text-[15px] font-medium leading-snug text-[#171D29]"
                      >
                        <span
                          className="h-[5px] w-[5px] shrink-0 rotate-45 bg-[#55C6B5]"
                          aria-hidden="true"
                        />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
