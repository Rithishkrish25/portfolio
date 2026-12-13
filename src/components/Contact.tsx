import { ArrowUpRight, Briefcase, ExternalLink, FileDown, GitBranch, Mail } from "lucide-react";
import { portfolioProfile } from "@/data/portfolio-content";
import Reveal from "@/components/Reveal";

const CONTACT_ITEMS = [
  {
    id: "email",
    label: "Email",
    value: portfolioProfile.email,
    href: `mailto:${portfolioProfile.email}`,
    cta: "Send a message",
    Icon: Mail,
    external: false,
    download: false,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: portfolioProfile.linkedinHandle,
    href: portfolioProfile.linkedin,
    cta: "Connect",
    Icon: ExternalLink,
    external: true,
    download: false,
  },
  {
    id: "github",
    label: "GitHub",
    value: `github.com/${portfolioProfile.githubHandle}`,
    href: portfolioProfile.github,
    cta: "View repositories",
    Icon: GitBranch,
    external: true,
    download: false,
  },
  {
    id: "fiverr",
    label: "Fiverr",
    value: `fiverr.com/${portfolioProfile.fiverrHandle}`,
    href: portfolioProfile.fiverr,
    cta: "Hire me",
    Icon: Briefcase,
    external: true,
    download: false,
  },
  {
    id: "resume",
    label: "Resume",
    value: "Download PDF",
    href: portfolioProfile.resume,
    cta: "Download",
    Icon: FileDown,
    external: false,
    download: true,
  },
] as const;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101B2D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F6F8]";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-reveal bg-[#F5F6F8] px-5 py-[var(--space-section)] sm:px-8"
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
              06 — Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-[#101B2D] sm:text-5xl lg:text-[3.9rem]"
            >
              Let&rsquo;s build{" "}
              <span className="font-normal text-[#667085]">
                something meaningful
              </span>
              <span className="text-[#0F766E]">.</span>
            </h2>
          </Reveal>

          {/* ── Introduction ──────────────────────────────────────────── */}
          <Reveal delay={120} className="lg:col-span-5 lg:self-end">
          <p className="max-w-[46ch] text-base leading-relaxed text-[#667085] sm:text-lg">
            I&rsquo;m open to opportunities, collaborations, and conversations
            around Full Stack Development, AI, Data Analytics, and
            Generative AI.
          </p>
          </Reveal>
        </div>

        {/* ── Contact rows ────────────────────────────────────────────── */}
        <Reveal delay={80} className="mt-14">
        <div className="divide-y divide-[#D6E0EA]/80 border-y border-[#D6E0EA]">
          {CONTACT_ITEMS.map(
            ({ id, label, value, href, cta, Icon, external, download }) => (
              <a
                key={id}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                download={download || undefined}
                aria-label={
                  id === "email"
                    ? `Send email to ${portfolioProfile.name}`
                    : id === "resume"
                      ? `Download ${portfolioProfile.name} resume PDF`
                      : `Visit ${portfolioProfile.name} on ${label}`
                }
                className={`group flex items-center gap-4 rounded-lg px-2 py-5 transition-colors duration-200 hover:bg-white motion-reduce:transition-none sm:gap-6 sm:px-4 ${FOCUS_RING}`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#D6E0EA]/80 bg-white text-[#101B2D] shadow-sm">
                  <Icon size={17} aria-hidden="true" />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
                    {label}
                  </span>
                  <span className="mt-1 block break-words text-base font-semibold leading-snug text-[#101B2D] sm:text-lg">
                    {value}
                  </span>
                </span>

                <span className="hidden shrink-0 items-center gap-2 text-sm font-semibold text-[#667085] transition-colors duration-200 group-hover:text-[#101B2D] motion-reduce:transition-none sm:flex">
                  {cta}
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="opacity-70 motion-safe:transition-transform motion-safe:duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-[#667085] sm:hidden"
                />
              </a>
            ),
          )}
        </div>
        </Reveal>

        {/* ── Closing statement ─────────────────────────────────────── */}
        <Reveal className="mt-24 text-center sm:mt-32">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#0F766E]">
            Open to internships &amp; collaborations
          </p>
          <p className="contact-closing mx-auto mt-6 max-w-[16ch] font-display text-5xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            Let&rsquo;s build something people remember.
          </p>
          <a
            href={`mailto:${portfolioProfile.email}`}
            aria-label={`Send email to ${portfolioProfile.name}`}
            className={`contact-email-cta premium-button--shine mt-10 inline-flex min-h-[56px] items-center gap-3 rounded-full bg-[#101B2D] px-8 text-base font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none ${FOCUS_RING}`}
          >
            <Mail size={18} aria-hidden="true" />
            {portfolioProfile.email}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
