"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { X, ExternalLink, FileText, Award, ArrowUpRight } from "lucide-react";
import { CERTIFICATIONS } from "@/data/certifications";
import type { Certificate } from "@/data/certifications";

/* ─── Delay class map ───────────────────────────────────────────────────── */
const DELAY_CLASSES = [
  "cert-delay-1",
  "cert-delay-2",
  "cert-delay-3",
  "cert-delay-4",
  "cert-delay-5",
  "cert-delay-6",
];

/* ─── Certificate preview in the frame ─────────────────────────────────── */
function CertAsset({ cert, size = "gallery" }: { cert: Certificate; size?: "gallery" | "modal" }) {
  const isImage = cert.assetType === "image";
  const isPdf   = cert.assetType === "pdf";
  const hasAsset = cert.assetPath !== "";

  if (isImage && hasAsset) {
    return (
      <div className="relative w-full h-full overflow-hidden">
        <Image
          src={cert.assetPath}
          alt={`${cert.title} certificate`}
          fill
          className={`object-cover transition-transform duration-700 ${size === "gallery" ? "group-hover:scale-[1.03]" : ""}`}
          sizes={size === "modal" ? "(max-width: 768px) 90vw, 60vw" : "(max-width: 768px) 100vw, 33vw"}
          priority={size === "modal"}
        />
      </div>
    );
  }

  if (isPdf && hasAsset && size === "modal") {
    return (
      <iframe
        src={cert.assetPath}
        title={`${cert.title} PDF`}
        className="w-full h-full border-0"
        aria-label={`PDF viewer for ${cert.title}`}
      />
    );
  }

  /* Typographic placeholder */
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center gap-4 px-6 text-center"
      style={{ background: "linear-gradient(145deg,#F7F0E6 0%,#EDE8DF 100%)" }}
    >
      {isPdf ? (
        <FileText size={size === "modal" ? 48 : 32} style={{ color: "#A67C52", opacity: 0.5 }} aria-hidden="true" />
      ) : (
        <Award size={size === "modal" ? 48 : 32} style={{ color: "#A67C52", opacity: 0.4 }} aria-hidden="true" />
      )}
      <span
        className="font-semibold tracking-[0.18em] uppercase"
        style={{ fontSize: size === "modal" ? "0.75rem" : "0.65rem", color: "#A67C52", opacity: 0.6 }}
      >
        {cert.placeholder
          ? "Add certificate asset"
          : isPdf
          ? "PDF Certificate"
          : "No asset uploaded"}
      </span>
      {cert.placeholder && (
        <span
          className="text-[10px] leading-relaxed max-w-[180px]"
          style={{ color: "#A67C52", opacity: 0.45 }}
        >
          Place your file in{" "}
          <code className="font-mono bg-white/50 px-1 py-0.5 rounded">
            public/certificates/
          </code>
        </span>
      )}
    </div>
  );
}

/* ─── Modal ─────────────────────────────────────────────────────────────── */
function CertModal({
  cert,
  onClose,
  openerRef,
}: {
  cert: Certificate;
  onClose: () => void;
  openerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  /* All keyboard-focusable elements inside the modal panel */
  const getFocusable = (): HTMLElement[] => {
    if (!panelRef.current) return [];
    return Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    /* Focus the close button on open */
    closeRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab") {
        const focusable = getFocusable();
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last  = focusable[focusable.length - 1];
        if (e.shiftKey) {
          /* Shift+Tab — wrap to last */
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          /* Tab — wrap to first */
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
      /* Restore focus to the cert frame that opened the modal */
      openerRef.current?.focus();
    };
  // onClose identity is stable per render; openerRef is a ref — neither needs re-running
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hasLink  = cert.credentialUrl !== "";
  const hasAsset = cert.assetPath !== "";
  const isPdf    = cert.assetType === "pdf";
  const isImage  = cert.assetType === "image";

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[90] flex items-center justify-center p-4 md:p-8"
      style={{ background: "rgba(28,28,30,0.72)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate preview: ${cert.title}`}
    >
      <div
        className="modal-panel relative w-full max-w-4xl max-h-[90vh] rounded-2xl overflow-hidden flex flex-col"
        ref={panelRef}
        style={{
          background: "#FAFAF8",
          boxShadow: "0 32px 80px rgba(0,0,0,0.3), 0 0 0 1px rgba(166,124,82,0.2)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Bronze top bar */}
        <div
          className="cert-frame-shimmer h-[3px] w-full shrink-0"
          aria-hidden="true"
        />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[var(--color-border)] shrink-0">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.25em] uppercase mb-1" style={{ color: "#A67C52" }}>
              {cert.placeholder ? "Organisation" : cert.organisation}
            </p>
            <h3 className="text-lg sm:text-xl font-bold text-[var(--color-text)] leading-snug">
              {cert.placeholder ? "Certificate Title" : cert.title}
            </h3>
            <p className="text-xs text-[var(--color-muted)] mt-1">
              {cert.placeholder ? "Month YYYY" : cert.issueDate}
            </p>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close certificate preview"
            className="shrink-0 w-9 h-9 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-muted)] transition-colors duration-200 mt-0.5"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Asset area */}
        <div
          className="relative flex-1 overflow-hidden"
          style={{ minHeight: isPdf && hasAsset ? "60vh" : "40vh" }}
        >
          <CertAsset cert={cert} size="modal" />
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-t border-[var(--color-border)] shrink-0">
          <p className="text-xs text-[var(--color-muted)]">
            {cert.placeholder
              ? "Replace this placeholder in src/data/certifications.ts"
              : `Issued by ${cert.organisation}`}
          </p>
          <div className="flex items-center gap-3">
            {hasLink && !cert.placeholder && (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${cert.title} credential`}
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg text-xs font-semibold transition-all duration-200 hover:gap-2.5"
                style={{ border: "1px solid #A67C52", color: "#A67C52" }}
              >
                <ExternalLink size={13} aria-hidden="true" />
                Verify Credential
              </a>
            )}
            {isPdf && hasAsset && !cert.placeholder && (
              <a
                href={cert.assetPath}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Download ${cert.title} PDF`}
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg text-xs font-semibold text-white transition-colors duration-200 hover:opacity-90"
                style={{ background: "#1C1C1E" }}
              >
                <FileText size={13} aria-hidden="true" />
                Open PDF
              </a>
            )}
            {isImage && hasAsset && !hasLink && !cert.placeholder && (
              <a
                href={cert.assetPath}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open full size ${cert.title}`}
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg text-xs font-semibold text-white transition-colors duration-200 hover:opacity-90"
                style={{ background: "#1C1C1E" }}
              >
                <ArrowUpRight size={13} aria-hidden="true" />
                Full Size
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── 3D Tilt frame ─────────────────────────────────────────────────────── */
function CertFrame({
  cert,
  index,
  isFeatured,
  onOpen,
}: {
  cert: Certificate;
  index: number;
  isFeatured: boolean;
  onOpen: (cert: Certificate, ref: React.RefObject<HTMLDivElement | null>) => void;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const rafRef   = useRef<number | null>(null);

  /* Tilt on mouse move — desktop only */
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;  /* -0.5 → 0.5 */
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    const tiltX =  y * (isFeatured ? 10 : 14);
    const tiltY = -x * (isFeatured ? 10 : 14);
    const lift   = isFeatured ? "translateZ(16px)" : "translateZ(10px)";
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (frameRef.current) {
        frameRef.current.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) ${lift}`;
      }
    });
  }, [isFeatured]);

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (frameRef.current) {
      frameRef.current.style.transform = "";
    }
  }, []);

  const delayClass = DELAY_CLASSES[index % DELAY_CLASSES.length];

  return (
    <div
      className={`atelier-stage ${isFeatured ? "md:col-span-2 md:row-span-2" : ""}`}
    >
      <div
        ref={frameRef}
        className={`cert-frame cert-entrance ${delayClass} group relative cursor-pointer`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onOpen(cert, frameRef)}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(cert, frameRef); }}}
        tabIndex={0}
        role="button"
        aria-label={`View ${cert.placeholder ? "placeholder certificate" : cert.title}`}
      >
        {/* ── Metallic outer frame ── */}
        <div
          className="cert-frame-shimmer p-[3px] rounded-xl"
          style={{
            boxShadow: "0 8px 32px rgba(166,124,82,0.15), 0 2px 8px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.4)",
          }}
        >
          {/* Inner white matte */}
          <div
            className="p-2 rounded-[10px] bg-white"
            style={{ boxShadow: "inset 0 1px 3px rgba(0,0,0,0.04)" }}
          >
            {/* Asset */}
            <div
              className="relative overflow-hidden rounded-lg bg-[var(--color-bg-subtle)]"
              style={{ aspectRatio: isFeatured ? "16/10" : "4/3" }}
            >
              <CertAsset cert={cert} size="gallery" />

              {/* Placeholder overlay */}
              {cert.placeholder && (
                <div
                  className="absolute top-2 right-2 px-2 py-1 rounded text-[9px] font-bold uppercase tracking-widest"
                  style={{ background: "rgba(247,240,230,0.92)", color: "#A67C52", border: "1px solid #C4A882" }}
                >
                  Sample
                </div>
              )}

              {/* Hover overlay — click to view */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "rgba(28,28,30,0.35)" }}
              >
                <span className="text-white text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full"
                  style={{ border: "1px solid rgba(255,255,255,0.4)", background: "rgba(28,28,30,0.5)", backdropFilter: "blur(4px)" }}
                >
                  View
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Info below frame ── */}
        <div className="mt-3 px-1">
          <p
            className="text-[10px] font-semibold tracking-[0.22em] uppercase mb-0.5 truncate"
            style={{ color: "#A67C52" }}
          >
            {cert.placeholder ? "Organisation" : cert.organisation}
          </p>
          <p className={`font-bold text-[var(--color-text)] leading-snug truncate ${isFeatured ? "text-base" : "text-sm"}`}>
            {cert.placeholder ? "Certificate Title" : cert.title}
          </p>
          <p className="text-xs text-[var(--color-muted)] mt-0.5">
            {cert.placeholder ? "Month YYYY" : cert.issueDate}
          </p>
        </div>

        {/* ── Ambient ground shadow ── */}
        <div
          className="absolute -bottom-4 left-[10%] right-[10%] h-6 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: "radial-gradient(ellipse,rgba(166,124,82,0.2) 0%,transparent 70%)",
            filter: "blur(6px)",
          }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

/* ─── Section ───────────────────────────────────────────────────────────── */
export default function Certifications() {
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);
  const openerRef = useRef<HTMLDivElement | null>(null);
  const realCount = CERTIFICATIONS.filter((c) => !c.placeholder).length;
  const allPlaceholder = CERTIFICATIONS.every((c) => c.placeholder);

  /* First cert is featured on desktop */
  const [featured, ...rest] = CERTIFICATIONS;

  const handleOpen = (cert: Certificate, ref: React.RefObject<HTMLDivElement | null>) => {
    openerRef.current = ref.current;
    setActiveCert(cert);
  };

  return (
    <>
      <section
        id="certifications"
        aria-labelledby="certifications-heading"
        className="section-reveal bg-[var(--color-bg)] px-6 md:px-8 py-[var(--space-section)] overflow-hidden"
      >
        <div className="max-w-6xl mx-auto">

          {/* ── Section header ───────────────────────────────────────── */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.3em] uppercase mb-3" style={{ color: "#A67C52" }}>
                Selected Achievements
              </p>
              <h2 id="certifications-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.02em] text-[var(--color-text)] leading-[1.08] max-w-xl">
                Credential{" "}
                <span className="text-[var(--color-muted)] font-light">
                  Archive<span style={{ color: "#A67C52" }}>.</span>
                </span>
              </h2>
            </div>

            {/* Achievement counter */}
            <div className="flex flex-col items-end shrink-0">
              <span
                className="text-[4rem] font-black leading-none tracking-tighter select-none"
                style={{ color: "var(--color-border)", opacity: 0.65 }}
                aria-hidden="true"
              >
                {String(CERTIFICATIONS.length).padStart(2, "0")}
              </span>
              {realCount > 0 && (
                <span className="text-xs text-[var(--color-muted)] mt-1">
                  {realCount} verified {realCount === 1 ? "credential" : "credentials"}
                </span>
              )}
            </div>
          </div>

          {/* Bronze accent rule */}
          <div
            className="h-px w-full mb-12"
            style={{ background: "linear-gradient(90deg,#A67C52,#C4A882 40%,transparent)", opacity: 0.35 }}
            aria-hidden="true"
          />

          {/* Intro text — only shown when real certificates exist */}
          {!allPlaceholder && (
            <p className="text-sm text-[var(--color-muted)] max-w-lg leading-relaxed mb-14">
              A curated collection of credentials and learning milestones.
            </p>
          )}

          {/* ── Dev note — hidden from public, visible only in dev ────── */}
          {allPlaceholder && process.env.NODE_ENV === "development" && (
            <div
              className="mb-12 p-5 rounded-xl border text-sm leading-relaxed"
              style={{ background: "#F7F0E6", borderColor: "#C4A882", color: "#7A5C3A" }}
              role="note"
            >
              <strong>Developer note —</strong> open{" "}
              <code className="font-mono text-xs bg-white/60 px-1 py-0.5 rounded">
                src/data/certifications.ts
              </code>{" "}
              and follow the instructions at the top to add real certificates.
            </div>
          )}

          {/* ── Desktop 3D gallery — featured + grid ─────────────────── */}
          <div className={`hidden md:grid md:grid-cols-3 gap-8 md:gap-10 ${allPlaceholder ? "mt-14" : ""}`}>
            {/* Featured — spans 2 cols */}
            <CertFrame
              cert={featured}
              index={0}
              isFeatured
              onOpen={handleOpen}
            />
            {/* Supporting certs */}
            {rest.map((cert, i) => (
              <CertFrame
                key={cert.id}
                cert={cert}
                index={i + 1}
                isFeatured={false}
                onOpen={handleOpen}
              />
            ))}
          </div>

          {/* ── Mobile — horizontal scroll strip ─────────────────────── */}
          <div
            className="md:hidden flex gap-5 overflow-x-auto pb-4 -mx-6 px-6 snap-x snap-mandatory"
            style={{ scrollbarWidth: "none" }}
          >
            {CERTIFICATIONS.map((cert, i) => (
              <div
                key={cert.id}
                className="shrink-0 w-[72vw] max-w-[300px] snap-start"
              >
                <CertFrame
                  cert={cert}
                  index={i}
                  isFeatured={false}
                  onOpen={handleOpen}
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── Modal ─────────────────────────────────────────────────────── */}
      {activeCert && (
        <CertModal cert={activeCert} onClose={() => setActiveCert(null)} openerRef={openerRef} />
      )}
    </>
  );
}
