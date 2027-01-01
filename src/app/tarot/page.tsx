import type { Metadata } from "next";
import ArchMark from "@/components/ArchMark";
import TarotDraw from "@/components/TarotDraw";

export const metadata: Metadata = {
  title: "Ask the cards: draw a tarot card · Empress",
  description: "Think of a question and draw one card from the full 78-card tarot deck, with a short plain meaning.",
  alternates: { canonical: "/tarot" },
};

export default function TarotPage() {
  return (
    <main className="wrap page">
      <div className="sh">
        <ArchMark char="牌" />
        <div><h1>Ask the cards</h1><p className="muted">Think of a question, then tap the deck to draw one card from all 78.</p></div>
      </div>
      <TarotDraw />
      <p className="hint tr-note">Cards are Pamela Colman Smith&apos;s 1909 drawings, in Empress colours. Major cards use the same numbers as the rest of the site (8 Justice, 11 Strength); the Fool is 0 here and 22 in the Matrix. Tarot is for reflection, not prediction: your own choices matter more.</p>
    </main>
  );
}
