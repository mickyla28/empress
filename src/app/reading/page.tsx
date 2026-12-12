import type { Metadata } from "next";
import { Suspense } from "react";
import ReadingView from "@/components/ReadingView";

export const metadata: Metadata = { title: "Your reading · Empress" };

export default function ReadingPage() {
  return (
    <main className="wrap page">
      <div className="sh">
        <span className="k" aria-hidden="true">道</span>
        <div>
          <h1>Your reading</h1>
          <p className="muted">Read from the details you entered.</p>
        </div>
      </div>
      <Suspense fallback={<p className="muted">Opening your reading…</p>}>
        <ReadingView />
      </Suspense>
    </main>
  );
}
