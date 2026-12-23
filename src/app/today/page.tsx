import type { Metadata } from "next";
import { Suspense } from "react";
import TodayView from "@/components/TodayView";
import DayEnergy from "@/components/DayEnergy";

export const metadata: Metadata = { title: "Today · Empress", description: "A short daily reading from your own birth chart and numbers." };

export default function TodayPage() {
  return (
    <main className="wrap page">
      <div className="sh">
        <span className="k" aria-hidden="true">日</span>
        <div><h1>Today</h1><p className="muted">Today&apos;s energy for everyone, and a short reading from your chart.</p></div>
      </div>
      <div className="report">
        <Suspense fallback={<p className="muted note">Reading today&apos;s energy…</p>}>
          <DayEnergy />
        </Suspense>
        <Suspense fallback={<p className="muted note">Reading today&apos;s sky…</p>}>
          <TodayView />
        </Suspense>
      </div>
    </main>
  );
}
