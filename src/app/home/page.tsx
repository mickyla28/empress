import ArchMark from "@/components/ArchMark";
import type { Metadata } from "next";
import Link from "next/link";
import ResultPreview from "@/components/ResultPreview";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/supabase/server";
import PendingGuest from "@/components/PendingGuest";
import CompareForm from "@/components/CompareForm";
import ProfileCard from "@/components/ProfileCard";

export const metadata: Metadata = { title: "Home · Empress" };

const MORE = [
  ["牌", "Ask the cards", "Draw one tarot card for a question", "/tarot"],
  ["愿", "Moon and journal", "Moon intentions and a private journal", "/journal"],
];

async function Dashboard() {
  const { supabase, user } = await getUser();
  if (!user) redirect("/login");
  const { data: profiles } = await supabase
    .from("birth_profiles")
    .select("id, full_name, nickname, relationship, birth_date, birth_time, birth_place")
    .order("created_at", { ascending: true });

  return (
    <>
      <div className="dash-top">
        <div className="sh">
          <span className="k" aria-hidden="true">家</span>
          <div>
            <h1>Your profiles</h1>
            <p className="muted">Everyone you read for, in one place.</p>
          </div>
        </div>
        <div className="row">
          <Link className="btn fill" href="/profiles/new">Add a profile</Link>
        </div>
      </div>

      {profiles && profiles.length > 0 ? (
        <ul className="plist">
          {profiles.map((p) => <ProfileCard key={p.id} p={p} />)}
          {profiles.length === 1 && (
            <li className="pcard-add">
              <Link href="/profiles/new"><span aria-hidden="true">+</span>Add someone<small>A partner, a friend, family</small></Link>
            </li>
          )}
        </ul>
      ) : (
        <div className="empty">
          <p className="muted">No profiles yet. Here&apos;s what each one opens up. Start with yourself, then add a partner, friends and family.</p>
          <ResultPreview href="/profiles/new" label="Add your profile" />
        </div>
      )}
      {profiles && profiles.length > 1 && (
        <CompareForm profiles={profiles.map((p) => ({ id: p.id, name: p.nickname || p.full_name || "Unnamed" }))} />
      )}
    </>
  );
}

export default function HomePage() {
  return (
    <main className="wrap page">
      <Suspense fallback={<p className="muted">Gathering your profiles…</p>}>
        <Dashboard />
      </Suspense>
      <Suspense fallback={null}>
        <PendingGuest />
      </Suspense>

      <section className="soon">
        <h2>Also on Empress</h2>
        <ul className="soon-list">
          {MORE.map(([k, t, d, href]) => (
            <li key={t} className="card soon-card">
              <ArchMark char={k} />
              <div><h3><Link href={href}>{t}</Link></h3><p className="muted small">{d}</p></div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
