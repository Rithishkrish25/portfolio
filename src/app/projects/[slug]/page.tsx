import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, GitBranch } from "lucide-react";
import { PORTFOLIO_PROJECTS, portfolioProfile } from "@/data/portfolio-content";
import { CASE_STUDIES, getCaseStudy } from "@/data/case-studies";
import Reveal from "@/components/Reveal";

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.id === slug);
  if (!project) return {};
  const title = `${project.name} — Case Study | ${portfolioProfile.name}`;
  return {
    title,
    description: `${project.tagline} ${project.description}`,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title,
      description: project.tagline,
      type: "article",
      url: `/projects/${slug}`,
      images: project.screenshot
        ? [{ url: project.screenshot, alt: `${project.name} screenshot` }]
        : [{ url: "/og-image", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.tagline,
      images: [project.screenshot ?? "/og-image"],
    },
  };
}

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55C6B5] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#101B2D]">
      <span className="h-[2px] w-8 shrink-0 bg-[#55C6B5]" aria-hidden="true" />
      {children}
    </h2>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.id === slug);
  const study = getCaseStudy(slug);
  if (!project || !study) notFound();

  const index = PORTFOLIO_PROJECTS.findIndex((p) => p.id === slug);
  const next = PORTFOLIO_PROJECTS[(index + 1) % PORTFOLIO_PROJECTS.length];
  const status = project.inProgress
    ? "In progress"
    : project.demo
      ? "Live demo available"
      : "Source code available";

  return (
    <>
      <header className="border-b border-[#D6E0EA]/60 bg-white px-5 py-5 sm:px-8">
        <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4">
          <Link
            href="/#projects"
            className={`inline-flex items-center gap-2 text-sm font-semibold text-[#101B2D] transition-colors hover:text-[#0F766E] motion-reduce:transition-none ${FOCUS_RING} rounded-lg px-1 py-1`}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All projects
          </Link>
          <Link
            href="/"
            aria-label={`${portfolioProfile.name} — home`}
            className={`font-display text-sm font-bold tracking-tight text-[#101B2D] ${FOCUS_RING} rounded-lg px-1 py-1`}
          >
            {portfolioProfile.name}
            <span className="text-[#0F766E]">.</span>
          </Link>
        </div>
      </header>

      <main id="main-content" className="bg-white">
        {/* ── Hero ─────────────────────────────────────────────────── */}
        <section className="px-5 pb-14 pt-12 sm:px-8 sm:pt-16">
          <div className="mx-auto w-full max-w-[1280px]">
            <Reveal>
              <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#667085]">
                <span className="text-[#0F766E]">{project.index}</span>
                <span>{project.category}</span>
                <span className="flex items-center gap-2 text-[#0F766E]">
                  <span
                    className="h-[5px] w-[5px] rotate-45"
                    style={{ background: study.accent }}
                    aria-hidden="true"
                  />
                  {status}
                </span>
              </p>
              <h1 className="mt-5 font-display text-5xl font-bold leading-[1.02] tracking-[-0.03em] text-[#101B2D] sm:text-6xl lg:text-7xl">
                {project.name}
                <span style={{ color: study.accent }}>.</span>
              </h1>
              <p className="mt-4 max-w-[56ch] text-lg font-medium leading-relaxed text-[#0F766E] sm:text-xl">
                {project.tagline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} live demo`}
                    className={`inline-flex h-11 items-center gap-1.5 rounded-lg bg-[#101B2D] px-5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#0F766E] motion-reduce:transition-none ${FOCUS_RING}`}
                  >
                    Live demo
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} source code on GitHub`}
                    className={`inline-flex h-11 items-center gap-1.5 rounded-lg border border-[#101B2D]/20 bg-white px-5 text-sm font-semibold text-[#101B2D] transition-colors duration-200 hover:border-[#101B2D]/50 hover:bg-[#F5F6F8] motion-reduce:transition-none ${FOCUS_RING}`}
                  >
                    <GitBranch size={15} aria-hidden="true" />
                    Source code
                  </a>
                )}
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-12 overflow-hidden rounded-2xl border border-[#101B2D]/15 bg-[#101B2D] shadow-[0_32px_80px_-32px_rgba(16,27,45,0.45)]">
                <div
                  className="flex items-center gap-3 border-b border-white/10 px-4 py-3"
                  aria-hidden="true"
                >
                  <span className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: study.accent }}
                    />
                  </span>
                  <span className="min-w-0 truncate rounded-md bg-white/[0.07] px-2.5 py-1 font-mono text-[11px] text-[#D6E0EA]">
                    {project.demo
                      ? project.demo.replace("https://", "")
                      : project.category}
                  </span>
                </div>
                {project.screenshot ? (
                  /* Plain img: local SVG screenshot asset. */
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={project.screenshot}
                    alt={`${project.name} live application screenshot`}
                    loading="eager"
                    className="aspect-[16/9] w-full object-cover object-top"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`${project.name} — ${project.tagline} (${project.category})`}
                    className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-3 p-8 text-center"
                    style={{
                      background: `radial-gradient(ellipse 90% 90% at 50% 0%, ${study.accent}2e 0%, transparent 65%), #101B2D`,
                    }}
                  >
                    <p
                      className="font-display text-7xl font-bold tracking-tight sm:text-8xl"
                      style={{ color: study.accent }}
                      aria-hidden="true"
                    >
                      {project.index}
                    </p>
                    <p className="max-w-[42ch] text-base font-medium text-[#D6E0EA]">
                      {project.tagline}
                    </p>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6E0EA]/70">
                      {project.inProgress
                        ? "In development — no demo yet"
                        : "Source code available"}
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Body ─────────────────────────────────────────────────── */}
        <section className="border-t border-[#D6E0EA]/60 px-5 py-14 sm:px-8">
          <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-y-14 lg:grid-cols-12 lg:gap-x-16">
            <div className="space-y-14 lg:col-span-7">
              <Reveal>
                <SectionHeading>The problem</SectionHeading>
                <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[#171D29] sm:text-lg sm:leading-relaxed">
                  {study.problem}
                </p>
              </Reveal>

              <Reveal>
                <SectionHeading>What I built</SectionHeading>
                <ul role="list" className="mt-5 space-y-4">
                  {study.built.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-base leading-relaxed text-[#171D29]"
                    >
                      <span
                        className="mt-[9px] h-[6px] w-[6px] shrink-0 rotate-45"
                        style={{ background: study.accent }}
                        aria-hidden="true"
                      />
                      <span className="max-w-[62ch]">{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal>
                <SectionHeading>How it works</SectionHeading>
                <ol role="list" className="mt-6 space-y-0">
                  {study.howItWorks.map((step, i) => (
                    <li
                      key={step.title}
                      className="relative flex gap-5 pb-8 last:pb-0"
                    >
                      {i < study.howItWorks.length - 1 && (
                        <span
                          className="absolute left-[17px] top-10 h-[calc(100%-2.25rem)] w-px bg-[#D6E0EA]"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className="z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D6E0EA] bg-white font-mono text-xs font-bold text-[#0F766E]"
                        aria-hidden="true"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 pt-1">
                        <h3 className="font-display text-lg font-bold tracking-tight text-[#101B2D]">
                          {step.title}
                        </h3>
                        <p className="mt-1 max-w-[60ch] text-base leading-relaxed text-[#667085]">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>

            <aside className="lg:col-span-5">
              <Reveal delay={100}>
                <div className="space-y-6 lg:sticky lg:top-8">
                  <div className="rounded-2xl border border-[#D6E0EA]/80 bg-[#F5F6F8] p-6 sm:p-7">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#101B2D]">
                      Tech stack
                    </h2>
                    <ul
                      role="list"
                      aria-label={`${project.name} technologies`}
                      className="mt-5 flex flex-wrap gap-2"
                    >
                      {project.techs.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-[#101B2D]/12 bg-white px-3 py-1.5 text-sm font-medium text-[#171D29]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[#D6E0EA]/80 bg-white p-6 sm:p-7">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#101B2D]">
                      Status, honestly
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#171D29]">
                      {study.status}
                    </p>
                    <ul role="list" className="mt-4 space-y-3">
                      {study.limitations.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm leading-relaxed text-[#667085]"
                        >
                          <span
                            className="mt-[7px] h-[5px] w-[5px] shrink-0 rotate-45 bg-[#D4A96A]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </section>

        {/* ── Next project ─────────────────────────────────────────── */}
        <section className="border-t border-[#D6E0EA]/60 bg-[#101B2D] px-5 py-14 sm:px-8">
          <div className="mx-auto w-full max-w-[1280px]">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D6E0EA]">
                Next project
              </p>
              <Link
                href={`/projects/${next.id}`}
                aria-label={`Next case study: ${next.name}`}
                className={`group mt-4 inline-flex flex-wrap items-center gap-4 rounded-2xl px-1 py-1 ${FOCUS_RING} focus-visible:ring-offset-[#101B2D]`}
              >
                <span className="font-display text-4xl font-bold tracking-tight text-white transition-colors group-hover:text-[#55C6B5] motion-reduce:transition-none sm:text-5xl">
                  {next.name}
                </span>
                <ArrowRight
                  size={32}
                  className="text-[#55C6B5] transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </Link>
              <p className="mt-3 text-base text-[#D6E0EA]">{next.tagline}</p>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
