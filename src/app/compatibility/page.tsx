import type { Metadata } from "next";
import { Suspense } from "react";
import CompatView, { YoursShortcut } from "@/components/CompatView";
import CompatReport from "@/components/CompatReport";
import { buildCompat } from "@/lib/compat";
import { checkBirth, type BirthInput } from "@/lib/birth";
import { getUser } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Compatibility · Empress" };

// Sample reading (Shan, 2026-12-24: show value before asking for anything). Maya and Leo are made up:
// invented birth details, not real people. Computed with the same code as a real result.
async function sample() {
  "use cache";
  return buildCompat(
    { full_name: "Maya", birth_date: "1997-03-11", birth_time: "21:10", birth_place: "Lisbon, Portugal", latitude: 38.72, longitude: -9.14, timezone: "Europe/Lisbon" },
    { full_name: "Leo", birth_date: "1995-08-06", birth_time: "06:30", birth_place: "Barcelona, Spain", latitude: 41.39, longitude: 2.17, timezone: "Europe/Madrid" },
    ["Maya", "Leo"],
  );
}

// ?a=<profile id>: prefill "you" with one of the signed-in person's saved profiles (RLS: owner only).
async function Yours({ searchParams }: { searchParams: Promise<{ a?: string | string[] }> }) {
  const { a } = await searchParams;
  let me: BirthInput | null = null;
  if (typeof a === "string" && /^[0-9a-f-]{36}$/i.test(a)) {
    const { supabase, user } = await getUser();
    if (user) {
      const { data: p } = await supabase.from("birth_profiles").select("full_name, nickname, birth_date, birth_time, birth_place, latitude, longitude, timezone").eq("id", a).maybeSingle();
      if (p) {
        const res = checkBirth({ ...p, full_name: p.nickname || p.full_name, birth_time: p.birth_time?.slice(0, 5) ?? "" });
        if (res.ok) me = res.data;
      }
    }
  }
  return <CompatView initialMe={me} />;
}

export default async function CompatibilityPage({ searchParams }: { searchParams: Promise<{ a?: string | string[] }> }) {
  const c = await sample();
  return (
    <main className="wrap page">
      <div className="sh">
        <span className="k" aria-hidden="true">爱</span>
        <div>
          <h1>Compatibility</h1>
          <p className="muted">Two charts read together: where you click, where you clash, and what to do about it.</p>
        </div>
      </div>

      <YoursShortcut />
      <div className="sample-head">
        <p className="sample-tag">Sample reading</p>
        <p className="muted small">Maya and Leo are made up. This is exactly what you&apos;ll get for the two of you. <a href="#yours">Skip to yours</a></p>
      </div>
      <CompatReport c={c} sample />

      <section id="yours" className="band yours">
        <div className="sh">
          <span className="k" aria-hidden="true">你</span>
          <div><h2>Now try yours</h2><p className="muted">Two birth dates and places. Times make it sharper.</p></div>
        </div>
        <Suspense fallback={<p className="muted">Opening…</p>}>
          <Yours searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}
