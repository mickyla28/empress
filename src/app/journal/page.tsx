import type { Metadata } from "next";
import { Suspense } from "react";
import ArchMark from "@/components/ArchMark";
import JournalView from "@/components/JournalView";
import { moonNow } from "@/lib/calc/astro";
import { getUser } from "@/lib/supabase/server";
import { COLS, toEntry, type Row } from "@/lib/journal-db";

export const metadata: Metadata = {
  title: "Moon and journal · Empress",
  description: "Set an intention with the new moon, let go at the full moon, and keep a short journal.",
  alternates: { canonical: "/journal" },
};

async function Journal() {
  const { supabase, user } = await getUser();
  const moon = moonNow(new Date());
  let entries = null;
  if (user) {
    const { data } = await supabase.from("journal_entries").select(COLS).order("entry_date", { ascending: false }).order("created_at", { ascending: false }).limit(200);
    entries = ((data ?? []) as Row[]).map(toEntry);
  }
  return <JournalView moon={moon} signedIn={!!user} initial={entries} />;
}

export default function JournalPage() {
  return (
    <main className="wrap page">
      <div className="sh">
        <ArchMark char="愿" />
        <div><h1>Moon and journal</h1><p className="muted">Set an intention with the new moon, let go at the full moon, and write down what you notice.</p></div>
      </div>
      <Suspense fallback={<p className="muted jr-wait">Reading the moon…</p>}>
        <Journal />
      </Suspense>
    </main>
  );
}
