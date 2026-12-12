import { ArrowUpRight, GitBranch } from "lucide-react";
import { PORTFOLIO_PROJECTS, type ProjectItem } from "@/data/portfolio-content";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101B2D] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

function projectStatus(project: ProjectItem): string {
  if (project.inProgress) return "In progress";
  if (project.featured) return "Featured project";
  if (project.demo) return "Live demo available";
  return "Source code available";
}

function ProjectLinks({ project }: { project: ProjectItem }) {
  if (!project.github && !project.demo) return null;

  return (
    <div className="mt-7 flex flex-wrap items-center gap-3">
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
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#101B2D]">
              <span
                className="h-[2px] w-8 shrink-0 bg-[#55C6B5]"
                aria-hidden="true"
              />
              Selected Work
            </p>
            <h2
              id="projects-heading"
              className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-[#101B2D] sm:text-5xl lg:text-[3.35rem]"
            >
              Things I&rsquo;ve{" "}
              <span className="font-normal text-[#667085]">built</span>
              <span className="text-[#0F766E]">.</span>
            </h2>
          </div>

          {/* ── Introduction ──────────────────────────────────────────── */}
          <p className="max-w-[46ch] text-base leading-relaxed text-[#667085] sm:text-lg lg:col-span-5 lg:self-end">
            Spanning full-stack development, AI, data analytics and
            interactive 3D — with source code and live demos linked where
            available.
          </p>
        </div>

        {/* ── Case-study rows ─────────────────────────────────────────── */}
        <div className="mt-14 divide-y divide-[#D6E0EA]/80 border-y border-[#D6E0EA]">
          {PORTFOLIO_PROJECTS.map((project) => {
            const headingId = `${project.id}-heading`;
            return (
              <article
                key={project.id}
                aria-labelledby={headingId}
                className="grid grid-cols-1 gap-y-5 py-10 transition-transform duration-300 ease-out motion-safe:hover:translate-x-1 motion-reduce:transition-none md:grid-cols-12 md:gap-x-10 lg:gap-x-16"
              >
                {/* ── Meta rail ─────────────────────────────────────── */}
                <div className="md:col-span-12 lg:col-span-3">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 lg:flex-col lg:flex-wrap lg:items-start lg:gap-x-0 lg:gap-y-3">
                    <p
                      className="font-mono text-sm font-semibold tabular-nums text-[#0F766E]"
                      aria-hidden="true"
                    >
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

                {/* ── Case study ────────────────────────────────────── */}
                <div className="md:col-span-12 lg:col-span-9">
                  <h3
                    id={headingId}
                    className={`font-display font-bold leading-tight tracking-tight text-[#101B2D] ${
                      project.featured
                        ? "text-3xl sm:text-4xl"
                        : "text-2xl sm:text-3xl"
                    }`}
                  >
                    {project.name}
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
