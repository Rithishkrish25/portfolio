import { Mail, ExternalLink, GitBranch, ArrowUpRight } from "lucide-react";

const BASE_NAV_LINKS = [
  { label: "Home",         href: "#hero"       },
  { label: "About",        href: "#about"      },
  { label: "Skills",       href: "#skills"     },
  { label: "Projects",     href: "#projects"   },
  { label: "Experience",   href: "#experience" },
  { label: "Contact",      href: "#contact"    },
] as const;

const CERT_LINK = { label: "Certificates", href: "#certifications" } as const;

const SOCIAL_LINKS = [
  { id: "github",   label: "GitHub",   href: "https://github.com/Rithishkrish25",                   Icon: GitBranch   },
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/rithish-krishna-a-a302a1327", Icon: ExternalLink },
  { id: "email",    label: "Email",    href: "mailto:vkrithish25@gmail.com",                         Icon: Mail        },
] as const;

export default function Footer({ showCertifications = false }: { showCertifications?: boolean }) {
  /* Build nav list: insert Certificates link before Contact when real certs exist */
  const navLinks = showCertifications
    ? [
        ...BASE_NAV_LINKS.slice(0, 5),   /* Home → Experience */
        CERT_LINK,
        BASE_NAV_LINKS[BASE_NAV_LINKS.length - 1], /* Contact */
      ]
    : [...BASE_NAV_LINKS];

  return (
    <footer
      className="relative overflow-hidden px-6 md:px-8 pt-16 pb-8"
      style={{ background: "#1A1917" }}
    >
      {/* Very subtle diagonal lines texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg,#C4A882 0,#C4A882 1px,transparent 0,transparent 50%)",
          backgroundSize: "20px 20px",
        }}
        aria-hidden="true"
      />

      {/* Bronze top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: "linear-gradient(90deg,transparent,#A67C52 20%,#C4A882 60%,transparent)" }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto">

        {/* ── Main footer grid ──────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] gap-10 pb-12 border-b border-white/[0.06]">

          {/* Brand column */}
          <div className="space-y-5">
            <a
              href="#hero"
              className="inline-flex items-baseline gap-0.5 hover:opacity-80 transition-opacity select-none"
              aria-label="Rithish Krishna A — back to top"
            >
              <span className="text-2xl font-black tracking-tight text-white">RK</span>
              <span className="text-2xl font-black" style={{ color: "#A67C52" }}>.</span>
            </a>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
              Building practical solutions through code, data and intelligent systems.
            </p>
            {/* Social icons row */}
            <div className="flex items-center gap-3 pt-1">
              {SOCIAL_LINKS.map(({ id, label, href, Icon }) => (
                <a
                  key={id}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  aria-label={id === "email" ? "Send email to Rithish Krishna A" : `Visit Rithish Krishna A on ${label}`}
                  className="flex items-center justify-center w-9 h-9 rounded-lg border transition-all duration-200 hover:border-[#A67C52] hover:bg-[#A67C52]/10"
                  style={{ borderColor: "rgba(255,255,255,0.1)" }}
                >
                  <Icon size={15} style={{ color: "rgba(255,255,255,0.5)" }} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <p className="text-[10px] font-semibold tracking-[0.25em] uppercase mb-5" style={{ color: "rgba(255,255,255,0.3)" }}>
              Navigation
            </p>
            <ul className="space-y-3" role="list">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="group inline-flex items-center gap-1.5 text-sm transition-colors duration-200"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                  >
                    <span className="group-hover:text-white transition-colors duration-200">{label}</span>
                    <ArrowUpRight
                      size={11}
                      className="opacity-0 group-hover:opacity-60 transition-opacity duration-200 -translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <div>
            <p className="text-[10px] font-semibold tracking-[0.25em] uppercase mb-5" style={{ color: "rgba(255,255,255,0.3)" }}>
              Connect
            </p>
            <ul className="space-y-4" role="list">
              {SOCIAL_LINKS.map(({ id, label, href, Icon }) => (
                <li key={id}>
                  <a
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    aria-label={id === "email" ? "Send email to Rithish Krishna A" : `Visit Rithish Krishna A on ${label}`}
                    className="group flex items-center gap-3 transition-all duration-200"
                  >
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-[#A67C52]/15"
                      style={{ background: "rgba(255,255,255,0.05)" }}
                    >
                      <Icon size={13} style={{ color: "#A67C52" }} aria-hidden="true" />
                    </div>
                    <span
                      className="text-sm transition-colors duration-200 group-hover:text-white truncate"
                      style={{ color: "rgba(255,255,255,0.5)" }}
                    >
                      {id === "email" ? "vkrithish25@gmail.com" : id === "github" ? "Rithishkrish25" : "rithish-krishna-a"}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Bottom bar ───────────────────────────────────────────────── */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            © 2026 Rithish Krishna A. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
            Designed &amp; built by Rithish Krishna A
          </p>
        </div>
      </div>
    </footer>
  );
}
