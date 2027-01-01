"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { DECK, type Tarot } from "@/lib/tarot";

// One card per question (Shan, 2027-01-01): after a draw, a new question can be drawn only after a short pause,
// kept in localStorage so a refresh doesn't skip it. No typed question (Shan): people hold it in their head.
const LOCK_KEY = "empress.tarotLock", PAUSE_S = 30;
const pick = (): Tarot => { const a = new Uint32Array(1); crypto.getRandomValues(a); return DECK[a[0] % DECK.length]; };
const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function TarotDraw() {
  const [card, setCard] = useState<Tarot | null>(null);
  const [phase, setPhase] = useState<"idle" | "shuffle" | "shown">("idle");
  const [wait, setWait] = useState(0);
  const result = useRef<HTMLDivElement>(null);

  // Next keeps page state when you leave and come back (Cache Components uses <Activity>).
  // Reset to the deck when the page is hidden, so coming back shows the first look again.
  useLayoutEffect(() => () => { setCard(null); setPhase("idle"); }, []);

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
    setCard(null); setPhase("idle");
  };

  if (phase === "shown" && card)
    return (
      <div className="tr-result" ref={result} tabIndex={-1} aria-live="polite">
        <figure className="tr-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={card.img} alt={`${card.name}: ${card.scene}`} width={310} height={500} />
        </figure>
        <div className="tr-read">
          <h2 className="tr-label">{card.label && <span>{card.label}</span>}{card.name}</h2>
          <p className="tr-keys">{card.keys}</p>
          <p className="tr-main">{card.meaning}</p>
          <h3 className="tr-h">For your question</h3>
          <dl className="tr-apply">
            <div><dt>Love</dt><dd>{card.love}</dd></div>
            <div><dt>Work and money</dt><dd>{card.work}</dd></div>
            <div><dt>A decision</dt><dd>{card.choice}</dd></div>
          </dl>
          <p className="tr-do"><strong>Try this</strong>{card.act}</p>
          <div className="tr-act">
            <button type="button" className="btn fill" onClick={again}>Draw for a new question</button>
            <Link className="btn" href={`/journal?card=${card.id}`}>Write about this card</Link>
          </div>
          {card.matrix && <p className="tr-more"><Link href={`/numbers/${card.matrix}`}>More about {card.name}</Link></p>}
        </div>
      </div>
    );

  return (
    <div className="tr-ask">
      <p className="tr-lead">Hold your question in your head.</p>
      <button type="button" className={`tr-deck${phase === "shuffle" ? " shuffling" : ""}`} onClick={draw} disabled={(wait > 0 && phase === "idle") || phase !== "idle"}
        aria-label={wait > 0 ? `Wait ${wait} seconds before the next draw` : "Draw a card"}>
        <span className="tr-back b3" aria-hidden="true" /><span className="tr-back b2" aria-hidden="true" />
        <span className="tr-back b1" aria-hidden="true"><span className="tr-mark">女帝</span></span>
      </button>
      <p className="tr-cta" aria-hidden="true">{phase === "shuffle" ? "Shuffling…" : wait > 0 ? `Take a breath. Next draw in ${wait}s` : "Tap the deck to draw a card"}</p>
    </div>
  );
}
