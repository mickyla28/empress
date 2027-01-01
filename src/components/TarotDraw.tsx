"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { DECK, type Tarot } from "@/lib/tarot";

// One card per question (Shan, 2027-01-01): after a draw, a new question can be drawn only after a short pause,
// kept in localStorage so a refresh doesn't skip it. The question never leaves the browser and isn't stored.
const LOCK_KEY = "empress.tarotLock", PAUSE_S = 30;
const pick = (): Tarot => { const a = new Uint32Array(1); crypto.getRandomValues(a); return DECK[a[0] % DECK.length]; };
const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function TarotDraw() {
  const [q, setQ] = useState("");
  const [card, setCard] = useState<Tarot | null>(null);
  const [phase, setPhase] = useState<"idle" | "shuffle" | "shown">("idle");
  const [wait, setWait] = useState(0);
  const result = useRef<HTMLDivElement>(null);

  // Countdown for the pause between questions.
  useEffect(() => {
    const tick = () => { const until = Number(localStorage.getItem(LOCK_KEY) ?? 0); setWait(Math.max(0, Math.ceil((until - Date.now()) / 1000))); };
    tick(); const t = setInterval(tick, 1000); return () => clearInterval(t);
  }, []);

  const draw = () => {
    if (phase !== "idle" || Number(localStorage.getItem(LOCK_KEY) ?? 0) > Date.now()) return;
    const c = pick(), img = new Image(); img.src = c.img; // start loading the picture during the shuffle
    // Lock at draw time, so a refresh can't skip the pause.
    localStorage.setItem(LOCK_KEY, String(Date.now() + PAUSE_S * 1000)); setWait(PAUSE_S);
    setCard(c); setPhase("shuffle");
    setTimeout(() => { setPhase("shown"); setTimeout(() => result.current?.focus(), 50); }, reduced() ? 0 : 1100);
  };
  const again = () => {
    setQ(""); setCard(null); setPhase("idle");
  };

  if (phase === "shown" && card)
    return (
      <div className="tr-result" ref={result} tabIndex={-1} aria-live="polite">
        {q.trim() && <p className="tr-q">&ldquo;{q.trim()}&rdquo;</p>}
        <figure className="tr-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={card.img} alt={`${card.name}, the 1909 Pamela Colman Smith drawing`} width={310} height={500} />
        </figure>
        <p className="tr-label">{card.label && <span>{card.label}</span>}{card.name}</p>
        <div className="tr-text">
          <p className="muted">{card.text[0]}</p>
          <p className="tr-main">{card.text[1]}</p>
          <p><strong>Try this:</strong> {card.text[2]}</p>
        </div>
        <div className="tr-act">
          <button type="button" className="btn fill" onClick={again}>Ask another question</button>
          {card.matrix && <Link className="btn" href={`/numbers/${card.matrix}`}>More about {card.name}</Link>}
        </div>
        <p className="hint">One card per question. Sit with this one for a moment before the next.</p>
      </div>
    );

  return (
    <div className="tr-ask">
      <label className="tr-field">
        <span>What&apos;s on your mind? <span className="opt">(optional, stays on your phone)</span></span>
        <input value={q} onChange={(e) => setQ(e.target.value)} maxLength={140} placeholder="Should I take the new job?" disabled={phase !== "idle"} />
      </label>
      <button type="button" className={`tr-deck${phase === "shuffle" ? " shuffling" : ""}`} onClick={draw} disabled={(wait > 0 && phase === "idle") || phase !== "idle"}
        aria-label={wait > 0 ? `Wait ${wait} seconds before the next draw` : "Draw a card"}>
        <span className="tr-back b3" aria-hidden="true" /><span className="tr-back b2" aria-hidden="true" />
        <span className="tr-back b1" aria-hidden="true"><span className="tr-mark">女帝</span></span>
      </button>
      <p className="tr-cta" aria-hidden="true">{phase === "shuffle" ? "Shuffling…" : wait > 0 ? `Take a breath. Next draw in ${wait}s` : "Tap the deck to draw a card"}</p>
    </div>
  );
}
