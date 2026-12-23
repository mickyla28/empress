import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import TodayView from "@/components/TodayView";
import DayEnergy from "@/components/DayEnergy";

export const metadata: Metadata = { title: "Today · Empress" };

async function View({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <TodayView profileId={id} />;
}

export default function SavedTodayPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="wrap page">
      <Link className="hint" href="/home">← Your profiles</Link>
      <div className="sh">
        <span className="k" aria-hidden="true">日</span>
        <div><h1>Today</h1><p className="muted">A short reading from this chart, new each day.</p></div>
      </div>
      <div className="report">
        <Suspense fallback={<p className="muted note">Reading today&apos;s energy…</p>}>
          <DayEnergy />
        </Suspense>
        <Suspense fallback={<p className="muted note">Reading today&apos;s sky…</p>}>
          <View params={params} />
        </Suspense>
      </div>
    </main>
  );
}
