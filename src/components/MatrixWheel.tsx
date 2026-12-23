"use client";

import { useEffect, useState } from "react";
import { arcanaName, type FullMatrix, type MatrixKey } from "@/lib/calc/numbers";
import { energy } from "@/lib/energies";
import Link from "next/link";
import { ARCANA, MATRIX_PURPOSE, MATRIX_WHEEL } from "@/lib/meanings";

// Destiny Matrix wheel: octagram of all points plus the 0–80 age line. Tap a point to read it.
// Colours: Empress brand (templates.md). Silver hairline rings on obsidian; active point mauve stroke + oxblood fill (CSS).

const S = 640, c = 320, R = 214;
const H = Math.SQRT1_2;
const DIR: Record<string, [number, number]> = { A: [-1, 0], B: [0, -1], C: [1, 0], D: [0, 1], F: [-H, -H], G: [H, -H], H: [H, H], I: [-H, H] };
const at = (k: string, f: number): [number, number] => [c + DIR[k][0] * R * f, c + DIR[k][1] * R * f];
const P = {} as Record<MatrixKey, [number, number]>;
P.E = [c, c];
for (const k of Object.keys(DIR)) {
  P[k as MatrixKey] = at(k, 1);
  P[`${k}1` as MatrixKey] = at(k, 0.78);
  P[`${k}2` as MatrixKey] = at(k, 0.58);
}
P.K = [(P.C2[0] + P.D2[0]) / 2, (P.C2[1] + P.D2[1]) / 2];
P.money = [(P.C2[0] + P.K[0]) / 2, (P.C2[1] + P.K[1]) / 2];
P.love = [(P.D2[0] + P.K[0]) / 2, (P.D2[1] + P.K[1]) / 2];
// Age ring sits on a circle outside the octagram, clockwise from A (left) in 45° decades.
const RING_R = R + 24;
const ringAt = (i: number, rad: number): [number, number] => { const a = Math.PI + (i / 64) * 2 * Math.PI; return [c + Math.cos(a) * rad, c + Math.sin(a) * rad]; };
const RING = ["A", "F", "B", "G", "C", "H", "D", "I"] as const;

type Look = { r: number; fill: string; stroke: string; ink: string; fs: number };
const LOOK: Record<string, Look> = {
  main: { r: 25, fill: "#3B131E", stroke: "#C9B8A3", ink: "#E8E0D2", fs: 22 },
  center: { r: 33, fill: "#5A1A24", stroke: "#C9B8A3", ink: "#E8E0D2", fs: 28 },
  corner: { r: 21, fill: "#0E0C0D", stroke: "#C9B8A3", ink: "#E8E0D2", fs: 18 },
  mid: { r: 17, fill: "#0E0C0D", stroke: "#C9B8A333", ink: "#E8E0D2", fs: 15 },
  inner: { r: 15, fill: "#0E0C0D", stroke: "#C9B8A333", ink: "#E8E0D2", fs: 14 },
  lm: { r: 14, fill: "#0E0C0D", stroke: "#C9B8A3", ink: "#E8E0D2", fs: 13 },
};
const lookOf = (k: string): Look =>
  "ABCD".includes(k) && k.length === 1 ? LOOK.main : k === "E" ? LOOK.center : "FGHI".includes(k) && k.length === 1 ? LOOK.corner
  : k.endsWith("1") ? LOOK.mid : k.endsWith("2") ? LOOK.inner : LOOK.lm;
const ORDER: MatrixKey[] = ["F1", "G1", "H1", "I1", "F2", "G2", "H2", "I2", "A1", "B1", "C1", "D1", "A2", "B2", "C2", "D2", "K", "money", "love", "F", "G", "H", "I", "A", "B", "C", "D", "E"];

const fmtAge = (a: number) => String(+a.toFixed(2));

type Pick = { kind: "point"; k: MatrixKey } | { kind: "purpose"; k: keyof FullMatrix["purposes"] } | { kind: "age"; i: number };

export default function MatrixWheel({ m, birthDate }: { m: FullMatrix; birthDate: string }) {
  const [pick, setPick] = useState<Pick>({ kind: "point", k: "E" });
  const [age, setAge] = useState<number | null>(null);

  // Current age is worked out in the browser after load, so server and browser render the same wheel first.
  useEffect(() => {
    const [y, mo, d] = birthDate.split("-").map(Number), t = new Date();
    const a = t.getFullYear() - y - (t.getMonth() + 1 < mo || (t.getMonth() + 1 === mo && t.getDate() < d) ? 1 : 0);
    setAge(a >= 0 && a < 80 ? a : null);
  }, [birthDate]);
  const nowIdx = age === null ? -1 : m.ages.findIndex((s, i) => age >= s.age && age < (m.ages[i + 1]?.age ?? 80));

  const sel = pick.kind === "point" ? { n: m.points[pick.k], ...MATRIX_WHEEL[pick.k] }
    : pick.kind === "purpose" ? { n: m.purposes[pick.k], ...MATRIX_PURPOSE[pick.k] }
    : { n: m.ages[pick.i].value, label: `Age ${fmtAge(m.ages[pick.i].age)}`, text: "The energy leading this stretch of the age line, on the outer ring of the wheel." };
  const name = arcanaName(sel.n, "marseille");

  const oct = RING.map((k) => P[k].join(",")).join(" ");
  const sq = (ks: readonly MatrixKey[]) => ks.map((k) => P[k].join(",")).join(" ");
  const onKey = (e: React.KeyboardEvent, p: Pick) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setPick(p); } };

  return (
    <div className="mx">
      <div className="mx-top">
        <svg className="mx-wheel" viewBox={`-24 -24 ${S + 48} ${S + 48}`} role="group" aria-label="Destiny Matrix wheel. Each point is a button.">
          <circle cx={c} cy={c} r={RING_R} fill="none" stroke="#C9B8A3" />
          <circle cx={c} cy={c} r={RING_R + 31} fill="none" stroke="#C9B8A3" strokeOpacity={0.5} />
          <polygon points={oct} fill="none" stroke="#C9B8A333" />
          <polygon points={sq(["F", "G", "H", "I"])} fill="none" stroke="#C9B8A3" />
          <polygon points={sq(["A", "B", "C", "D"])} fill="none" stroke="#C9B8A3" />
          <line x1={P.A[0]} y1={c} x2={P.C[0]} y2={c} stroke="#C9B8A333" />
          <line x1={c} y1={P.B[1]} x2={c} y2={P.D[1]} stroke="#C9B8A333" />
          <line x1={P.F[0]} y1={P.F[1]} x2={P.H[0]} y2={P.H[1]} stroke="#C9B8A333" strokeDasharray="3 5" />
          <line x1={P.G[0]} y1={P.G[1]} x2={P.I[0]} y2={P.I[1]} stroke="#C9B8A333" strokeDasharray="3 5" />
          <polyline points={sq(["C2", "K", "D2"])} fill="none" stroke="#C9B8A3" strokeOpacity={0.6} strokeDasharray="4 4" />

          {m.ages.map((s, i) => {
            if (s.point) {
              const [x, y] = ringAt(i, RING_R + 44);
              return <text key={i} x={x} y={y + 5} textAnchor="middle" className="mx-age">{s.age}</text>;
            }
            const [x, y] = ringAt(i, RING_R), [tx, ty] = ringAt(i, RING_R + 18);
            const now = i === nowIdx, on = pick.kind === "age" && pick.i === i;
            return (
              <g key={i} className={`mx-pt${on ? " on" : ""}`} tabIndex={0} role="button" aria-label={`Age ${fmtAge(s.age)}: ${s.value}, ${arcanaName(s.value, "marseille")}${now ? ", your current age" : ""}`}
                onClick={() => setPick({ kind: "age", i })} onKeyDown={(e) => onKey(e, { kind: "age", i })}>
                <circle cx={x} cy={y} r={now ? 6 : 3} fill={now ? "#E8E0D2" : "#C9B8A3"} />
                <circle cx={tx} cy={ty} r={12} fill="transparent" />
                <text x={tx} y={ty + 4} textAnchor="middle" className={now ? "mx-n now" : "mx-n"}>{s.value}</text>
              </g>
            );
          })}

          {ORDER.map((k) => {
            const l = lookOf(k), [x, y] = P[k], on = pick.kind === "point" && pick.k === k;
            return (
              <g key={k} className={`mx-pt${on ? " on" : ""}`} tabIndex={0} role="button"
                aria-label={`${MATRIX_WHEEL[k].label}: ${m.points[k]}, ${arcanaName(m.points[k], "marseille")}`}
                onClick={() => setPick({ kind: "point", k })} onKeyDown={(e) => onKey(e, { kind: "point", k })}>
                <circle className="mx-dot" cx={x} cy={y} r={l.r} fill={l.fill} stroke={l.stroke} strokeWidth={1.5} />
                <text x={x} y={y + l.fs * 0.36} textAnchor="middle" fontSize={l.fs} fill={l.ink} className="mx-v">{m.points[k]}</text>
              </g>
            );
          })}
          <text x={P.money[0] + 20} y={P.money[1] + 24} className="mx-brush">钱</text>
          <text x={P.love[0] + 6} y={P.love[1] + 34} className="mx-brush">爱</text>
        </svg>

        <div className="card mx-detail" aria-live="polite">
          <p className="eyebrow">{sel.label}</p>
          <p className="mx-big">{sel.n}</p>
          <h3>{name}</h3>
          <p className="hook">{energy(sel.n).hook}</p>
          <p>{sel.text}</p>
          <p className="small"><strong>Light side:</strong> {energy(sel.n).light}</p>
          <p className="small"><strong>Shadow side:</strong> {energy(sel.n).shadow}</p>
          <p className="small"><Link href={`/numbers/${sel.n}`}>Everything about {sel.n}</Link></p>
          <p className="hint">Tap any point on the wheel, a purpose or an age to read it.</p>
        </div>
      </div>

      <div>
        <h3 className="mx-h">Purposes</h3>
        <div className="mx-chips">
          {(Object.keys(m.purposes) as (keyof FullMatrix["purposes"])[]).map((k) => (
            <button key={k} type="button" className={`mx-chip${pick.kind === "purpose" && pick.k === k ? " on" : ""}`} onClick={() => setPick({ kind: "purpose", k })}>
              <span className="muted">{MATRIX_PURPOSE[k].label}</span>
              <strong>{m.purposes[k]} · {arcanaName(m.purposes[k], "marseille")}</strong>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mx-h">Age line, 0 to 80</h3>
        <p className="muted small">The outer ring, read clockwise from the left point. Ages between the main points are approximate.</p>
        <div className="mx-tl">
          {Array.from({ length: 8 }, (_, d) => (
            <div key={d} className="mx-dec">
              <span className="hint">{d * 10} to {d * 10 + 10}</span>
              <div className="mx-row">
                {m.ages.slice(d * 8, d * 8 + 8).map((s, j) => {
                  const i = d * 8 + j;
                  return (
                    <button key={i} type="button" title={arcanaName(s.value, "marseille")}
                      className={`mx-age-chip${s.point ? " main" : ""}${i === nowIdx ? " now" : ""}${pick.kind === "age" && pick.i === i ? " on" : ""}`}
                      onClick={() => setPick({ kind: "age", i })}>
                      <strong>{s.value}</strong><span>{fmtAge(s.age)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="hint">The five main points (A to E) follow the standard method. The other points, especially love and money, are worked out differently by different schools.</p>
    </div>
  );
}
