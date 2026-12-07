"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const BASE_NAV_LINKS = [
  { label: "Home",       href: "#hero"       },
  { label: "About",      href: "#about"      },
  { label: "Skills",     href: "#skills"     },
  { label: "Projects",   href: "#projects"   },
  { label: "Experience", href: "#experience" },
  { label: "Contact",    href: "#contact"    },
] as const;

const CERT_LINK = { label: "Certificates", href: "#certifications" } as const;

type NavLink = { label: string; href: string };

export default function Navbar({ showCertifications = false }: { showCertifications?: boolean }) {
  const navLinks: NavLink[] = showCertifications
    ? [
        ...BASE_NAV_LINKS.slice(0, 5),
        CERT_LINK,
        BASE_NAV_LINKS[BASE_NAV_LINKS.length - 1],
      ]
    : [...BASE_NAV_LINKS];

  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#hero");

  /* ── Scroll-aware header styling ───────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Body scroll lock while drawer is open ─────────────────────────── */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  /* ── Escape key closes drawer ──────────────────────────────────────── */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  /* ── Active section tracker — IntersectionObserver ─────────────────── */
  /*
   * Strategy: observe every section that has a nav link.
   * Keep a Map<id, ratio> and pick whichever observed section
   * has the highest intersection ratio.  This avoids flicker when
   * two sections are simultaneously partially visible (common on
   * desktop with tall sections).
   *
   * rootMargin "-20% 0px -60% 0px" means a section is "active" once
   * its top 20 % has entered the viewport — snappy but not jumpy.
   */
  const ratioMap = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1)); /* strip # */

    const pick = () => {
      let best = "";
      let bestRatio = -1;
      ratioMap.current.forEach((ratio, id) => {
        if (ratio > bestRatio) { bestRatio = ratio; best = id; }
      });
      if (best) setActiveHref(`#${best}`);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratioMap.current.set(entry.target.id, entry.intersectionRatio);
        });
        pick();
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  // navLinks changes when showCertifications toggles — re-observe then
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showCertifications]);

  /* ── Active link styling helpers ───────────────────────────────────── */
  const desktopActive = "text-[var(--color-text)] after:scale-x-100";
  const desktopBase   = "relative text-sm font-medium transition-colors duration-200 " +
    "text-[var(--color-muted)]/70 hover:text-[var(--color-text)] " +
    /* bronze underline — drawn on active, invisible otherwise */
    "after:content-[''] after:absolute after:bottom-[-3px] after:left-0 after:w-full " +
    "after:h-[2px] after:rounded-full after:scale-x-0 after:transition-transform after:duration-300 " +
    "after:origin-left after:bg-[#A67C52]";

  return (
    <>
      <header
        className={[
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-[var(--color-border)] shadow-sm"
            : "bg-transparent",
        ].join(" ")}
      >
        <nav className="max-w-6xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between">

          {/* Wordmark */}
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-[var(--color-text)] hover:opacity-70 transition-opacity select-none"
            aria-label="Rithish Krishna A — home"
          >
            RK<span className="text-[var(--color-muted)]">.</span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-7" role="list">
            {navLinks.map(({ label, href }) => {
              const isActive = activeHref === href;
              return (
                <li key={href}>
                  <a
                    href={href}
                    aria-current={isActive ? "location" : undefined}
                    className={[desktopBase, isActive ? desktopActive : ""].join(" ")}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA */}
          <a
            href="mailto:vkrithish25@gmail.com"
            className="hidden md:inline-flex items-center h-9 px-5 rounded-full bg-[var(--color-text)] text-white text-xs font-semibold tracking-wide hover:bg-[#3a3a3a] transition-colors duration-200"
          >
            Get in touch
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-md text-[var(--color-text)] hover:bg-black/5 transition-colors"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile drawer overlay */}
      <div
        className={[
          "fixed inset-0 z-40 md:hidden transition-all duration-300",
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        ].join(" ")}
        aria-hidden={!menuOpen}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/20 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
          role="presentation"
        />

        {/* Drawer panel */}
        <div
          id="mobile-menu"
          className={[
            "absolute top-0 right-0 h-full w-72 bg-[var(--color-surface)] shadow-xl flex flex-col pt-20 pb-8 px-8 transition-transform duration-300",
            menuOpen ? "translate-x-0" : "translate-x-full",
          ].join(" ")}
        >
          <ul className="flex flex-col gap-1" role="list" aria-label="Mobile navigation">
            {navLinks.map(({ label, href }, i) => {
              const isActive = activeHref === href;
              return (
                <li key={href}>
                  <a
                    href={href}
                    aria-current={isActive ? "location" : undefined}
                    className={[
                      "flex items-center gap-4 py-3.5 text-lg font-medium transition-colors border-b border-[var(--color-border)]",
                      isActive
                        ? "text-[var(--color-text)]"
                        : "text-[var(--color-text)] hover:text-[var(--color-muted)]",
                    ].join(" ")}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span
                      className="text-xs font-semibold w-5 shrink-0 select-none"
                      style={{ color: isActive ? "#A67C52" : "rgba(107,107,107,0.5)" }}
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">{label}</span>
                    {/* Active dot */}
                    {isActive && (
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: "#A67C52" }}
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="mailto:vkrithish25@gmail.com"
            className="mt-auto inline-flex items-center justify-center h-11 w-full rounded-full bg-[var(--color-text)] text-white text-sm font-medium hover:bg-[#3a3a3a] transition-colors duration-200"
            onClick={() => setMenuOpen(false)}
          >
            Get in touch
          </a>
        </div>
      </div>
    </>
  );
}
