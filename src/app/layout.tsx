import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { TopNav } from "@/components/layout/TopNav";
import "./globals.css";

const SITE_URL = "https://ai-learning.katapat.dev";
const SITE_NAME = "AI Learning Hub";
const SITE_TITLE = "AI Learning Hub — คู่มือสรุป AI Engineering ฉบับ Deep Research";
const SITE_DESCRIPTION =
  "คลังสรุปความรู้ AI Engineering 45 บทเรียนภาษาไทยสำหรับนักพัฒนาเว็บ ครอบคลุม Context Engineering, PostgreSQL Hybrid RAG, Stateless MCP 2026-07-28 และ OWASP 2026";
const OG_IMAGE_URL = `${SITE_URL}/og-cover.png`;
const OG_IMAGE_ALT =
  "AI Learning Hub — คู่มือสรุป AI Engineering ฉบับ Deep Research สำหรับนักพัฒนาเว็บ";

export const viewport: Viewport = {
  themeColor: "#0F766E",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    locale: "th_TH",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen bg-canvas text-ink antialiased selection:bg-teal-soft selection:text-teal">
        <ThemeProvider>
          <TopNav />
          <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
            {children}
          </main>
          <footer className="border-t border-line bg-surface/60 py-8 text-center text-sm text-muted">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <p>
                AI Learning Hub · หลักสูตร AI Engineering สำหรับ Web Developer (132 ชั่วโมง · 8 โมดูล)
              </p>
              <p className="mt-1 text-xs opacity-80">
                อ้างอิงมาตรฐาน STACK-LOCK ปลายปี 2026 (Vercel AI SDK v7 · MCP 2026-07-28 · OWASP 2026)
              </p>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
