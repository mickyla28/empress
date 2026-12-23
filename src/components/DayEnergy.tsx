"use client";

import Link from "next/link";
import { use, useState } from "react";
import { browser } from "react-dom";
import { arcanaName, reduce } from "@/lib/calc/numbers";
import { energy } from "@/lib/energies";
import { PERSONAL_DAY } from "@/lib/meanings";

// Today's energy for everyone, no birthday needed (Shan, 2026-12-24): add the digits of today's date
// (visitor's own date), reduce to 1–22, read it as a Major Arcana card (Marseille, like the matrix).
const localDay = () => new Date().toLocaleDateString("en-CA");
const digitSum = (s: string) => s.replace(/\D/g, "").split("").reduce((a, c) => a + Number(c), 0);
export const dayNumber = (date: string) => { let n = digitSum(date); while (n > 22) n = digitSum(String(n)); return n; };
const pretty = (d: string) => { const [y, m, day] = d.split("-").map(Number); return new Date(y, m - 1, day).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }); };

export default function DayEnergy() {
  use(browser("Today's energy uses the visitor's own date."));
  const [today] = useState(localDay);
  const n = dayNumber(today), e = energy(n);
  return (
    <section className="rsec day-energy">
      <p className="eyebrow">{pretty(today)} · today&apos;s energy for everyone</p>
      <div className="card day-card">
        <div className="day-num" aria-hidden="true">{n}</div>
        <div>
          <h2>{arcanaName(n, "marseille")}</h2>
          <p className="hook">{e.hook}</p>
          <p>{e.day}</p>
          <p className="muted small">From today&apos;s date: {today.replace(/-/g, " ")} → {n}. <Link href={`/numbers/${n}`}>More about {n}</Link></p>
        </div>
      </div>
    </section>
  );
}

// Shown when we know nothing about the visitor yet: one field, instant result, then the full reading.
export function ForYourChart() {
  const [birth, setBirth] = useState("");
  const [today] = useState(localDay);
  const ok = /^\d{4}-\d{2}-\d{2}$/.test(birth) && birth <= today && Number(birth.slice(0, 4)) >= 1800;
  let pd = 0;
  if (ok) {
    const [, bm, bd] = birth.split("-").map(Number), [y, m, d] = today.split("-").map(Number);
    const py = reduce(reduce(bm) + reduce(bd) + reduce(y), false);
    pd = reduce(reduce(py + reduce(m), false) + reduce(d), false);
  }
  return (
    <section className="rsec">
      <div className="card for-chart">
        <h2>Want it for your chart?</h2>
        <label className="small-field">Your birthday<input type="date" value={birth} max={today} onChange={(ev) => setBirth(ev.target.value)} /></label>
        {ok && (
          <div className="pd" aria-live="polite">
            <p className="eyebrow">Your personal day: {pd}</p>
            <p>{PERSONAL_DAY[pd]}</p>
          </div>
        )}
        <p className="muted small">Add your birthplace (and time, if you know it) and Today reads the sky against your own chart: the Moon in your houses and the planets touching yours.</p>
        <Link className="btn fill" href="/start">Get your full day</Link>
      </div>
    </section>
  );
}
