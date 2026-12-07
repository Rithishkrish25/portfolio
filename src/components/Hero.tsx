"use client";

import { Mail, ArrowDown, ArrowRight } from "lucide-react";

/* ─── Brand SVG icons ───────────────────────────────────────────────────── */
function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.185 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.295 2.747-1.025 2.747-1.025.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.203 22 16.447 22 12.021 22 6.484 17.523 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { label: "GitHub",   href: "https://github.com/Rithishkrish25",                   Icon: GitHubIcon   },
  { label: "LinkedIn", href: "https://linkedin.com/in/rithish-krishna-a-a302a1327", Icon: LinkedInIcon },
  { label: "Email",    href: "mailto:vkrithish25@gmail.com",                         Icon: Mail         },
];

const ROLES = [
  "Full Stack Developer",
  "AI/ML Engineer",
  "Generative AI Developer",
  "Data Analyst",
];

/* ─── Premium 3D Sculptural Composition ────────────────────────────────── */
function SculptureRK() {
  return (
    <div
      className="monogram-stage w-full h-full flex items-center justify-center select-none"
      aria-hidden="true"
    >
      <div className="monogram-cube" style={{ width: 360, height: 400 }}>
        <svg
          viewBox="0 0 360 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "100%", height: "100%", overflow: "visible" }}
        >
          <defs>
            {/* ── Metallic bronze gradient — main slab ── */}
            <linearGradient id="bronzeMain" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   stopColor="#D4A96A" stopOpacity="1" />
              <stop offset="30%"  stopColor="#A67C52" stopOpacity="1" />
              <stop offset="60%"  stopColor="#C4A882" stopOpacity="1" />
              <stop offset="100%" stopColor="#7A5C3A" stopOpacity="1" />
            </linearGradient>

            {/* ── Champagne highlight gradient ── */}
            <linearGradient id="champagne" x1="0%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%"   stopColor="#F0DDB8" stopOpacity="1" />
              <stop offset="40%"  stopColor="#C4A882" stopOpacity="1" />
              <stop offset="100%" stopColor="#8C6840" stopOpacity="1" />
            </linearGradient>

            {/* ── Dark bronze edge — depth face ── */}
            <linearGradient id="bronzeEdge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#5C3D20" stopOpacity="1" />
              <stop offset="100%" stopColor="#7A5C3A" stopOpacity="1" />
            </linearGradient>

            {/* ── Ivory glass surface ── */}
            <linearGradient id="ivoryGlass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="50%"  stopColor="#FAF8F5" stopOpacity="0.80" />
              <stop offset="100%" stopColor="#F0EDE8" stopOpacity="0.65" />
            </linearGradient>

            {/* ── Background radial glow ── */}
            <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%"   stopColor="#F7F0E6" stopOpacity="0.9" />
              <stop offset="70%"  stopColor="#FAF8F5" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#FAFAF8" stopOpacity="0"   />
            </radialGradient>

            {/* ── Metallic sheen on letters ── */}
            <linearGradient id="letterSheen" x1="0%" y1="0%" x2="30%" y2="100%">
              <stop offset="0%"   stopColor="#F0DDB8" stopOpacity="1" />
              <stop offset="45%"  stopColor="#A67C52" stopOpacity="1" />
              <stop offset="100%" stopColor="#6B4C2E" stopOpacity="1" />
            </linearGradient>

            {/* ── Soft shadow filter ── */}
            <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="4" dy="8" stdDeviation="12" floodColor="#A67C52" floodOpacity="0.18" />
            </filter>

            {/* ── Deep shadow for bottom layer ── */}
            <filter id="deepShadow" x="-30%" y="-20%" width="160%" height="160%">
              <feDropShadow dx="6" dy="14" stdDeviation="18" floodColor="#5C3D20" floodOpacity="0.22" />
            </filter>

            {/* ── Glass shimmer filter ── */}
            <filter id="glassShimmer" x="-5%" y="-5%" width="110%" height="110%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur" />
              <feOffset dx="1" dy="2" result="offsetBlur" />
              <feComposite in="SourceGraphic" in2="offsetBlur" operator="over" />
            </filter>

            {/* ── Clip paths ── */}
            <clipPath id="mainSlabClip">
              <rect x="40" y="40" width="240" height="280" rx="28" />
            </clipPath>
            <clipPath id="backSlabClip">
              <rect x="60" y="60" width="230" height="270" rx="24" />
            </clipPath>
          </defs>

          {/* ── Ambient glow backdrop ─────────────────────────────────── */}
          <ellipse cx="180" cy="210" rx="160" ry="140" fill="url(#bgGlow)" />

          {/* ── Layer 1: deep back slab (darkest, most offset) ─────────── */}
          <g filter="url(#deepShadow)">
            <rect
              x="68" y="66" width="230" height="272" rx="24"
              fill="url(#bronzeEdge)"
              opacity="0.55"
              transform="translate(10, 12)"
            />
          </g>

          {/* ── Layer 2: mid slab — bronze gradient ────────────────────── */}
          <g filter="url(#softShadow)">
            <rect
              x="54" y="52" width="238" height="278" rx="26"
              fill="url(#bronzeMain)"
              opacity="0.85"
              transform="translate(5, 7)"
            />
          </g>

          {/* ── Layer 3: main front slab — ivory glass ─────────────────── */}
          <g filter="url(#glassShimmer)">
            <rect
              x="40" y="40" width="244" height="284" rx="28"
              fill="url(#ivoryGlass)"
            />
            {/* Top-edge highlight — glass shimmer line */}
            <rect
              x="52" y="40" width="180" height="2" rx="1"
              fill="white" opacity="0.9"
            />
            {/* Left-edge highlight */}
            <rect
              x="40" y="52" width="2" height="160" rx="1"
              fill="white" opacity="0.7"
            />
          </g>

          {/* ── Layer 4: chamfered right edge — 3D depth face ─────────── */}
          <polygon
            points="284,40 304,56 304,316 284,324"
            fill="url(#bronzeEdge)"
            opacity="0.7"
          />
          {/* Bottom depth face */}
          <polygon
            points="40,324 60,340 304,316 284,324"
            fill="url(#bronzeEdge)"
            opacity="0.5"
          />

          {/* ── Champagne accent strip — top of main slab ──────────────── */}
          <rect
            x="40" y="40" width="244" height="6" rx="3"
            fill="url(#champagne)"
            opacity="0.8"
          />

          {/* ── RK letterforms — metallic raised letters ───────────────── */}
          <g filter="url(#softShadow)" clipPath="url(#mainSlabClip)">
            {/* R — main vertical stem */}
            <rect x="72" y="90" width="14" height="150" rx="7"
              fill="url(#letterSheen)" />
            {/* R — bowl top arm */}
            <path
              d="M86 90 Q140 90 148 118 Q156 148 140 160 Q124 172 86 172"
              stroke="url(#letterSheen)" strokeWidth="13"
              strokeLinecap="round" fill="none"
            />
            {/* R — leg diagonal */}
            <line x1="118" y1="168" x2="162" y2="240"
              stroke="url(#letterSheen)" strokeWidth="13"
              strokeLinecap="round"
            />

            {/* K — vertical stem */}
            <rect x="186" y="90" width="14" height="150" rx="7"
              fill="url(#letterSheen)" />
            {/* K — upper diagonal */}
            <line x1="200" y1="162" x2="264" y2="90"
              stroke="url(#letterSheen)" strokeWidth="13"
              strokeLinecap="round"
            />
            {/* K — lower diagonal */}
            <line x1="200" y1="168" x2="264" y2="240"
              stroke="url(#letterSheen)" strokeWidth="13"
              strokeLinecap="round"
            />
          </g>

          {/* ── Bronze dot accent — bottom right ───────────────────────── */}
          <circle cx="258" cy="302" r="10" fill="#A67C52" opacity="0.75" />
          <circle cx="258" cy="302" r="5"  fill="#D4A96A" opacity="0.9"  />

          {/* ── Small champagne dots — scattered ───────────────────────── */}
          <circle cx="290" cy="80"  r="5"  fill="#C4A882" opacity="0.6"  />
          <circle cx="310" cy="140" r="3"  fill="#A67C52" opacity="0.45" />
          <circle cx="298" cy="200" r="4"  fill="#C4A882" opacity="0.5"  />
          <circle cx="52"  cy="340" r="4"  fill="#A67C52" opacity="0.4"  />
          <circle cx="80"  cy="358" r="3"  fill="#C4A882" opacity="0.35" />

          {/* ── Floating satellite ring — outer orbit ──────────────────── */}
          <ellipse
            cx="180" cy="360" rx="100" ry="12"
            fill="none"
            stroke="url(#champagne)"
            strokeWidth="1.5"
            opacity="0.3"
          />

          {/* ── Corner chamfer highlight — top left ────────────────────── */}
          <path
            d="M40 68 Q40 40 68 40"
            stroke="white" strokeWidth="2.5"
            strokeLinecap="round" fill="none" opacity="0.6"
          />
        </svg>
      </div>
    </div>
  );
}

/* ─── Skill marquee strip ───────────────────────────────────────────────── */
const MARQUEE_ITEMS = [
  "Full Stack Development", "·", "Generative AI", "·",
  "Machine Learning", "·", "Data Analytics", "·",
  "React", "·", "Next.js", "·", "Python", "·", "LangGraph", "·",
  "Full Stack Development", "·", "Generative AI", "·",
  "Machine Learning", "·", "Data Analytics", "·",
  "React", "·", "Next.js", "·", "Python", "·", "LangGraph", "·",
];

/* ─── Component ─────────────────────────────────────────────────────────── */
export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col bg-[var(--color-bg)] overflow-hidden"
    >
      {/* ── Faint diagonal rule — editorial background element ─────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(135deg, var(--color-border) 0.5px, transparent 0.5px),
            linear-gradient(315deg, var(--color-border) 0.5px, transparent 0.5px)
          `,
          backgroundSize: "120px 120px",
          opacity: 0.25,
        }}
      />

      {/* ── Bronze accent stripe — left edge ─────────────────────────── */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute left-0 top-0 bottom-0 w-1"
        style={{ background: "linear-gradient(180deg, transparent 0%, #A67C52 40%, #C4A882 70%, transparent 100%)", opacity: 0.35 }}
      />

      {/* ── Main content — split layout ──────────────────────────────── */}
      <div className="relative flex-1 flex items-center">
        <div className="max-w-6xl mx-auto w-full px-6 md:px-8 pt-28 pb-12">

          {/* Asymmetric grid: text 55% / visual 45% on large screens */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_440px] gap-12 lg:gap-4 items-center">

            {/* ── Left: editorial text column ─────────────────────────── */}
            <div>

              {/* Status + year badge */}
              <div className="flex items-center gap-4 mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--color-border)] bg-white/70 backdrop-blur-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span className="text-xs font-medium text-[var(--color-muted)] tracking-wide uppercase">
                    Available
                  </span>
                </div>
                <span className="text-xs font-medium text-[var(--color-muted)] tracking-[0.2em] uppercase">
                  2026
                </span>
              </div>

              {/* Large editorial name — stacked for drama */}
              <div className="mb-6">
                <h1 className="font-bold tracking-[-0.03em] text-[var(--color-text)] leading-[0.95]">
                  <span className="block text-[clamp(3rem,8vw,6rem)]">Rithish</span>
                  <span className="block text-[clamp(3rem,8vw,6rem)]">Krishna</span>
                  <span
                    className="block text-[clamp(2rem,5vw,4rem)] font-light tracking-[-0.01em]"
                    style={{ color: "var(--color-bronze, #A67C52)" }}
                  >
                    A.
                  </span>
                </h1>
              </div>

              {/* Thin rule with bronze dot */}
              <div className="flex items-center gap-3 mb-7" aria-hidden="true">
                <div className="h-px flex-1 max-w-[3rem]" style={{ background: "var(--color-bronze, #A67C52)", opacity: 0.6 }} />
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--color-bronze, #A67C52)" }} />
              </div>

              {/* Subtitle */}
              <p className="text-lg sm:text-xl font-light text-[var(--color-muted)] mb-5 max-w-sm leading-relaxed">
                Software Developer &amp; AI Engineer
              </p>

              {/* Description */}
              <p className="text-base text-[var(--color-muted)] max-w-lg leading-relaxed mb-10 opacity-80">
                Building practical digital solutions at the intersection of Full Stack
                Development, Artificial Intelligence, Data Analytics and Generative AI.
              </p>

              {/* CTA row */}
              <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center mb-10">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-[var(--color-text)] text-white text-sm font-semibold hover:bg-[#3a3a3a] active:scale-[0.98] transition-all duration-200"
                >
                  View Projects
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center justify-center h-12 px-7 rounded-full border border-[var(--color-border)] text-[var(--color-text)] text-sm font-medium bg-white/80 hover:bg-[var(--color-border)] active:scale-[0.98] transition-all duration-200"
                >
                  Download Resume
                </a>
              </div>

              {/* Social icon circles */}
              <div className="flex items-center gap-3">
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    aria-label={label}
                    className="flex items-center justify-center w-10 h-10 rounded-full border border-[var(--color-border)] text-[var(--color-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-muted)] bg-white/80 transition-colors duration-200"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* ── Right: premium 3D sculptural composition ─────────────── */}
            <div className="hidden lg:flex items-center justify-center relative py-4">
              {/* Soft radial glow behind sculpture */}
              <div
                className="absolute rounded-full pointer-events-none"
                style={{
                  width: 420,
                  height: 420,
                  background: "radial-gradient(circle, #F7F0E6 0%, #FAF8F5 45%, transparent 70%)",
                  opacity: 0.85,
                }}
                aria-hidden="true"
              />
              {/* Ground shadow ellipse */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
                style={{
                  width: 280,
                  height: 28,
                  background: "radial-gradient(ellipse, rgba(166,124,82,0.18) 0%, transparent 70%)",
                  borderRadius: "50%",
                  bottom: "-8px",
                }}
                aria-hidden="true"
              />
              <div className="relative" style={{ width: 400, height: 440 }}>
                <SculptureRK />
              </div>
            </div>
          </div>

          {/* ── Role chips row ───────────────────────────────────────────── */}
          <div className="flex flex-wrap gap-2 mt-14 pt-8 border-t border-[var(--color-border)]">
            {ROLES.map((role) => (
              <span
                key={role}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[var(--color-border)] text-xs font-medium text-[var(--color-muted)] bg-white/80"
              >
                <span
                  className="w-1 h-1 rounded-full shrink-0"
                  style={{ background: "var(--color-bronze, #A67C52)", opacity: 0.7 }}
                  aria-hidden="true"
                />
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Marquee strip — technology ticker ────────────────────────────── */}
      <div
        className="relative border-t border-[var(--color-border)] py-4 overflow-hidden bg-white/40 backdrop-blur-sm"
        aria-hidden="true"
      >
        <div className="marquee-track flex gap-8 whitespace-nowrap" style={{ width: "max-content" }}>
          {MARQUEE_ITEMS.map((item, i) => (
            <span
              key={i}
              className={`text-xs font-medium tracking-wide uppercase ${
                item === "·"
                  ? "opacity-30 text-[var(--color-muted)]"
                  : "text-[var(--color-muted)] opacity-60"
              }`}
              style={item !== "·" ? { color: "var(--color-bronze, #A67C52)", opacity: 0.55 } : {}}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[var(--color-muted)] animate-bounce opacity-40">
        <ArrowDown size={15} />
      </div>
    </section>
  );
}
