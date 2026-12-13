"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { portfolioProfile } from "@/data/portfolio-content";
import { HeroSculptureFallback } from "@/components/HeroSculpture3D";

const HeroSculpture3D = dynamic(
  () => import("@/components/HeroSculpture3D"),
  {
    ssr: false,
    loading: () => <HeroSculptureFallback />,
  }
);

const ROTATING_ROLES = [
  "Full Stack Developer",
  "AI Engineer",
  "RAG & LLM Builder",
  "3D Web Creator",
] as const;

const HERO_STATS = [
  { value: 4, decimals: 0, label: "Internships" },
  { value: 6, decimals: 0, label: "Projects built" },
  { value: 8.2, decimals: 1, label: "CGPA / 10" },
  { value: 27, decimals: 0, label: "NCAT All India Rank" },
] as const;

function RotatingRole() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % ROTATING_ROLES.length),
      2400,
    );
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="premium-role-rotator" aria-hidden="true">
      <span key={index} className="premium-role-word">
        {ROTATING_ROLES[index]}
      </span>
    </span>
  );
}

function HeroStats() {
  const ref = useRef<HTMLDListElement>(null);
  const [values, setValues] = useState<number[]>(HERO_STATS.map((s) => s.value));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / 1300, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setValues(HERO_STATS.map((s) => s.value * eased));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <dl ref={ref} className="premium-hero__stats">
      {HERO_STATS.map((stat, i) => (
        <div key={stat.label} className="premium-hero__stat">
          <dd>{values[i].toFixed(stat.decimals)}</dd>
          <dt>{stat.label}</dt>
        </div>
      ))}
    </dl>
  );
}

export default function PremiumHero() {
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const spotRaf = useRef(0);
  const spotPos = useRef({ x: 0, y: 0 });

  /* Cursor spotlight: CSS vars updated via rAF, no re-render per move */
  function handleHeroMove(event: PointerEvent<HTMLElement>) {
    const el = heroRef.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(hover: none), (pointer: coarse)").matches
    ) {
      return;
    }
    const rect = el.getBoundingClientRect();
    spotPos.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    if (spotRaf.current) return;
    spotRaf.current = requestAnimationFrame(() => {
      spotRaf.current = 0;
      el.style.setProperty("--spot-x", `${spotPos.current.x.toFixed(0)}px`);
      el.style.setProperty("--spot-y", `${spotPos.current.y.toFixed(0)}px`);
      el.style.setProperty("--spot-o", "1");
    });
  }

  function handleCtaMove(event: PointerEvent<HTMLAnchorElement>) {
    const el = ctaRef.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(hover: none)").matches
    ) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const dx = (event.clientX - rect.left - rect.width / 2) * 0.18;
    const dy = (event.clientY - rect.top - rect.height / 2) * 0.28;
    el.style.transform = `translate(${Math.max(-7, Math.min(7, dx)).toFixed(1)}px, ${Math.max(-5, Math.min(5, dy)).toFixed(1)}px)`;
  }

  return (
    <section
      id="hero"
      ref={heroRef}
      className="premium-hero"
      onPointerMove={handleHeroMove}
      onPointerLeave={() => heroRef.current?.style.setProperty("--spot-o", "0")}
    >
      <div className="premium-hero__bg" aria-hidden="true">
        <span className="aurora aurora--teal" />
        <span className="aurora aurora--cyan" />
        <span className="aurora aurora--deep" />
        <span className="premium-hero__gridlines" />
        <span className="premium-hero__spotlight" />
        <span className="premium-hero__grain" />
      </div>
      <div className="premium-hero__grid">
        {/* Left: Copy column */}
        <div className="premium-hero__copy">
          <p className="premium-availability">
            <span className="premium-availability__dot" aria-hidden="true" />
            {portfolioProfile.availability}
          </p>
          <p className="premium-eyebrow">
            <span className="premium-eyebrow__dot" aria-hidden="true" />
            PORTFOLIO · {portfolioProfile.year}
          </p>
          <h1 className="premium-hero__title">
            <span className="premium-hero__greeting">Hello, I&apos;m</span>
            <span className="premium-hero__name">
              {portfolioProfile.name.split(" ").map((word, i) => (
                <span key={word} className="premium-name-mask">
                  <span
                    className="premium-name-word"
                    style={{ animationDelay: `${120 + i * 110}ms` }}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </span>
          </h1>
          <p className="premium-hero__role">
            <span className="sr-only">{portfolioProfile.role}</span>
            <RotatingRole />
          </p>
          <p className="premium-hero__intro">{portfolioProfile.summary}</p>
          <div className="premium-hero__actions">
            <Link
              ref={ctaRef}
              onPointerMove={handleCtaMove}
              onPointerLeave={() => {
                if (ctaRef.current) ctaRef.current.style.transform = "";
              }}
              className="premium-button premium-button--primary premium-button--shine"
              href="#projects"
            >
              View Projects
              <span className="premium-button__arrow" aria-hidden="true">→</span>
            </Link>
            <a
              className="premium-button premium-button--quiet"
              href={portfolioProfile.resume}
              download
            >
              Download Resume
              <span className="premium-button__arrow" aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="premium-hero__socials">
            <a
              href={portfolioProfile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="premium-social-link"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.185 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.295 2.747-1.025 2.747-1.025.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.203 22 16.447 22 12.021 22 6.484 17.523 2 12 2Z" />
              </svg>
              <span>GitHub</span>
            </a>
            <a
              href={portfolioProfile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="premium-social-link"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
              </svg>
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${portfolioProfile.email}`}
              aria-label="Send email"
              className="premium-social-link"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>Email</span>
            </a>
          </div>
          <HeroStats />
        </div>

        {/* Right: Portrait + 3D sculpture integrated */}
        <div className="premium-hero__portrait-wrap" aria-label="Profile portrait">
          {/* 3D Sculpture — positioned behind/beside portrait */}
          <div className="premium-hero__sculpture" aria-hidden="true">
            <HeroSculpture3D />
          </div>

          {/* Portrait card */}
          <div className="premium-portrait-card">
            <div className="premium-portrait-card__image">
              <Image
                src={portfolioProfile.photo}
                alt={`${portfolioProfile.name} profile photograph`}
                fill
                priority
                sizes="(max-width: 800px) 80vw, 420px"
                className="premium-portrait-img"
              />
            </div>
            <div className="premium-portrait-card__footer">
              <span className="premium-portrait-tag">
                <span aria-hidden="true">◈</span> FULL STACK & AI
              </span>
              <span className="premium-portrait-location">
                {portfolioProfile.location.toUpperCase()} · {portfolioProfile.year}
              </span>
            </div>
          </div>

          {/* Accent stamp */}
          <div className="premium-portrait-stamp" aria-hidden="true">
            AI
            <br />
            ×
            <br />
            WEB
          </div>
        </div>
      </div>
      <a href="#about" className="premium-scroll-cue" aria-label="Scroll to about section">
        <span className="premium-scroll-cue__label">Scroll</span>
        <span className="premium-scroll-cue__line" aria-hidden="true" />
      </a>
    </section>
  );
}