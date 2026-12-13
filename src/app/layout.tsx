import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { portfolioProfile } from "@/data/portfolio-content";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const viewport: Viewport = {
  themeColor: "#101B2D",
  colorScheme: "light",
};

const SITE_TITLE = `${portfolioProfile.name} — ${portfolioProfile.role}`;
const SITE_DESCRIPTION =
  "Portfolio of Rithish Krishna A — Full Stack & AI Engineer and B.Tech AI & Data Science student at Ramco Institute of Technology, building practical applications with React, Next.js, TypeScript, Python, LangGraph and RAG. Open to internships.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Rithish Krishna A",
    "Full Stack Developer",
    "AI Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Python",
    "LangGraph",
    "RAG",
    "Generative AI",
    "Ramco Institute of Technology",
    "internship",
  ],
  authors: [{ name: portfolioProfile.name, url: SITE_URL }],
  creator: portfolioProfile.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    url: "/",
    siteName: `${portfolioProfile.name} — Portfolio`,
    locale: "en_IN",
    images: [
      {
        url: "/og-image",
        width: 1200,
        height: 630,
        alt: `${portfolioProfile.name} — ${portfolioProfile.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image"],
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolioProfile.name,
  jobTitle: portfolioProfile.role,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  email: `mailto:${portfolioProfile.email}`,
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Ramco Institute of Technology",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rajapalayam",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
  },
  sameAs: [
    portfolioProfile.github,
    portfolioProfile.linkedin,
    portfolioProfile.fiverr,
  ],
  knowsAbout: [
    "Full Stack Development",
    "Artificial Intelligence",
    "React",
    "Next.js",
    "TypeScript",
    "Python",
    "LangGraph",
    "Retrieval-Augmented Generation",
    "Generative AI",
    "PostgreSQL",
  ],
  award: [
    "NCAT 2025 All India Rank 27 (Category 1)",
    "NCAT 2026 All India Rank 28 (Category 2)",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-text)] antialiased">
        {/* Skip-to-content — visible on focus, hidden otherwise */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-semibold focus:bg-[#101B2D] focus:text-white focus:ring-2 focus:ring-[#55C6B5] focus:outline-none focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        {children}
      </body>
    </html>
  );
}
