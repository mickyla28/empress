import type { Metadata } from "next";
import Link from "next/link";
import NavAccount from "@/components/NavAccount";
import { NavToggle, ReadingLink } from "@/components/NavMenu";
import { Ma_Shan_Zheng, ZCOOL_XiaoWei, Zen_Kaku_Gothic_New, Pinyon_Script } from "next/font/google";
import { Suspense } from "react";
import Motion from "@/components/Motion";
import ShojiShade from "@/components/ShojiShade";
import "./globals.css";

const brush = Ma_Shan_Zheng({ weight: "400", preload: false, variable: "--f-brush", display: "swap" });
const head = ZCOOL_XiaoWei({ weight: "400", preload: false, variable: "--f-head", display: "swap" });
const body = Zen_Kaku_Gothic_New({ weight: ["300", "400", "500"], preload: false, variable: "--f-body", display: "swap" });
const script = Pinyon_Script({ weight: "400", subsets: ["latin"], preload: false, variable: "--f-script", display: "swap" });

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
      </body>
    </html>
  );
}
