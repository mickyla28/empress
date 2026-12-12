"use client";

import IsoTile from "@/components/IsoTile";
import Link from "next/link";
import { use } from "react";
import { browser } from "react-dom";
import GuestSave from "@/components/GuestSave";
import { GUEST_KEY, type BirthInput } from "@/lib/birth";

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

export default function ReadingView() {
  use(browser("Guest birth details are kept in localStorage."));
  const d = readGuest();
  if (!d)
    return (
      <div className="card empty">
        <h2>No birth details yet</h2>
        <p className="muted">Enter a birth date and place to start.</p>
        <Link className="btn fill" href="/start">Start a reading</Link>
      </div>
    );

  const parts: [string, string, boolean, string][] = [
    ["星", "Astrology", true, d.birth_time ? "Full chart with Rising sign and houses." : "Planets and signs only. No Rising sign or houses without a birth time."],
    ["数", "Numerology", true, d.full_name ? "Date numbers and name numbers." : "Date numbers only (Life Path, Birthday). Name numbers need a full name."],
    ["阵", "Destiny Matrix", true, "Uses the birth date only."],
    ["牌", "Tarot birth cards", true, "Uses the birth date only."],
  ];

  return (
    <>
      <div className="card pcard">
        <h2>{d.full_name || "Your details"}</h2>
        <p>
          {fmtDate(d.birth_date)}
          {fmtTime(d.birth_time) ? ` · ${fmtTime(d.birth_time)}` : " · time unknown"}
        </p>
        <p className="muted">{d.birth_place}</p>
        <Link className="hint" href="/start">Change details</Link>
      </div>

      <ul className="sgrid two">
        {parts.map(([k, t, , note]) => (
          <li key={t} className="card">
            <IsoTile char={k} />
            <h3>{t}</h3>
            <p className="muted small">{note}</p>
          </li>
        ))}
      </ul>
      <p className="muted note">The readings themselves are built in Phase 2. This page shows what your details will unlock.</p>

      <section className="card save">
        <h2>Keep this?</h2>
        <p className="muted">You only need an account to save details and come back to them later.</p>
        <GuestSave data={d} />
      </section>
    </>
  );
}
