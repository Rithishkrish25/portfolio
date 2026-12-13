"use client";

import { useSyncExternalStore } from "react";
import { ArrowUpRight, Briefcase, ExternalLink, GitBranch, Mail } from "lucide-react";
import { portfolioProfile } from "@/data/portfolio-content";

const BASE_NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

const CERT_LINK = { label: "Certifications", href: "#certifications" } as const;

const SOCIAL_LINKS = [
  {
    id: "github",
    label: "GitHub",
    href: portfolioProfile.github,
    Icon: GitBranch,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: portfolioProfile.linkedin,
    Icon: ExternalLink,
  },
  {
    id: "fiverr",
    label: "Fiverr",
    href: portfolioProfile.fiverr,
    Icon: Briefcase,
  },
  {
    id: "email",
    label: "Email",
    href: `mailto:${portfolioProfile.email}`,
    Icon: Mail,
  },
] as const;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55C6B5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101B2D]";

const subscribeYear = () => () => undefined;

export default function Footer({
  showCertifications = false,
}: {
  showCertifications?: boolean;
}) {
  const navLinks = showCertifications
    ? [
        ...BASE_NAV_LINKS.slice(0, 6),
        CERT_LINK,
        BASE_NAV_LINKS[BASE_NAV_LINKS.length - 1],
      ]
    : [...BASE_NAV_LINKS];

  const year = useSyncExternalStore(
    subscribeYear,
    () => new Date().getFullYear(),
    () => Number(portfolioProfile.year),
  );

  return (
    <footer className="bg-[#101B2D] px-5 pb-8 pt-16 text-[#D6E0EA] sm:px-8">
      <div className="mx-auto w-full max-w-[1280px]">
        {/* ── Main footer grid ────────────────────────────────────────── */}
        <div className="grid grid-cols-1 gap-10 border-b border-[#D6E0EA]/15 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand column */}
          <div className="space-y-5">
            <a
              href="#hero"
              aria-label={`${portfolioProfile.name} — back to top`}
              className={`group inline-flex items-center gap-3 rounded-md ${FOCUS_RING}`}
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#55C6B5] font-display text-[13px] font-bold tracking-[0.08em] text-[#101B2D] transition-colors duration-200 group-hover:bg-white motion-reduce:transition-none"
              >
                {portfolioProfile.monogram}
              </span>
              <span className="leading-tight">
                <span className="block font-display text-[15px] font-semibold tracking-tight text-white">
                  {portfolioProfile.name}
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D6E0EA]">
                  {portfolioProfile.role}
                </span>
              </span>
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-[#D6E0EA]">
              Building practical solutions through code, data and intelligent
              systems.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {SOCIAL_LINKS.map(({ id, label, href, Icon }) => (
                <a
                  key={id}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={
                    href.startsWith("mailto")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  aria-label={
                    id === "email"
                      ? `Send email to ${portfolioProfile.name}`
                      : `Visit ${portfolioProfile.name} on ${label}`
                  }
                  className={`flex h-10 w-10 items-center justify-center rounded-lg border border-[#D6E0EA]/25 text-[#D6E0EA] transition-colors duration-200 hover:border-[#55C6B5]/60 hover:text-white motion-reduce:transition-none ${FOCUS_RING}`}
                >
                  <Icon size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#55C6B5]">
              Navigation
            </p>
            <ul className="space-y-3" role="list">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className={`group inline-flex items-center gap-1.5 rounded text-sm text-[#D6E0EA] transition-colors duration-200 hover:text-white motion-reduce:transition-none ${FOCUS_RING}`}
                  >
                    <span>{label}</span>
                    <ArrowUpRight
                      size={11}
                      aria-hidden="true"
                      className="text-[#55C6B5] opacity-0 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:transition-none"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <div>
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#55C6B5]">
              Connect
            </p>
            <ul className="space-y-4" role="list">
              {SOCIAL_LINKS.map(({ id, label, href, Icon }) => (
                <li key={id}>
                  <a
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel={
                      href.startsWith("mailto")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={
                      id === "email"
                        ? `Send email to ${portfolioProfile.name}`
                        : `Visit ${portfolioProfile.name} on ${label}`
                    }
                    className={`group flex items-center gap-3 rounded-md ${FOCUS_RING}`}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D6E0EA]/20 bg-white/5 text-[#D6E0EA] transition-colors duration-200 group-hover:border-[#55C6B5]/60 group-hover:text-white motion-reduce:transition-none">
                      <Icon size={14} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 truncate text-sm text-[#D6E0EA] transition-colors duration-200 group-hover:text-white motion-reduce:transition-none">
                      {id === "email"
                        ? portfolioProfile.email
                        : id === "github"
                          ? portfolioProfile.githubHandle
                          : id === "fiverr"
                            ? portfolioProfile.fiverrHandle
                            : portfolioProfile.linkedinHandle}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Bottom bar ──────────────────────────────────────────────── */}
        <div className="flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#D6E0EA]">
            © {year} {portfolioProfile.name}. All rights reserved.
          </p>
          <p className="text-xs text-[#D6E0EA]">
            Designed &amp; built by {portfolioProfile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
