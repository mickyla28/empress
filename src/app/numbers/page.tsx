import type { Metadata } from "next";
import Link from "next/link";
import { NUMBERS, numberInfo } from "@/app/numbers/numbers";

export const metadata: Metadata = {
  title: "Number meanings: numerology, tarot and Destiny Matrix · Empress",
  description: "What each number from 1 to 22, and master number 33, means in numerology, tarot and the Destiny Matrix.",
  alternates: { canonical: "/numbers" },
};

// Index as a grid of tiles (Shan, 2027-01-01): number, Matrix card name (Marseille numbering) and the
// numerology keyword. Master numbers 11, 22 and 33 are the page's one accent.
export default function NumbersIndex() {
  return (
    <main className="wrap page">
      <div className="sh">
        <span className="k" aria-hidden="true">数</span>
        <div><h1>Number meanings</h1><p className="muted">Tap a number for its numerology, tarot and Destiny Matrix meaning. Card names use the Matrix (Marseille) numbering.</p></div>
      </div>
      <ol className="ngrid">
        {NUMBERS.map((n) => {
          const i = numberInfo(n), word = i.numerology.split(":")[0].replace(/^Master number \d+, /, "");
          return (
            <li key={n}>
              <Link href={`/numbers/${n}`} className={i.master ? "ntile master" : "ntile"}>
                <span className="nt-n">{n}</span>
                <span className="nt-card">{i.matrix ?? "No card"}</span>
                <span className="nt-w">{i.master ? `Master: ${word}` : i.core ? word : `Reduces to ${i.reduced}`}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
