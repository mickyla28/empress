import { energy } from "@/lib/energies";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NUMBERS, numberInfo } from "@/app/numbers/numbers";

export function generateStaticParams() {
  return NUMBERS.map((n) => ({ n: String(n) }));
}

const parse = (s: string) => (/^\d{1,2}$/.test(s) && NUMBERS.includes(Number(s)) ? Number(s) : null);

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const n = parse((await params).n);
  if (!n) return { title: "Number not found · Empress" };
  const i = numberInfo(n);
  const bits = [i.master ? "Master number" : "Numerology", i.rws && "tarot", i.matrix && "Destiny Matrix"].filter(Boolean);
  const list = bits.length > 1 ? `${bits.slice(0, -1).join(", ")} and ${bits.at(-1)}` : bits[0];
  return {
    title: `What does ${n} mean? ${list} meaning · Empress`,
    description: `${n} meaning: ${i.numerology}${i.matrix ? ` In the Destiny Matrix, ${n} is ${i.matrix}.` : ""}`.slice(0, 160),
    alternates: { canonical: `/numbers/${n}` },
  };
}

export default async function NumberPage({ params }: { params: Promise<{ n: string }> }) {
  const n = parse((await params).n);
  if (!n) notFound();
  const i = numberInfo(n);
  const en = energy(n);
  const idx = NUMBERS.indexOf(n), prev = NUMBERS[idx - 1], next = NUMBERS[idx + 1];

  return (
    <main className="wrap page">
      <Link className="hint" href="/numbers">← All numbers</Link>
      <div className="num-hero">
        <span className="num-big" aria-hidden="true">{n}</span>
        <div>
          <h1>What does {n} mean?</h1>
          <p className="lede">{i.master ? `${n} is a master number. ` : ""}{i.numerology}</p>
        </div>
      </div>

      <div className="doc">
        <h2>{n} in numerology</h2>
        {!i.core && <p>In numerology {n} isn&apos;t a final number: its digits add up to <Link href={`/numbers/${i.reduced}`}>{i.reduced}</Link>, so it carries {i.reduced}&apos;s meaning. {i.numerology}</p>}
        {i.deep && (
          <ul>
            <li><strong>Gifts:</strong> {i.deep.gifts}</li>
            <li><strong>Watch out for:</strong> {i.deep.watch}</li>
            <li><strong>In love:</strong> {i.deep.love}</li>
            <li><strong>At work:</strong> {i.deep.work}</li>
          </ul>
        )}
        {i.karmicDebt && <p>{n} is also a karmic debt number when it&apos;s your birth day. {i.karmicDebt}</p>}
        {i.lifePath && <p>As a <strong>Life Path {n}</strong>, numerology reads this as your main lesson, worked out from your full birth date.</p>}

        {i.rws && (
          <>
            <h2>{n} in tarot</h2>
            <p>In the Rider-Waite deck, card {n} of the Major Arcana is <strong>{i.rws}</strong>: {i.rwsText}</p>
          </>
        )}
        {i.matrix && (
          <>
            <h2>{n} in the Destiny Matrix</h2>
            <p>The Destiny Matrix uses the 22 Major Arcana as energies. Energy {n} is <strong>{i.matrix}</strong>.{n === 22 && " The Fool is card 0 in tarot, so the matrix counts it as 22."}</p>
            <p className="hook">{en.hook}</p>
            <h3 className="mt">The light side</h3><p>{en.light}</p>
            <h3 className="mt">The shadow side</h3><p>{en.shadow}</p>
            <ul className="plain">
              <li><strong>In love:</strong> {en.love}</li>
              <li><strong>In money:</strong> {en.money}</li>
              <li><strong>In work:</strong> {en.work}</li>
            </ul>
            <p className="card stop"><strong>If this is your number, stop</strong> {en.stop}</p>
            {i.numberingDiffers && <p className="muted">Why the different card? The matrix uses the older Marseille order (8 = Justice, 11 = Strength). Rider-Waite swapped them.</p>}
          </>
        )}

        <p className="muted small">These are traditional meanings, offered for reflection, not as facts or predictions.</p>
      </div>

      <div className="row read-cta">
        <Link className="btn fill" href="/start">Find your numbers</Link>
        {prev && <Link className="btn" href={`/numbers/${prev}`}>← {prev}</Link>}
        {next && <Link className="btn" href={`/numbers/${next}`}>{next} →</Link>}
      </div>
    </main>
  );
}
