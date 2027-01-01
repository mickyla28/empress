"use client";

import { use, useEffect, useState } from "react";
import { browser } from "react-dom";
import BirthFields from "@/components/BirthFields";
import CompatReport from "@/components/CompatReport";
import { DetailsCard, readGuest, readSaved } from "@/components/ReadingView";
import { getCompat } from "@/app/compatibility/actions";
import { checkBirth, GUEST_KEY, PARTNER_KEY, withPrefix, type BirthInput } from "@/lib/birth";
import type { Compat } from "@/lib/compat";

const cap = (w: string) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
const first = (d: BirthInput | null, fallback: string) => (d?.full_name ? cap(d.full_name.split(/\s+/)[0]) : fallback);

const readPartner = () => readSaved(PARTNER_KEY);

// initialMe: a saved profile passed in by /compatibility?a=<id> (the "Compare" button on a profile card).
// It is not copied into the guest slot in localStorage.
export default function CompatView({ initialMe = null }: { initialMe?: BirthInput | null }) {
  use(browser("Guest birth details are kept in localStorage."));
  const [me, setMe] = useState<BirthInput | null>(() => initialMe ?? readGuest());
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [compat, setCompat] = useState<Compat | null>(null);
  const partner = readPartner();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    let a = me;
    if (!a) {
      const ra = checkBirth(withPrefix(raw, "a_"));
      if (!ra.ok) return setError(`You: ${ra.error}`);
      a = ra.data;
    }
    const rb = checkBirth(withPrefix(raw, "b_"));
    if (!rb.ok) return setError(`Them: ${rb.error}`);
    setBusy(true);
    const res = await getCompat(a, rb.data, [first(a, "You"), first(rb.data, "Them")]).catch(() => ({ error: "Couldn't reach the server. Try again." }) as { error: string; compat?: Compat });
    setBusy(false);
    if (res.error || !res.compat) return setError(res.error ?? "Something went wrong.");
    if (!me && !initialMe) {
      localStorage.setItem(GUEST_KEY, JSON.stringify(a));
      setMe(a);
    }
    localStorage.setItem(PARTNER_KEY, JSON.stringify(rb.data));
    setCompat(res.compat);
  }

  if (compat)
    return (
      <>
        <button className="small-btn" onClick={() => setCompat(null)}>← Compare someone else</button>
        <CompatReport c={compat} />
      </>
    );

  return (
    <form className="pform" onSubmit={onSubmit}>
      <section className="card">
        <h2>You</h2>
        {me ? (
          <DetailsCard name={me.full_name} date={me.birth_date} time={me.birth_time} place={me.birth_place}>
            <button type="button" className="small-btn" onClick={() => { localStorage.removeItem(GUEST_KEY); setMe(null); }}>Use different details</button>
          </DetailsCard>
        ) : (
          <div className="grid2"><BirthFields prefix="a_" /></div>
        )}
      </section>
      <section className="card">
        <h2>Them</h2>
        {partner && <p className="muted small">Last time you compared with {partner.full_name || "someone"} ({partner.birth_date}). Enter their details again or someone new.</p>}
        <div className="grid2"><BirthFields prefix="b_" /></div>
      </section>
      {error && <p className="err" role="alert">{error}</p>}
      <div className="row">
        <button className="btn fill" disabled={busy}>{busy ? "Comparing…" : "Compare"}</button>
        <span className="hint">No account needed. Their details stay in this browser.</span>
      </div>
    </form>
  );
}

// Top-of-page shortcut for returning visitors: their details are already saved, so point them past the sample.
export function YoursShortcut() {
  const [me, setMe] = useState<BirthInput | null>(null);
  useEffect(() => setMe(readGuest()), []);
  if (!me) return null;
  return (
    <p className="yours-jump">
      <span>You&apos;re saved as <strong>{first(me, "you")}</strong>. Only their details needed.</span>
      <a className="btn fill small-btn" href="#yours">Compare now</a>
    </p>
  );
}
