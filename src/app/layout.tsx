import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { portfolioProfile } from "@/data/portfolio-content";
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

/*
 * Deployment URL: no domain is configured in this project.
 * canonical and og:url are intentionally omitted until a production URL is known.
 * To enable them, set the NEXT_PUBLIC_SITE_URL environment variable to your domain,
 * e.g. https://rithishkrishna.dev, then uncomment the metadataBase and
 * canonical / openGraph.url fields below.
 */

export const metadata: Metadata = {
  title: `${portfolioProfile.name} — ${portfolioProfile.role}`,
  description:
    "Portfolio of Rithish Krishna A — Full Stack Developer, AI/ML Engineer, and Generative AI specialist building practical applications with React, Next.js, Python and LangGraph.",
  /*
   * Uncomment once you have a production domain:
   * metadataBase: new URL("https://your-domain.com"),
   */
  openGraph: {
    title: `${portfolioProfile.name} — ${portfolioProfile.role}`,
    description:
      "Portfolio of Rithish Krishna A — Full Stack Developer, AI/ML Engineer, and Generative AI specialist building practical applications with React, Next.js, Python and LangGraph.",
    type: "website",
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
    title: `${portfolioProfile.name} — ${portfolioProfile.role}`,
    description:
      "Portfolio of Rithish Krishna A — Full Stack Developer, AI/ML Engineer, and Generative AI specialist.",
    images: ["/og-image"],
  },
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
        {children}
      </body>
    </html>
  );
}
