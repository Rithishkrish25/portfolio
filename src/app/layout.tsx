import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

/*
 * Deployment URL: no domain is configured in this project.
 * canonical and og:url are intentionally omitted until a production URL is known.
 * To enable them, set the NEXT_PUBLIC_SITE_URL environment variable to your domain,
 * e.g. https://rithishkrishna.dev, then uncomment the metadataBase and
 * canonical / openGraph.url fields below.
 */

export const metadata: Metadata = {
  title: "Rithish Krishna A — Full Stack & AI Engineer",
  description:
    "Portfolio of Rithish Krishna A — Full Stack Developer, AI/ML Engineer, and Generative AI specialist building practical applications with React, Next.js, Python and LangGraph.",
  /*
   * Uncomment once you have a production domain:
   * metadataBase: new URL("https://your-domain.com"),
   */
  openGraph: {
    title: "Rithish Krishna A — Full Stack & AI Engineer",
    description:
      "Portfolio of Rithish Krishna A — Full Stack Developer, AI/ML Engineer, and Generative AI specialist building practical applications with React, Next.js, Python and LangGraph.",
    type: "website",
    images: [
      {
        url: "/og-image",
        width: 1200,
        height: 630,
        alt: "Rithish Krishna A — Full Stack & AI Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rithish Krishna A — Full Stack & AI Engineer",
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
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col antialiased">
        {/* Skip-to-content — visible on focus, hidden otherwise */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-semibold focus:bg-[#1C1C1E] focus:text-white focus:outline-none focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
