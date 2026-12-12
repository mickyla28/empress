import type { Metadata } from "next";
import { Suspense } from "react";
import CompatView from "@/components/CompatView";

export const metadata: Metadata = { title: "Compatibility · Empress" };

export default function CompatibilityPage() {
  return (
    <main className="wrap page">
      <div className="sh">
        <span className="k" aria-hidden="true">爱</span>
        <div>
          <h1>Compatibility</h1>
          <p className="muted">Two charts read together: where you flow, where you rub, and what to do about it.</p>
        </div>
      </div>
      <Suspense fallback={<p className="muted">Opening…</p>}>
        <CompatView />
      </Suspense>
    </main>
  );
}
