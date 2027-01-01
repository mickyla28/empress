import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { getUser } from "@/lib/supabase/server";
import { checkBirth } from "@/lib/birth";
import { buildReport } from "@/lib/report";
import ReadingReport from "@/components/ReadingReport";
import { whoLine } from "@/lib/fmt";

export const metadata: Metadata = { title: "Reading · Empress" };

async function SavedReading({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, user } = await getUser();
  if (!user) redirect("/login");
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data: p } = await supabase
    .from("birth_profiles")
    .select("full_name, nickname, birth_date, birth_time, birth_place, latitude, longitude, timezone")
    .eq("id", id)
    .maybeSingle();
  if (!p) notFound();

  const res = checkBirth({ ...p, birth_time: p.birth_time?.slice(0, 5) ?? "" });
  if (!res.ok)
    return (
      <div className="card empty">
        <h2>{p.nickname || p.full_name || "This profile"} needs a birthplace</h2>
        <p className="muted">It was saved before place search existed, so it has no coordinates. Add it again with the birthplace picked from the list.</p>
        <Link className="btn fill" href="/profiles/new">Add profile again</Link>
      </div>
    );

  return (
    <>
      <ReadingReport r={buildReport(res.data)} open={{
        name: p.nickname || p.full_name, who: whoLine(p.birth_date, res.data.birth_time, p.birth_place ?? ""), change: "/home",
        action: <Link className="btn fill" href="/today">Today&apos;s reading</Link>,
      }} />
    </>
  );
}

export default function SavedReadingPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="wrap page">
      <Link className="hint" href="/home">← Your profiles</Link>
      <Suspense fallback={<p className="muted note">Reading the chart…</p>}>
        <SavedReading params={params} />
      </Suspense>
    </main>
  );
}
