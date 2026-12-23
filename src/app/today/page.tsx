import type { Metadata } from "next";
import { Suspense } from "react";
import TodayView from "@/components/TodayView";

export const metadata: Metadata = { title: "Today · Empress", description: "A short daily reading from your own birth chart and numbers." };

export default function TodayPage() {
  return (
    <main className="wrap page">
      <div className="sh">
        <span className="k" aria-hidden="true">日</span>
        <div><h1>Today</h1><p className="muted">A short reading from your chart, new each day.</p></div>
      </div>
      <Suspense fallback={<p className="muted note">Reading today&apos;s sky…</p>}>
        <TodayView />
      </Suspense>
    </main>
  );
}
