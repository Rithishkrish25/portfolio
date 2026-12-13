import { ArrowUpRight, Check, Mail } from "lucide-react";
import { SERVICES, portfolioProfile } from "@/data/portfolio-content";
import Reveal from "@/components/Reveal";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101B2D] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-reveal border-b border-[#D6E0EA]/60 bg-white px-5 py-[var(--space-section)] sm:px-8"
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
              04 — Services
            </p>
            <h2
              id="services-heading"
              className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-[#101B2D] sm:text-5xl lg:text-[3.9rem]"
            >
              What I can{" "}
              <span className="font-normal text-[#667085]">
                build for you
              </span>
              <span className="text-[#0F766E]">.</span>
            </h2>
          </Reveal>

          {/* ── Introduction ──────────────────────────────────────────── */}
          <Reveal delay={120} className="lg:col-span-5 lg:self-end">
          <p className="max-w-[46ch] text-base leading-relaxed text-[#667085] sm:text-lg">
            Freelance help for small businesses, startups and creators —
            premium websites, practical AI tools, and focused React fixes.
          </p>
          </Reveal>
        </div>

        {/* ── Service cards ───────────────────────────────────────────── */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={i * 110} className="h-full">
            <article
              key={service.id}
              aria-labelledby={`${service.id}-service-heading`}
              className="service-card-3d flex h-full flex-col rounded-2xl border border-[#D6E0EA] bg-[#F5F6F8]/60 p-6 hover:border-[#55C6B5]/60 hover:bg-white sm:p-7"
            >
              <p
                className="font-mono text-sm font-semibold tabular-nums text-[#0F766E]"
                aria-hidden="true"
              >
                {service.index}
              </p>
              <h3
                id={`${service.id}-service-heading`}
                className="mt-3 font-display text-xl font-bold leading-tight tracking-tight text-[#101B2D] sm:text-2xl"
              >
                {service.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#667085]">
                {service.description}
              </p>

              <ul className="mt-5 space-y-2.5" role="list">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      size={16}
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-[#0F766E]"
                    />
                    <span className="text-sm leading-relaxed text-[#171D29]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <ul
                className="mt-6 flex flex-wrap gap-x-4 gap-y-2"
                role="list"
                aria-label={`${service.title} technologies`}
              >
                {service.techs.map((tech) => (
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

              {service.note && (
                <p className="mt-6 border-t border-[#D6E0EA]/80 pt-4 text-sm font-semibold text-[#0F766E]">
                  {service.note}
                </p>
              )}
            </article>
            </Reveal>
          ))}
        </div>

        {/* ── Call to action ──────────────────────────────────────────── */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={portfolioProfile.fiverr}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Hire ${portfolioProfile.name} on Fiverr`}
            className={`inline-flex h-11 items-center gap-1.5 rounded-lg bg-[#101B2D] px-5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#0F766E] motion-reduce:transition-none ${FOCUS_RING}`}
          >
            Hire me on Fiverr
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            href={`mailto:${portfolioProfile.email}`}
            aria-label={`Send email to ${portfolioProfile.name}`}
            className={`inline-flex h-11 items-center gap-1.5 rounded-lg border border-[#101B2D]/20 bg-white px-5 text-sm font-semibold text-[#101B2D] transition-colors duration-200 hover:border-[#101B2D]/50 hover:bg-[#F5F6F8] motion-reduce:transition-none ${FOCUS_RING}`}
          >
            <Mail size={14} aria-hidden="true" />
            Email me instead
          </a>
        </div>
      </div>
    </section>
  );
}
