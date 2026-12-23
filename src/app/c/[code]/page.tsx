import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { decodeShare } from "@/lib/share";
import { arcanaName } from "@/lib/calc/numbers";
import { ASPECT_TEXT, NUMBER, PLANET } from "@/lib/meanings";
import { energy } from "@/lib/energies";

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const s = decodeShare((await params).code);
  if (!s) return { title: "Empress" };
  return {
    title: `${s.names[0]} & ${s.names[1]} · Empress`,
    description: `${s.sun[0]} Sun and ${s.sun[1]} Sun: how their charts and numbers meet.`,
    robots: { index: false },
  };
}

const nm = (p: string) => (p === "Node" ? "North Node" : p);
const kw = (p: string) => (p === "Rising" ? "outer style" : PLANET[p]);

async function Shared({ params }: { params: Promise<{ code: string }> }) {
  const s = decodeShare((await params).code);
  if (!s) notFound();
  const [A, B] = s.names;
  const center = arcanaName(s.center, "marseille");
  const line = (l: { a: string; b: string; kind: string }) => (
    <li key={l.a + l.b + l.kind} className="aline">
      <p><strong>{A}&apos;s {nm(l.a)}</strong> {l.kind} <strong>{B}&apos;s {nm(l.b)}</strong></p>
      <p className="muted small">{kw(l.a)} + {kw(l.b)}. {ASPECT_TEXT[l.kind].how}</p>
    </li>
  );
  return (
    <>
      <div className="sh">
        <span className="k" aria-hidden="true">爱</span>
        <div><h1>{A} &amp; {B}</h1><p className="muted">A compatibility reading from Empress, shared by one of you.</p></div>
      </div>
      <div className="report">
        <ul className="sgrid two">
          {[0, 1].map((i) => (
            <li key={i} className="card">
              <p className="eyebrow">{s.names[i]}</p>
              <h3>{s.sun[i]} Sun · {s.moon[i]} Moon</h3>
              <p className="muted small">{s.rising[i] ? `${s.rising[i]} Rising` : "Rising unknown"} · Life Path {s.lifePath[i]}</p>
              <p className="muted small">{NUMBER[s.lifePath[i]]}</p>
            </li>
          ))}
        </ul>
        {s.easy.length > 0 && <section className="rsec"><h2>What flows easily</h2><ul className="card alist">{s.easy.map(line)}</ul></section>}
        {s.tricky.length > 0 && <section className="rsec"><h2>What&apos;s tricky</h2><ul className="card alist">{s.tricky.map(line)}</ul></section>}
        <section className="rsec">
          <h2>Couple matrix center: {s.center}</h2>
          <p className="hook">{energy(s.center).hook}</p>
          <p><strong>{center}</strong>. Together, in love: {energy(s.center).love}</p>
          <p className="muted small">Marseille numbering, one of several couple-matrix methods.</p>
        </section>
        <div className="card share">
          <h3>See your own</h3>
          <p className="muted">Your full chart, numbers and Destiny Matrix, free and without an account.</p>
          <div className="row"><Link className="btn fill" href="/start">Start a reading</Link><Link className="btn" href="/compatibility">Compare two people</Link></div>
        </div>
        <p className="muted small">Astrology is for reflection. How you treat each other matters more than any chart.</p>
      </div>
    </>
  );
}

export default function SharedPage({ params }: { params: Promise<{ code: string }> }) {
  return (
    <main className="wrap page">
      <Suspense fallback={<p className="muted note">Opening…</p>}>
        <Shared params={params} />
      </Suspense>
    </main>
  );
}
