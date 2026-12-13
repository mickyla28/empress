import ArchMark from "@/components/ArchMark";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/supabase/server";
import { deleteProfile } from "@/app/profiles/actions";
import { signOut } from "@/app/auth/actions";
import PendingGuest from "@/components/PendingGuest";
import CompareForm from "@/components/CompareForm";

export const metadata: Metadata = { title: "Home · Empress" };

const SOON = [
  ["牌", "Tarot", "All 78 cards and spreads"],
  ["愿", "Manifestation", "Intentions and a journal"],
];

const REL: Record<string, string> = { self: "Me", partner: "Partner", friend: "Friend", family: "Family", other: "Other" };

function fmtDate(d: string) {
  const [y, m, day] = d.split("-").map(Number);
  return new Date(y, m - 1, day).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

function fmtTime(t: string | null) {
  if (!t) return null;
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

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
            <p className="muted">Signed in as {user.email}</p>
          </div>
        </div>
        <div className="row">
          <Link className="btn fill" href="/profiles/new">Add a profile</Link>
          <form action={signOut}><button className="btn">Sign out</button></form>
        </div>
      </div>

      {profiles && profiles.length > 0 ? (
        <ul className="plist">
          {profiles.map((p) => (
            <li key={p.id} className="card pcard arch">
              <span className="rel">{REL[p.relationship] ?? p.relationship}</span>
              <h2>{p.nickname || p.full_name || "Unnamed"}</h2>
              {p.nickname && p.full_name && <p className="muted small">{p.full_name}</p>}
              <p>
                {fmtDate(p.birth_date)}
                {fmtTime(p.birth_time) && ` · ${fmtTime(p.birth_time)}`}
              </p>
              {p.birth_place && <p className="muted">{p.birth_place}</p>}
              <Link className="btn fill small-btn" href={`/reading/${p.id}`}>Open reading</Link>
              <form action={deleteProfile}>
                <input type="hidden" name="id" value={p.id} />
                <button className="link-del">Remove</button>
              </form>
            </li>
          ))}
        </ul>
      ) : (
        <div className="card empty">
          <span className="seal" aria-hidden="true">女帝</span>
          <h2>Start with yourself</h2>
          <p className="muted">Add your birth date and place, plus your name and birth time if you have them. Then add a partner, friends and family.</p>
          <Link className="btn fill" href="/profiles/new">Add your profile</Link>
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
        <h2>Coming next</h2>
        <p className="muted">Your chart, numerology, Destiny Matrix and birth cards are ready: open any profile. Compatibility is ready too: compare two profiles above, or use the Compatibility page. These come next.</p>
        <ul className="sgrid">
          {SOON.map(([k, t, d]) => (
            <li key={t} className="card arch">
              <ArchMark char={k} />
              <h3>{t}</h3>
              <p className="muted small">{d}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
