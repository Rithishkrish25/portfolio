"use client";

import { useState, useEffect, useRef } from "react";
import type { KeyboardEvent } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { portfolioProfile } from "@/data/portfolio-content";

type NavLink = { label: string; href: string };

const BASE_NAV_LINKS: readonly NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

function buildNavLinks(showCertifications: boolean): NavLink[] {
  if (!showCertifications) return [...BASE_NAV_LINKS];
  return [
    ...BASE_NAV_LINKS.slice(0, 6),
    { label: "Certifications", href: "#certifications" },
    BASE_NAV_LINKS[BASE_NAV_LINKS.length - 1],
  ];
}

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101B2D] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

const DESKTOP_BASE =
  "relative inline-flex h-10 items-center rounded-md px-2 text-[13px] font-medium text-[#667085] transition-colors duration-200 hover:text-[#101B2D] motion-reduce:transition-none xl:text-sm " +
  "after:absolute after:left-2 after:right-2 after:bottom-[5px] after:h-[2px] after:rounded-full after:bg-[#55C6B5] after:content-[''] after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 motion-reduce:after:transition-none motion-reduce:hover:after:scale-x-0";

const DESKTOP_ACTIVE = "font-semibold text-[#101B2D] after:scale-x-100";

export default function Navbar({
  showCertifications = false,
}: {
  showCertifications?: boolean;
}) {
  const navLinks = buildNavLinks(showCertifications);

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#hero");

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  /* ── Scroll-aware header styling ───────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Body scroll lock while drawer is open ─────────────────────────── */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  /* ── Move focus into the drawer when it opens ──────────────────────── */
  useEffect(() => {
    if (!menuOpen) return;
    drawerRef.current
      ?.querySelector<HTMLElement>("a[href], button:not([disabled])")
      ?.focus();
  }, [menuOpen]);

  /* ── Escape closes the drawer and returns focus to the toggle ─────── */
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  /* ── Close the drawer when the viewport reaches desktop size ───────── */
  useEffect(() => {
    if (!menuOpen) return;
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [menuOpen]);

  /* ── Keep Tab cycling inside the open drawer ───────────────────────── */
  const handleDrawerKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return;
    const focusables =
      drawerRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
    if (!focusables || focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  /* ── Active section tracker — IntersectionObserver ─────────────────── */
  const ratioMap = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    const ids = buildNavLinks(showCertifications).map((l) => l.href.slice(1));

    const pick = () => {
      let best = "";
      let bestRatio = -1;
      ratioMap.current.forEach((ratio, id) => {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          best = id;
        }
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
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [showCertifications]);

  return (
    <>
      <header
        className={[
          "fixed left-0 right-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none",
          scrolled
            ? "border-b border-[#D6E0EA]/80 bg-white/95 shadow-[var(--shadow-navbar)] backdrop-blur-md"
            : "border-b border-transparent bg-white",
        ].join(" ")}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8"
        >
          {/* Brand */}
          <Link
            href="#hero"
            onClick={() => setActiveHref("#hero")}
            aria-label={`${portfolioProfile.name} — home`}
            className={`group flex min-w-0 items-center gap-3 rounded-md ${FOCUS_RING}`}
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#101B2D] font-display text-[13px] font-bold tracking-[0.08em] text-white transition-colors duration-200 group-hover:bg-[#0F766E] motion-reduce:transition-none"
            >
              {portfolioProfile.monogram}
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-display text-[15px] font-semibold tracking-tight text-[#101B2D]">
                {portfolioProfile.name}
              </span>
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-[#667085] lg:block">
                {portfolioProfile.role}
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-6 lg:flex xl:gap-9">
            <ul className="flex items-center gap-0.5 xl:gap-1.5" role="list">
              {navLinks.map(({ label, href }) => {
                const isActive = activeHref === href;
                return (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={() => setActiveHref(href)}
                      aria-current={isActive ? "location" : undefined}
                      className={[
                        DESKTOP_BASE,
                        FOCUS_RING,
                        isActive ? DESKTOP_ACTIVE : "",
                      ].join(" ")}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href={`mailto:${portfolioProfile.email}`}
              className={`hidden h-10 items-center rounded-lg bg-[#101B2D] px-4 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#0F766E] motion-reduce:transition-none xl:inline-flex ${FOCUS_RING}`}
            >
              Get in touch
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#101B2D] transition-colors duration-200 hover:bg-[#F5F6F8] motion-reduce:transition-none lg:hidden ${FOCUS_RING}`}
            onClick={() => {
              if (menuOpen) {
                setMenuOpen(false);
                menuButtonRef.current?.focus();
              } else {
                setMenuOpen(true);
              }
            }}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        className={[
          "fixed inset-0 z-40 transition-[visibility] duration-300 motion-reduce:transition-none lg:hidden",
          menuOpen
            ? "visible pointer-events-auto"
            : "invisible pointer-events-none",
        ].join(" ")}
      >
        {/* Backdrop */}
        <div
          className={[
            "absolute inset-0 bg-[#101B2D]/45 transition-opacity duration-300 motion-reduce:transition-none",
            menuOpen ? "opacity-100" : "opacity-0",
          ].join(" ")}
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />

        {/* Drawer panel */}
        <div
          id="mobile-menu"
          ref={drawerRef}
          onKeyDown={handleDrawerKeyDown}
          inert={!menuOpen}
          className={[
            "absolute right-0 top-0 flex h-full w-[min(360px,88vw)] flex-col border-l border-[#D6E0EA]/80 bg-white px-6 pb-6 pt-24 shadow-[var(--shadow-lg)] transition-transform duration-300 motion-reduce:transition-none",
            menuOpen ? "translate-x-0" : "translate-x-full",
          ].join(" ")}
        >
          <ul
            className="flex flex-col gap-1"
            role="list"
            aria-label="Mobile navigation"
          >
            {navLinks.map(({ label, href }, i) => {
              const isActive = activeHref === href;
              return (
                <li key={href}>
                  <a
                    href={href}
                    aria-current={isActive ? "location" : undefined}
                    className={[
                      "flex items-center gap-4 rounded-lg px-3 py-3.5 text-base font-medium transition-colors duration-200 motion-reduce:transition-none",
                      isActive
                        ? "bg-[#F5F6F8] font-semibold text-[#101B2D] shadow-[inset_3px_0_0_#55C6B5]"
                        : "text-[#667085] hover:bg-[#F5F6F8] hover:text-[#101B2D]",
                      FOCUS_RING,
                    ].join(" ")}
                    onClick={() => {
                      setActiveHref(href);
                      setMenuOpen(false);
                    }}
                  >
                    <span
                      className="w-6 shrink-0 font-mono text-xs font-semibold tabular-nums"
                      style={{ color: isActive ? "#0F766E" : "#667085" }}
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">{label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#55C6B5]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-auto border-t border-[#D6E0EA]/70 pt-6">
            <a
              href={`mailto:${portfolioProfile.email}`}
              className={`inline-flex h-12 w-full items-center justify-center rounded-lg bg-[#101B2D] text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#0F766E] motion-reduce:transition-none ${FOCUS_RING}`}
              onClick={() => setMenuOpen(false)}
            >
              Get in touch
            </a>
            <p className="mt-4 text-center text-xs text-[#667085]">
              {portfolioProfile.email}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
