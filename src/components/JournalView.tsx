"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { addEntry, deleteEntry, importEntries } from "@/app/journal/actions";
import { dayNumber } from "@/components/DayEnergy";
import type { MoonNow } from "@/lib/calc/astro";
import { energy } from "@/lib/energies";
import { AFFIRM, GUIDES, LOCAL_KEY, MAX_BODY, MOODS, PROMPTS, SESSIONS, SESSION_COUNT, cleanEntry, promptFor, sessionNow, type Entry, type Mood, type Session } from "@/lib/journal";
import { DECK } from "@/lib/tarot";

const localDay = () => new Date().toLocaleDateString("en-CA");
const fmtDay = (d: string) => { const [y, m, day] = d.split("-").map(Number); return new Date(y, m - 1, day).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); };
const fmtWhen = (iso: string) => new Date(iso).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
const month = (d: string) => { const [y, m] = d.split("-").map(Number); return new Date(y, m - 1, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" }); };
const cardName = (id?: string) => DECK.find((c) => c.id === id)?.name;

function readLocal(): Entry[] {
  try {
    const raw = JSON.parse(localStorage.getItem(LOCAL_KEY) ?? "[]");
    return (Array.isArray(raw) ? raw : []).flatMap((r) => { const e = cleanEntry(r); return e && typeof r.id === "string" ? [{ ...e, id: r.id }] : []; });
  } catch { return []; }
}
const writeLocal = (list: Entry[]) => localStorage.setItem(LOCAL_KEY, JSON.stringify(list.slice(0, 300)));

// Moon drawn from the Sun–Moon angle: lit side on the right while waxing, left while waning.
function MoonIcon({ angle }: { angle: number }) {
  const r = 46, c = 50, k = Math.abs(Math.cos((angle * Math.PI) / 180)) * r;
  const waxing = angle < 180, gibbous = angle > 90 && angle < 270;
  const d = waxing
    ? `M${c} ${c - r} A${r} ${r} 0 0 1 ${c} ${c + r} A${k} ${r} 0 0 ${gibbous ? 1 : 0} ${c} ${c - r}Z`
    : `M${c} ${c - r} A${r} ${r} 0 0 0 ${c} ${c + r} A${k} ${r} 0 0 ${gibbous ? 0 : 1} ${c} ${c - r}Z`;
  return (
    <svg viewBox="0 0 100 100" className="jr-moon" aria-hidden="true">
      <circle cx={c} cy={c} r={r} className="jr-moon-dark" />
      <path d={d} className="jr-moon-lit" />
    </svg>
  );
}

type Mode = "moon" | "369" | "script" | "affirm";
const MODES: [Mode, string][] = [["moon", "Moon"], ["369", "369"], ["script", "Scripting"], ["affirm", "Affirmation"]];

export default function JournalView({ moon, signedIn, initial }: { moon: MoonNow; signedIn: boolean; initial: Entry[] | null }) {
  const params = useSearchParams();
  const [mode, setMode] = useState<Mode>("moon");
  const [session, setSession] = useState<Session>("morning");
  const cardParam = DECK.find((c) => c.id === params.get("card"))?.id;
  const card = mode === "moon" ? cardParam : undefined;
  const prompt = mode !== "moon" ? mode : card ? "reflect" : promptFor(moon.angle);
  const p = card ? { title: `Write about ${cardName(card)}`, ask: "What came up when you saw this card? How does it fit your question?", placeholder: "It made me think about…" } : PROMPTS[prompt];

  const [entries, setEntries] = useState<Entry[]>(initial ?? []);
  const [local, setLocal] = useState<Entry[]>([]);
  const [body, setBody] = useState("");
  const [mood, setMood] = useState<Mood | undefined>();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok?: string; err?: string }>({});
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(localDay()); setSession(sessionNow());
    const l = readLocal();
    if (signedIn) setLocal(l); else setEntries(l);
  }, [signedIn]);

  const day = today ? dayNumber(today) : undefined;
  const intention = useMemo(() => {
    // The latest intention written since the last new moon (about 29.5 days).
    const since = Date.parse(moon.nextNew) - 29.53 * 86_400_000;
    return entries.find((e) => e.prompt === "intention" && Date.parse(e.date) >= since - 86_400_000);
  }, [entries, moon.nextNew]);

  async function save() {
    const draft = { date: today || localDay(), prompt, body, mood, phase: moon.name, day, card, session: mode === "369" ? session : undefined };
    if (!cleanEntry(draft)) return setMsg({ err: "Write something first." });
    setBusy(true); setMsg({});
    if (signedIn) {
      const res = await addEntry(draft);
      setBusy(false);
      if (res.needsAuth) return setMsg({ err: "You've been signed out. Sign in again to save." });
      if (!res.entry) return setMsg({ err: res.error ?? "We couldn't save that." });
      setEntries((l) => [res.entry!, ...l]);
    } else {
      const e: Entry = { ...cleanEntry(draft)!, id: crypto.randomUUID() };
      const next = [e, ...entries]; writeLocal(next); setEntries(next); setBusy(false);
    }
    setBody(""); setMood(undefined); setMsg({ ok: "Saved." });
  }

  async function remove(id: string) {
    if (!confirm("Delete this entry? This can't be undone.")) return;
    if (signedIn) await deleteEntry(id);
    const next = entries.filter((e) => e.id !== id);
    if (!signedIn) writeLocal(next);
    setEntries(next);
  }

  async function moveLocal() {
    setBusy(true);
    const res = await importEntries(local);
    setBusy(false);
    if (!res.entries) return setMsg({ err: res.error ?? "We couldn't move them." });
    localStorage.removeItem(LOCAL_KEY); setLocal([]);
    setEntries((l) => [...res.entries!, ...l].sort((a, b) => b.date.localeCompare(a.date)));
    setMsg({ ok: `Moved ${res.entries.length} to your account.` });
  }

  const groups = useMemo(() => {
    const g: [string, Entry[]][] = [];
    for (const e of entries) { const m = month(e.date); const last = g[g.length - 1]; if (last && last[0] === m) last[1].push(e); else g.push([m, [e]]); }
    return g;
  }, [entries]);

  return (
    <>
      <section className="jr-sky">
        <MoonIcon angle={moon.angle} />
        <div>
          <p className="jr-phase">{moon.name}</p>
          <p className="muted small jr-next">Next new moon: {fmtWhen(moon.nextNew)}<br />Next full moon: {fmtWhen(moon.nextFull)}</p>
          {intention && <p className="jr-int"><span>Your intention this cycle</span>{intention.body}</p>}
        </div>
      </section>

      <section className="jr-write">
        <div className="jr-modes" role="group" aria-label="How do you want to write?">
          {MODES.map(([m, label]) => (
            <button key={m} type="button" className={`jr-modebtn${mode === m ? " on" : ""}`} aria-pressed={mode === m} onClick={() => { setMode(m); setMsg({}); }}>{label}</button>
          ))}
        </div>
        <h2>{p.title}</h2>
        <p className="muted">{p.ask}</p>
        {mode !== "moon" && (
          <details className="jr-guide">
            <summary>How it works</summary>
            <ol>{GUIDES[mode].map((g) => <li key={g}>{g}</li>)}</ol>
            <p className="muted small">These are focus practices. They help you get clear on what you want; they don&apos;t guarantee it.</p>
          </details>
        )}
        {mode === "369" && (
          <div className="jr-sessions" role="group" aria-label="Time of day">
            {SESSIONS.map((x) => (
              <button key={x} type="button" className={`jr-mood${session === x ? " on" : ""}`} aria-pressed={session === x} onClick={() => setSession(x)}>{x[0].toUpperCase() + x.slice(1)} · {SESSION_COUNT[x]} times</button>
            ))}
          </div>
        )}
        {mode === "affirm" && day && (
          <div className="jr-suggest">
            <p><span>For today&apos;s energy, {day} · {energy(day).card}</span>{AFFIRM[day]}</p>
            <button type="button" className="btn" onClick={() => setBody(AFFIRM[day])}>Use this</button>
          </div>
        )}
        <label className="sr-only" htmlFor="jr-body">Your entry</label>
        <textarea id="jr-body" value={body} onChange={(e) => setBody(e.target.value)} maxLength={MAX_BODY} rows={mode === "369" ? Math.min(10, SESSION_COUNT[session] + 1) : 5} placeholder={mode === "369" ? `${p.placeholder}\n${p.placeholder}\n…` : p.placeholder} />
        {mode === "369" && (() => { const n = body.split("\n").filter((l) => l.trim()).length, goal = SESSION_COUNT[session]; return <p className="jr-count small" aria-live="polite">{Math.min(n, goal)} of {goal} lines{n >= goal ? " · done for this " + session : ""}</p>; })()}
        <fieldset className="jr-moods">
          <legend>How are you feeling? <span className="opt">(optional)</span></legend>
          {MOODS.map((m) => (
            <button key={m} type="button" className={`jr-mood${mood === m ? " on" : ""}`} aria-pressed={mood === m} onClick={() => setMood(mood === m ? undefined : m)}>{m}</button>
          ))}
        </fieldset>
        <p className="jr-tags muted small">
          Saved with: {fmtDay(today || localDay())} · {moon.name}{day ? ` · day energy ${day}, ${energy(day).card}` : ""}{card ? ` · ${cardName(card)}` : ""}
        </p>
        <div className="jr-actions">
          <button type="button" className="btn fill" onClick={save} disabled={busy}>{busy ? "Saving…" : "Save entry"}</button>
          <span role="status" className={msg.err ? "err" : "ok"}>{msg.err ?? msg.ok}</span>
        </div>
        <p className="hint">{signedIn ? "Saved to your account. Only you can see it." : <>Saved on this phone only. <Link href="/signup">Create an account</Link> to keep it safe across devices.</>}</p>
        {signedIn && local.length > 0 && (
          <p className="jr-move">You have {local.length} {local.length === 1 ? "entry" : "entries"} saved on this phone. <button type="button" className="link" onClick={moveLocal} disabled={busy}>Move to my account</button></p>
        )}
      </section>

      <section className="jr-list">
        <h2>Your entries</h2>
        {!entries.length && <p className="muted">Nothing yet. Your first entry will show here.</p>}
        {groups.map(([m, list]) => (
          <div key={m}>
            <h3 className="jr-month">{m}</h3>
            <ul>
              {list.map((e) => (
                <li key={e.id} className="jr-entry">
                  <p className="jr-meta">{fmtDay(e.date)}<span>{e.card ? "Tarot" : PROMPTS[e.prompt].title}{e.session ? ` · ${e.session}` : ""}</span>{e.mood && <span>{e.mood}</span>}{e.phase && <span>{e.phase}</span>}{e.day && <span>Day {e.day}</span>}{e.card && <span>{cardName(e.card)}</span>}</p>
                  <p className="jr-body">{e.body}</p>
                  <button type="button" className="link jr-del" onClick={() => remove(e.id)}>Delete</button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}
