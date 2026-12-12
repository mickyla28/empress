import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { getUser } from "@/lib/supabase/server";
import { checkBirth } from "@/lib/birth";
import { buildCompat } from "@/lib/compat";
import CompatReport from "@/components/CompatReport";

export const metadata: Metadata = { title: "Compatibility · Empress" };
const ID = /^[0-9a-f-]{36}$/i;

async function SavedCompat({ params }: { params: Promise<{ a: string; b: string }> }) {
  const { a, b } = await params;
  const { supabase, user } = await getUser();
  if (!user) redirect("/login");
  if (!ID.test(a) || !ID.test(b) || a === b) notFound();
  const { data } = await supabase
    .from("birth_profiles")
    .select("id, full_name, nickname, birth_date, birth_time, birth_place, latitude, longitude, timezone")
    .in("id", [a, b]);
  const pa = data?.find((p) => p.id === a), pb = data?.find((p) => p.id === b);
  if (!pa || !pb) notFound();

  const ra = checkBirth({ ...pa, birth_time: pa.birth_time?.slice(0, 5) ?? "" });
  const rb = checkBirth({ ...pb, birth_time: pb.birth_time?.slice(0, 5) ?? "" });
  if (!ra.ok || !rb.ok)
    return (
      <div className="card empty">
        <h2>{(!ra.ok ? pa : pb).nickname || (!ra.ok ? pa : pb).full_name || "A profile"} needs a birthplace</h2>
        <p className="muted">It was saved before place search existed. Add it again with the birthplace picked from the list.</p>
        <Link className="btn fill" href="/profiles/new">Add profile again</Link>
      </div>
    );
  const cap = (w: string) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
  const label = (p: typeof pa) => p.nickname || (p.full_name ? cap(p.full_name.split(/\s+/)[0]) : "Unnamed");
  return <CompatReport c={buildCompat(ra.data, rb.data, [label(pa), label(pb)])} />;
}

export default function SavedCompatPage({ params }: { params: Promise<{ a: string; b: string }> }) {
  return (
    <main className="wrap page">
      <Link className="hint" href="/home">← Your profiles</Link>
      <h1>Compatibility</h1>
      <Suspense fallback={<p className="muted note">Reading both charts…</p>}>
        <SavedCompat params={params} />
      </Suspense>
    </main>
  );
}
