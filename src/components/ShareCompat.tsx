"use client";

import { useState } from "react";

// Share a compatibility result. The link holds results only (names, signs, numbers), never birth details,
// and both people should agree before it's sent.
export default function ShareCompat({ code, names }: { code: string; names: [string, string] }) {
  const [ok, setOk] = useState(false);
  const [msg, setMsg] = useState("");
  const url = () => `${location.origin}/c/${code}`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(url()); setMsg("Link copied."); }
    catch { setMsg(url()); }
  };
  const share = async () => {
    if (!navigator.share) return copy();
    try { await navigator.share({ title: `${names[0]} & ${names[1]} · Empress`, url: url() }); } catch { /* closed */ }
  };
  return (
    <div className="card share">
      <h3>Send this to {names[1]}</h3>
      <p className="muted small">The link shows your first names, Sun, Moon and Rising signs, Life Paths and your top links. No birth dates, times or places.</p>
      <label className="check">
        <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
        <span>We&apos;re both OK sharing this.</span>
      </label>
      <div className="row">
        <button type="button" className="btn fill" disabled={!ok} onClick={share}>Share link</button>
        <button type="button" className="btn" disabled={!ok} onClick={copy}>Copy link</button>
        <a className={`btn${ok ? "" : " off"}`} aria-disabled={!ok} href={ok ? `/c/${code}/card` : undefined} download={ok ? "empress-compatibility.png" : undefined}>Story image</a>
      </div>
      {msg && <p className="ok" role="status">{msg}</p>}
    </div>
  );
}
