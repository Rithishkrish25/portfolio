import { Mail, ArrowUpRight, GitBranch, ExternalLink, FileDown } from "lucide-react";

const CONTACT_ITEMS = [
  {
    id: "email",
    label: "Email",
    value: "vkrithish25@gmail.com",
    href: "mailto:vkrithish25@gmail.com",
    cta: "Send a message",
    Icon: Mail,
    external: false,
    primary: true,
    download: false,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "rithish-krishna-a",
    href: "https://linkedin.com/in/rithish-krishna-a-a302a1327",
    cta: "Connect",
    Icon: ExternalLink,
    external: true,
    primary: false,
    download: false,
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/Rithishkrish25",
    href: "https://github.com/Rithishkrish25",
    cta: "View repositories",
    Icon: GitBranch,
    external: true,
    primary: false,
    download: false,
  },
  {
    id: "resume",
    label: "Resume",
    value: "Download PDF",
    href: "/resume.pdf",
    cta: "Download",
    Icon: FileDown,
    external: false,
    primary: false,
    download: true,
  },
] as const;

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-reveal bg-[var(--color-bg-subtle)] px-6 md:px-8 py-[var(--space-section)] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">

        <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-muted)] mb-4">
          Contact
        </p>

        {/* ── Prominent heading ───────────────────────────────────────── */}
        <div className="mb-16">
          <h2 id="contact-heading" className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-[var(--color-text)] leading-[1.0]">
            Let&rsquo;s Build
            <br />
            Something{" "}
            <span className="font-light" style={{ color: "#A67C52" }}>
              Meaningful
            </span>
            <span style={{ color: "#A67C52" }}>.</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-[var(--color-muted)] leading-relaxed max-w-lg">
            I&rsquo;m open to opportunities, collaborations, and conversations
            around Full Stack Development, AI, Data Analytics, and Generative AI.
          </p>
        </div>

        {/* ── Contact items — full-width stacked layout ───────────────── */}
        <div className="space-y-3">
          {CONTACT_ITEMS.map(({ id, label, value, href, cta, Icon, external, primary, download }) => (
            <a
              key={id}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              download={download || undefined}
              aria-label={
                id === "email"   ? "Send email to Rithish Krishna A"       :
                id === "resume"  ? "Download Rithish Krishna A resume PDF"  :
                `Visit Rithish Krishna A on ${label}`
              }
              className="group flex items-center gap-5 w-full rounded-xl border transition-all duration-300 overflow-hidden"
              style={{
                background:   primary ? "#1C1C1E" : "var(--color-surface)",
                borderColor:  primary ? "#1C1C1E" : "var(--color-border)",
              }}
            >
              {/* Left bronze accent stripe — email only */}
              <div
                className="w-1 self-stretch shrink-0"
                style={{
                  background: "linear-gradient(180deg,#A67C52,#C4A882)",
                  opacity: primary ? 0.6 : 0,
                }}
                aria-hidden="true"
              />

              {/* Icon box */}
              <div
                className="flex items-center justify-center w-11 h-11 rounded-xl shrink-0 my-4 ml-1"
                style={{
                  background: primary ? "rgba(255,255,255,0.08)" : "var(--color-bronze-tint, #F7F0E6)",
                }}
              >
                <Icon
                  size={17}
                  style={{ color: primary ? "#C4A882" : "#A67C52" }}
                  aria-hidden="true"
                />
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0 py-4">
                <p
                  className="text-[10px] font-semibold tracking-[0.25em] uppercase mb-0.5"
                  style={{ color: primary ? "rgba(255,255,255,0.4)" : "#A67C52" }}
                >
                  {label}
                </p>
                <p
                  className="text-sm font-semibold truncate"
                  style={{ color: primary ? "#FFFFFF" : "var(--color-text)" }}
                >
                  {value}
                </p>
              </div>

              {/* CTA + arrow — hidden on small mobile */}
              <div
                className="hidden sm:flex items-center gap-2 pr-6 shrink-0 transition-all duration-200 group-hover:gap-3"
                style={{ color: primary ? "rgba(255,255,255,0.5)" : "var(--color-muted)" }}
              >
                <span className="text-xs font-medium">{cta}</span>
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>

              {/* Mobile arrow only */}
              <div
                className="sm:hidden pr-5 shrink-0"
                style={{ color: primary ? "rgba(255,255,255,0.4)" : "var(--color-muted)" }}
              >
                <ArrowUpRight size={16} aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>

        {/* ── Decorative bottom rule ──────────────────────────────────── */}
        <div
          className="mt-14 h-px w-full"
          style={{ background: "linear-gradient(90deg,#A67C52,#C4A882,transparent)", opacity: 0.3 }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
