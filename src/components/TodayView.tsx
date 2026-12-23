"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import { browser } from "react-dom";
import { getDaily, getDailyForProfile, type DailyResult } from "@/app/today/actions";
import { readGuest } from "@/components/ReadingView";
import { HOUSE, MOON_DAY, PERSONAL_DAY, PLANET, TRANSIT_TEXT, TRANSIT_TONE } from "@/lib/meanings";
import type { Transit } from "@/lib/daily";

const localDay = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD in the visitor's zone
const pretty = (d: string) => { const [y, m, day] = d.split("-").map(Number); return new Date(y, m - 1, day).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }); };
const ord = (n: number) => `${n}${n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"}`;
const first = (n?: string | null) => { const w = n?.trim().split(/\s+/)[0]; return w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : ""; };
const who = (n: string) => (n === "Node" ? "North Node" : n);
const meaning = (n: string) => PLANET[n] ?? (n === "Rising" ? "outer style, first impressions" : "career direction");

function Line({ t }: { t: Transit }) {
  return (
    <li className="aline">
      <p><strong>{t.transit} {TRANSIT_TEXT[t.aspect]} your {who(t.natal)}</strong> <span className="muted small">({t.aspect}, {t.orb < 0.5 ? "exact" : `within ${t.orb}°`})</span></p>
      <p className="muted">{t.transit} ({PLANET[t.transit]}) meets your {who(t.natal)} ({meaning(t.natal)}). {TRANSIT_TONE[t.aspect]}</p>
    </li>
  );
}

export default function TodayView({ profileId }: { profileId?: string }) {
  use(browser("Today depends on the visitor's own date, time zone and saved details."));
  const [guest] = useState(() => (profileId ? null : readGuest()));
  const [state, setState] = useState<DailyResult>({});

  useEffect(() => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const run = profileId ? getDailyForProfile(profileId, localDay(), tz) : guest ? getDaily(guest, localDay(), tz) : null;
    run?.then(setState, () => setState({ error: "Couldn't reach the server. Check your connection and try again." }));
  }, [profileId, guest]);

  if (!profileId && !guest)
    return (
      <div className="card empty">
        <h2>Your day starts with your chart</h2>
        <p className="muted">Enter your birth date and place once. Then come back here each day.</p>
        <Link className="btn fill" href="/start">Start a reading</Link>
      </div>
    );
  if (state.error) return <p className="err" role="alert">{state.error}</p>;
  const d = state.daily;
  if (!d) return <p className="muted note" role="status">Reading today&apos;s sky…</p>;

  return (
    <div className="report today">
      <section className="rsec">
        <p className="eyebrow">{pretty(d.date)}{first(state.name) ? ` · ${first(state.name)}` : ""}</p>
        <div className="card prose">
          <p className="lede-in">{MOON_DAY[d.moonSign]}</p>
          {d.moonHouse && <p className="muted">For you it moves through your {ord(d.moonHouse)} house (Whole Sign): {HOUSE[d.moonHouse]}.</p>}
          <p className="muted">Moon phase: {d.phase}.</p>
          <p>{PERSONAL_DAY[d.personalDay]}</p>
        </div>
      </section>

      <section className="rsec">
        <div className="sh"><span className="k" aria-hidden="true">星</span><div><h2>Today&apos;s sky and you</h2><p className="muted">Fast planets touching your chart today.</p></div></div>
        {d.today.length ? <ul className="card alist">{d.today.map((t) => <Line key={t.transit + t.natal + t.aspect} t={t} />)}</ul>
          : <p className="muted">No close links from the fast planets today. A quiet day in your chart.</p>}
      </section>

      {d.background.length > 0 && (
        <section className="rsec">
          <div className="sh"><span className="k" aria-hidden="true">运</span><div><h2>In the background</h2><p className="muted">Slow planets. These last weeks or months, not just today.</p></div></div>
          <ul className="card alist">{d.background.map((t) => <Line key={t.transit + t.natal + t.aspect} t={t} />)}</ul>
        </section>
      )}

      <p className="muted small">
        {!d.timeKnown && "Without a birth time, your Moon, Rising and houses are left out. "}
        The Moon changes sign every two to three days, so this changes too. Come back tomorrow. Astrology is for reflection; your choices matter more.
      </p>
    </div>
  );
}
