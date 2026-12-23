"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import { browser } from "react-dom";
import GuestSave from "@/components/GuestSave";
import ReadingReport from "@/components/ReadingReport";
import { getReport } from "@/app/reading/actions";
import { GUEST_KEY, type BirthInput } from "@/lib/birth";
import type { Report } from "@/lib/report";

export function readGuest(): BirthInput | null {
  try {
    return JSON.parse(localStorage.getItem(GUEST_KEY) ?? "null");
  } catch {
    return null;
  }
}

export function fmtDate(d: string) {
  const [y, m, day] = d.split("-").map(Number);
  return new Date(y, m - 1, day).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export function fmtTime(t: string | null) {
  if (!t) return null;
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

export function DetailsCard({ name, date, time, place, children }: { name: string | null; date: string; time: string | null; place: string; children?: React.ReactNode }) {
  return (
    <div className="card pcard">
      <h2>{name || "Your details"}</h2>
      <p>
        {fmtDate(date)}
        {fmtTime(time) ? ` · ${fmtTime(time)}` : " · time unknown"}
      </p>
      <p className="muted">{place}</p>
      {children}
    </div>
  );
}

export default function ReadingView() {
  use(browser("Guest birth details are kept in localStorage."));
  const [d] = useState(readGuest);
  const [state, setState] = useState<{ report?: Report; error?: string }>({});

  useEffect(() => {
    if (d) getReport(d).then(setState, () => setState({ error: "Couldn't reach the server. Try again." }));
  }, [d]);

  if (!d)
    return (
      <div className="card empty">
        <h2>No birth details yet</h2>
        <p className="muted">Enter a birth date and place to start.</p>
        <Link className="btn fill" href="/start">Start a reading</Link>
      </div>
    );

  return (
    <>
      <DetailsCard name={d.full_name} date={d.birth_date} time={d.birth_time} place={d.birth_place}>
        <div className="row"><Link className="btn fill small-btn" href="/today">Today&apos;s reading</Link><Link className="hint" href="/start">Change details</Link></div>
      </DetailsCard>

      {state.error && <p className="err" role="alert">{state.error}</p>}
      {!state.report && !state.error && <p className="muted note" role="status">Reading your chart…</p>}
      {state.report && <ReadingReport r={state.report} />}

      <section className="card save">
        <h2>Keep this?</h2>
        <p className="muted">You only need an account to save details and come back to them later.</p>
        <GuestSave data={d} />
      </section>
    </>
  );
}
