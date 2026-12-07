"use client";

import Image from "next/image";
import Link from "next/link";

type PremiumHeroProps = {
  name?: string;
  role?: string;
  intro?: string;
  photoSrc?: string;
  resumeHref?: string;
};

export default function PremiumHero({
  name = "Rithish Krishna A",
  role = "Full Stack & AI Engineer",
  intro = "Building full-stack web apps and AI-powered tools — from a generative AI academic platform to a natural language property search engine.",
  photoSrc = "/images/profile.jpg",
  resumeHref = "/resume.pdf",
}: PremiumHeroProps) {
  return (
    <section id="hero" className="premium-hero">
      <div className="premium-hero__copy">
        <p className="premium-eyebrow"><span /> PORTFOLIO · 2026</p>
        <h1>
          <span className="premium-hero__hello">Hello, I&apos;m</span>
          <span className="premium-hero__name">{name}</span>
        </h1>
        <p className="premium-hero__role">{role}</p>
        <p className="premium-hero__intro">{intro}</p>
        <div className="premium-hero__actions">
          <Link className="premium-button premium-button--primary" href="#projects">Explore projects <span aria-hidden="true">↗</span></Link>
          <a className="premium-button premium-button--quiet" href={resumeHref} target="_blank" rel="noreferrer">View resume <span aria-hidden="true">↗</span></a>
        </div>
        <div className="premium-hero__socials">
          <a href="https://github.com/Rithishkrish25" target="_blank" rel="noreferrer" aria-label="GitHub profile">GitHub <span aria-hidden="true">↗</span></a>
          <a href="https://linkedin.com/in/rithish-krishna-a-a302a1327" target="_blank" rel="noreferrer" aria-label="LinkedIn profile">LinkedIn <span aria-hidden="true">↗</span></a>
          <a href="mailto:vkrithish25@gmail.com" aria-label="Send email">Email <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div className="premium-portrait-wrap" aria-label="Profile portrait">
        {/* Orbit container — overflow hidden clips rings on mobile without touching card shadow */}
        <div className="premium-portrait-orbits" aria-hidden="true">
          <div className="premium-portrait-orbit premium-portrait-orbit--one" />
          <div className="premium-portrait-orbit premium-portrait-orbit--two" />
        </div>
        <div className="premium-portrait-card">
          <div className="premium-portrait-card__top"><span>RK / 01</span><span>FULL STACK · AI</span></div>
          <div className="premium-portrait-card__image">
            <Image src={photoSrc} alt={`${name} profile photograph`} fill priority sizes="(max-width: 800px) 80vw, 420px" className="premium-portrait-img" />
          </div>
          <div className="premium-portrait-card__bottom"><span>BUILDING WITH PURPOSE</span><span>INDIA · 2026</span></div>
        </div>
        <div className="premium-portrait-stamp" aria-hidden="true">AI<br />×<br />WEB</div>
      </div>
    </section>
  );
}
