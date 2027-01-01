import type { Metadata } from "next";
import Link from "next/link";
import NavAccount from "@/components/NavAccount";
import { NavToggle, ReadingLink } from "@/components/NavMenu";
import localFont from "next/font/local";
import { Suspense } from "react";
import Motion from "@/components/Motion";
import ShojiShade from "@/components/ShojiShade";
import SiteAnalytics from "@/components/SiteAnalytics";
import "./globals.css";

// Fonts are self-hosted subsets (SIL OFL 1.1, from github.com/google/fonts), cut with fonttools pyftsubset to
// Latin, Latin-1, Latin Extended-A, common punctuation and arrows, plus the Chinese characters the site uses.
// The full Google versions of the Chinese fonts made the browser fetch many large slices. Add characters:
// see src/app/fonts/README.md.
const brush = localFont({ src: "./fonts/brush.woff2", variable: "--f-brush", display: "swap", adjustFontFallback: false });
const head = localFont({ src: "./fonts/head.woff2", variable: "--f-head", display: "swap", adjustFontFallback: false });
const body = localFont({
  src: [
    { path: "./fonts/body-300.woff2", weight: "300" },
    { path: "./fonts/body-400.woff2", weight: "400" },
    { path: "./fonts/body-500.woff2", weight: "500" },
  ],
  variable: "--f-body", display: "swap", adjustFontFallback: false,
});
const script = localFont({ src: "./fonts/script.woff2", variable: "--f-script", display: "swap", preload: false, adjustFontFallback: false });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://empress-rust.vercel.app"),
  title: "Empress",
  description: "Your stars, numbers and arcana, read together in one quiet place.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${brush.variable} ${head.variable} ${body.variable} ${script.variable}`} suppressHydrationWarning>
      <head>
        {/* Hero paint-in once per visit: mark a returning load before first paint (see HeroIntro.tsx). */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(sessionStorage.getItem("empress.intro"))document.documentElement.dataset.intro="seen"}catch(e){}` }} />
      </head>
      <body>
        <ShojiShade />
        <nav className="nav">
          <div className="wrap">
            <Link href="/" className="logo">Empress</Link>
            <div className="nav-links" id="nav-links">
              <Suspense fallback={<Link href="/start">Start a reading</Link>}><ReadingLink /></Suspense>
              <Link href="/today">Today</Link>
              <Link href="/compatibility">Compatibility</Link>
              <Link href="/tarot">Tarot</Link>
              <Link href="/journal">Journal</Link>
              <Link href="/numbers">Numbers</Link>
              <Suspense fallback={<span className="push acct-wait" aria-hidden="true" />}>
                <NavAccount />
              </Suspense>
            </div>
            <Suspense fallback={<button type="button" className="nav-toggle" aria-hidden="true" tabIndex={-1}>Menu</button>}><NavToggle /></Suspense>
          </div>
        </nav>
        {children}
        <div className="zebra" aria-hidden="true" />
        <footer className="foot">
          <div className="wrap">
            <span className="logo">Empress</span>
            <p>Astrology and divination here are for reflection, not fixed predictions.</p>
            <Link href="/numbers">Number meanings</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
        </footer>
        <Suspense fallback={null}><Motion /></Suspense>
        <SiteAnalytics />
      </body>
    </html>
  );
}
