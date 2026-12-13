"use client";

import { useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, GitBranch } from "lucide-react";
import { PORTFOLIO_PROJECTS, type ProjectItem } from "@/data/portfolio-content";
import Reveal from "@/components/Reveal";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101B2D] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

function projectStatus(project: ProjectItem): string {
  if (project.inProgress) return "In progress";
  if (project.featured) return "Featured project";
  if (project.demo) return "Live demo available";
  return "Source code available";
}


const PROJECT_ACCENTS: Record<string, string> = {
  warrantyos: "#14B8A6",
  "edugen-ai": "#55C6B5",
  "mill-recruitment-ai": "#D4A96A",
  "real-estate-matcher": "#818CF8",
  "toyverse-3d": "#FB923C",
  "margin-leak": "#34D399",
};

function ProjectMotif({ project, accent }: { project: ProjectItem; accent: string }) {
  const soft = "rgba(214,224,234,0.55)";
  const faint = "rgba(214,224,234,0.22)";
  switch (project.id) {
    case "warrantyos":
      return (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true" focusable="false">
          <rect x="52" y="22" width="96" height="96" rx="12" fill="rgba(255,255,255,0.06)" stroke={faint} />
          {[[66,36],[110,36],[66,80]].map(([x,y]) => (
            <g key={`${x}-${y}`}>
              <rect x={x} y={y} width="24" height="24" rx="5" fill="none" stroke={accent} strokeWidth="4" />
              <rect x={x+7} y={y+7} width="10" height="10" rx="2" fill={accent} />
            </g>
          ))}
          <path d="M110 84h10v10h-10zM128 96h10v10h-10zM110 104h8v8h-8z" fill={soft} />
          <path d="M168 46h92M168 70h64M168 94h80" stroke={soft} strokeWidth="8" strokeLinecap="round" />
          <rect x="52" y="136" width="208" height="10" rx="5" fill={faint} />
          <rect x="52" y="136" width="142" height="10" rx="5" fill={accent} />
        </svg>
      );
    case "edugen-ai":
      return (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true" focusable="false">
          <rect x="86" y="18" width="148" height="144" rx="10" fill="rgba(255,255,255,0.06)" stroke={faint} />
          <rect x="104" y="38" width="82" height="10" rx="5" fill={accent} />
          <rect x="104" y="60" width="112" height="6" rx="3" fill={soft} />
          <rect x="104" y="74" width="98" height="6" rx="3" fill={faint} />
          <rect x="104" y="88" width="106" height="6" rx="3" fill={faint} />
          <circle cx="110" cy="116" r="7" fill="none" stroke={accent} strokeWidth="3" />
          <path d="M106 116l3 3 6-6" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <rect x="126" y="112" width="72" height="7" rx="3.5" fill={soft} />
          <circle cx="110" cy="140" r="7" fill="none" stroke={faint} strokeWidth="3" />
          <rect x="126" y="136" width="56" height="7" rx="3.5" fill={faint} />
        </svg>
      );
    case "mill-recruitment-ai":
      return (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true" focusable="false">
          {[36, 128, 220].map((x, col) => (
            <g key={x}>
              <rect x={x} y="24" width="72" height="132" rx="10" fill="rgba(255,255,255,0.05)" stroke={faint} />
              <rect x={x + 12} y="38" width="34" height="7" rx="3.5" fill={col === 1 ? accent : soft} />
              {[58, 96].map((y, row) => (
                <g key={y}>
                  <rect x={x + 10} y={y} width="52" height="30" rx="7" fill="rgba(255,255,255,0.07)" />
                  <circle cx={x + 22} cy={y + 15} r="6" fill={row === 0 && col === 1 ? accent : faint} />
                  <rect x={x + 33} y={y + 9} width="22" height="5" rx="2.5" fill={soft} />
                  <rect x={x + 33} y={y + 18} width="16" height="5" rx="2.5" fill={faint} />
                </g>
              ))}
            </g>
          ))}
          <path d="M108 90h16M200 90h16" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 7" />
        </svg>
      );
    case "real-estate-matcher":
      return (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true" focusable="false">
          <rect x="42" y="26" width="236" height="34" rx="17" fill="rgba(255,255,255,0.07)" stroke={faint} />
          <circle cx="66" cy="43" r="8" fill="none" stroke={accent} strokeWidth="3" />
          <path d="M72 49l7 7" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <rect x="90" y="39" width="128" height="8" rx="4" fill={soft} />
          {[42, 128, 214].map((x, i) => (
            <g key={x}>
              <rect x={x} y="78" width="72" height="78" rx="10" fill="rgba(255,255,255,0.05)" stroke={faint} />
              <path d={`M${x + 14} 112l22-18 22 18`} fill="none" stroke={i === 1 ? accent : soft} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <rect x={x + 22} y="112" width="28" height="22" rx="3" fill="none" stroke={i === 1 ? accent : faint} strokeWidth="3" />
              <rect x={x + 14} y="142" width="44" height="6" rx="3" fill={faint} />
            </g>
          ))}
        </svg>
      );
    case "toyverse-3d":
      return (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true" focusable="false">
          <path d="M0 156 L118 104 H202 L320 156 V180 H0 Z" fill="rgba(255,255,255,0.06)" />
          <path d="M160 108v12M160 130v14M160 154v16" stroke={accent} strokeWidth="5" strokeLinecap="round" strokeDasharray="2 10" />
          <g>
            <path d="M92 104c8-20 26-30 50-32h38c24 2 42 12 50 32l10 4c6 3 8 8 8 14v10H74v-10c0-6 3-11 9-14z" fill={accent} opacity="0.92" />
            <path d="M112 100c7-13 20-20 36-21h26c16 1 29 8 36 21z" fill="#101B2D" opacity="0.75" />
            <rect x="70" y="122" width="182" height="16" rx="8" fill="#101B2D" opacity="0.55" />
            <circle cx="108" cy="140" r="16" fill="#101B2D" />
            <circle cx="108" cy="140" r="7" fill={soft} />
            <circle cx="214" cy="140" r="16" fill="#101B2D" />
            <circle cx="214" cy="140" r="7" fill={soft} />
          </g>
          <circle cx="56" cy="42" r="4" fill={accent} />
          <circle cx="268" cy="34" r="5" fill={soft} />
          <circle cx="292" cy="66" r="3" fill={accent} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true" focusable="false">
          <path d="M48 24v124h228" fill="none" stroke={faint} strokeWidth="3" strokeLinecap="round" />
          {[
            { x: 72, h: 52 },
            { x: 118, h: 84 },
            { x: 164, h: 64 },
            { x: 210, h: 108 },
          ].map((bar, i) => (
            <rect key={bar.x} x={bar.x} y={148 - bar.h} width="30" height={bar.h} rx="6" fill={i === 3 ? accent : faint} />
          ))}
          <path d="M78 92l48-26 44 14 58-38" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="228" cy="42" r="6" fill={accent} />
        </svg>
      );
  }
}

function ProjectVisual({ project }: { project: ProjectItem }) {
  const accent = PROJECT_ACCENTS[project.id] ?? "#55C6B5";
  const address = project.demo
    ? project.demo.replace("https://", "")
    : project.category;
  const frameRef = useRef<HTMLDivElement>(null);
  const [screenshotFailed, setScreenshotFailed] = useState(false);
  const showScreenshot = Boolean(project.screenshot) && !screenshotFailed;

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const frame = frameRef.current;
    if (!frame) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(hover: none)").matches
    ) {
      return;
    }
    const rect = frame.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    frame.style.setProperty("--rx", `${(-py * 7).toFixed(2)}deg`);
    frame.style.setProperty("--ry", `${(px * 7).toFixed(2)}deg`);
    frame.style.setProperty("--mx", `${((px + 0.5) * 100).toFixed(1)}%`);
    frame.style.setProperty("--my", `${((py + 0.5) * 100).toFixed(1)}%`);
    frame.style.setProperty("--shift-x", `${(px * -10).toFixed(1)}px`);
    frame.style.setProperty("--shift-y", `${(py * -8).toFixed(1)}px`);
  }

  function handlePointerLeave() {
    const frame = frameRef.current;
    if (!frame) return;
    frame.style.setProperty("--rx", "0deg");
    frame.style.setProperty("--ry", "0deg");
    frame.style.setProperty("--shift-x", "0px");
    frame.style.setProperty("--shift-y", "0px");
  }

  return (
    <div className="project-visual-scene">
      <div
        ref={frameRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="project-visual-3d"
      >
        <div className="project-visual-clip overflow-hidden rounded-2xl border border-[#101B2D]/15 bg-[#101B2D]">
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3" aria-hidden="true">
            <span className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: accent }} />
            </span>
            <span className="min-w-0 truncate rounded-md bg-white/[0.07] mr-14 px-2.5 py-1 font-mono text-[11px] text-[#D6E0EA]">
              {address}
            </span>
          </div>
          {showScreenshot ? (
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#101B2D]">
              {/* Plain img: local SVG screenshot with onError motif fallback. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.screenshot}
                alt={`${project.name} live application screenshot`}
                loading="lazy"
                onError={() => setScreenshotFailed(true)}
                className="project-visual-shot h-full w-full object-cover object-top"
              />
            </div>
          ) : (
            <div
              role="img"
              aria-label={`${project.name} — ${project.tagline} (${project.category})`}
              className="aspect-[16/9] w-full p-3 sm:p-4"
              style={{
                background: `radial-gradient(ellipse 90% 90% at 50% 0%, ${accent}26 0%, transparent 65%), #101B2D`,
              }}
            >
              <div className="project-visual-shot h-full w-full" aria-hidden="true">
                <ProjectMotif project={project} accent={accent} />
              </div>
            </div>
          )}
          <div className="border-t border-white/10 px-4 py-3.5" aria-hidden="true">
            <p className="truncate font-display text-sm font-bold tracking-tight text-white">
              {project.name}
            </p>
            <p className="mt-0.5 truncate text-xs text-[#D6E0EA]">
              {project.tagline}
            </p>
          </div>
        </div>
        <div className="project-visual-sheen" aria-hidden="true" />
        <span className="project-visual-chip" aria-hidden="true">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: accent }}
          />
          {project.demo ? "Live" : project.inProgress ? "In progress" : "Source"}
        </span>
      </div>
    </div>
  );
}

function ProjectLinks({ project }: { project: ProjectItem }) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-3">
      <Link
        href={`/projects/${project.id}`}
        aria-label={`Read the ${project.name} case study`}
        className={`inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F766E]/40 bg-[#0F766E]/[0.06] px-4 text-sm font-semibold text-[#0F766E] transition-colors duration-200 hover:border-[#0F766E] hover:bg-[#0F766E] hover:text-white motion-reduce:transition-none ${FOCUS_RING}`}
      >
        Read case study
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} live demo`}
          className={`inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#101B2D] px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#0F766E] motion-reduce:transition-none ${FOCUS_RING}`}
        >
          Live demo
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} source code on GitHub`}
          className={`inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#101B2D]/20 bg-white px-4 text-sm font-semibold text-[#101B2D] transition-colors duration-200 hover:border-[#101B2D]/50 hover:bg-[#F5F6F8] motion-reduce:transition-none ${FOCUS_RING}`}
        >
          <GitBranch size={14} aria-hidden="true" />
          Source code
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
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
              03 — Selected Work
            </p>
            <h2
              id="projects-heading"
              className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-[#101B2D] sm:text-5xl lg:text-[3.9rem]"
            >
              Things I&rsquo;ve{" "}
              <span className="font-normal text-[#667085]">built</span>
              <span className="text-[#0F766E]">.</span>
            </h2>
          </Reveal>

          {/* ── Introduction ──────────────────────────────────────────── */}
          <Reveal delay={120} className="lg:col-span-5 lg:self-end">
          <p className="max-w-[46ch] text-base leading-relaxed text-[#667085] sm:text-lg">
            Spanning full-stack development, AI, data analytics and
            interactive 3D — with source code and live demos linked where
            available.
          </p>
          </Reveal>
        </div>

        {/* ── Case-study rows ─────────────────────────────────────────── */}
        <div className="mt-14 divide-y divide-[#D6E0EA]/80 border-y border-[#D6E0EA]">
          {PORTFOLIO_PROJECTS.map((project, projectIndex) => {
            const headingId = `${project.id}-heading`;
            return (
              <Reveal key={project.id} delay={Math.min(projectIndex * 60, 180)}>
              <article
                key={project.id}
                aria-labelledby={headingId}
                className="group grid grid-cols-1 gap-y-5 py-10 transition-transform duration-300 ease-out motion-safe:hover:translate-x-1 motion-reduce:transition-none md:grid-cols-12 md:gap-x-10 lg:gap-x-16"
              >
                {/* ── Meta rail ─────────────────────────────────────── */}
                <div className="md:col-span-12 lg:order-1 lg:col-span-3">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 lg:flex-col lg:flex-wrap lg:items-start lg:gap-x-0 lg:gap-y-3">
                    <p className="project-outline-index" aria-hidden="true">
                      {project.index}
                    </p>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#667085]">
                      {project.category}
                    </p>
                    <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
                      <span
                        className="h-[5px] w-[5px] shrink-0 rotate-45 bg-[#55C6B5]"
                        aria-hidden="true"
                      />
                      {projectStatus(project)}
                    </p>
                  </div>
                </div>

                {/* ── Visual panel ──────────────────────────────────── */}
                <div className="min-w-0 md:col-span-12 lg:order-3 lg:col-span-4">
                  <ProjectVisual project={project} />
                </div>

                {/* ── Case study ────────────────────────────────────── */}
                <div className="min-w-0 md:col-span-12 lg:order-2 lg:col-span-5">
                  <h3
                    id={headingId}
                    className={`font-display font-bold leading-tight tracking-tight text-[#101B2D] ${
                      project.featured
                        ? "text-3xl sm:text-4xl"
                        : "text-2xl sm:text-3xl"
                    }`}
                  >
                    <span className="project-title-sweep">{project.name}</span>
                  </h3>
                  <p className="mt-2 text-base font-medium leading-relaxed text-[#0F766E] sm:text-lg">
                    {project.tagline}
                  </p>
                  <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-[#667085]">
                    {project.description}
                  </p>

                  <ul
                    className="mt-6 flex flex-wrap gap-x-5 gap-y-2"
                    role="list"
                    aria-label={`${project.name} technologies`}
                  >
                    {project.techs.map((tech) => (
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

                  <ProjectLinks project={project} />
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
