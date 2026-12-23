import type { Metadata } from "next";
import Link from "next/link";
import { NUMBERS, numberInfo } from "@/app/numbers/numbers";

export const metadata: Metadata = {
  title: "Number meanings: numerology, tarot and Destiny Matrix · Empress",
  description: "What each number from 1 to 22, and master number 33, means in numerology, tarot and the Destiny Matrix.",
  alternates: { canonical: "/numbers" },
};

export default function NumbersIndex() {
  return (
    <main className="wrap page">
      <div className="sh">
        <span className="k" aria-hidden="true">数</span>
        <div><h1>Number meanings</h1><p className="muted">Each number in numerology, tarot and the Destiny Matrix.</p></div>
      </div>
      <ol className="read-list">
        {NUMBERS.map((n) => {
          const i = numberInfo(n);
          return (
            <li key={n}>
              <span className="num-sm" aria-hidden="true">{n}</span>
              <h3><Link href={`/numbers/${n}`}>Number {n}</Link></h3>
              <p className="muted">{i.numerology}{i.matrix ? ` Matrix: ${i.matrix}.` : ""}</p>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
