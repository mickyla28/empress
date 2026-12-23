"use client";

import { useState } from "react";

// Personal story image. Only signs and numbers go in the link; the first name is optional.
export default function ShareCard({ name, sun, moon, rising, lifePath, center }: { name: string; sun: string; moon: string | null; rising: string | null; lifePath: number; center: number }) {
  const [withName, setWithName] = useState(!!name);
  const q = new URLSearchParams({ s: sun, lp: String(lifePath), e: String(center) });
  if (moon) q.set("m", moon);
  if (rising) q.set("r", rising);
  if (withName && name) q.set("n", name);
  const href = `/card?${q}`;
  return (
    <section className="card share">
      <h2>Share your reading</h2>
      <p className="muted small">A story-sized image with your Sun, Moon, Rising, Life Path and matrix center. No birth date, time or place.</p>
      {name && (
        <label className="check">
          <input type="checkbox" checked={withName} onChange={(e) => setWithName(e.target.checked)} />
          <span>Show my first name ({name})</span>
        </label>
      )}
      <div className="row">
        <a className="btn fill" href={href} download="empress-reading.png">Download story image</a>
        <a className="btn" href={href} target="_blank" rel="noopener">Preview</a>
      </div>
    </section>
  );
}
