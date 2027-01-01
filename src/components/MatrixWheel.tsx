"use client";

import { useEffect, useState } from "react";
import { arcanaName, type FullMatrix, type MatrixKey } from "@/lib/calc/numbers";
import { energy } from "@/lib/energies";
import Link from "next/link";
import { ARCANA, MATRIX_PURPOSE, MATRIX_WHEEL } from "@/lib/meanings";

// Destiny Matrix wheel: octagram of all points plus the 0–80 age line. Tap a point to read it.
// Colours: Empress brand (templates.md), plus chakra colours (Shan, 2026-12-24): muted jewel tones, used ONLY in
// this wheel and the chakra table below, nowhere else on the site. Number ink per colour is picked for WCAG AA
// (checked: ivory on violet 4.6, indigo 5.9, oxblood 5.7; ink on sky 7.0, sage 5.0, butter 11.1, orange 4.6).
// Sacral is #B9642F, a hair lighter than the asked #B5622E, which failed AA with both inks (3.4 / 4.4).
import { CHAKRA, CHAKRA_OF, IVORY, INK, type Chakra } from "@/lib/chakra";
const red22 = (n: number) => { while (n > 22) n = String(n).split("").reduce((a, d) => a + Number(d), 0); return n; };

const c = 320, R = 214;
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
P.A3 = at("A", 0.38);
P.B3 = at("B", 0.38);
P.K = [(P.C2[0] + P.D2[0]) / 2, (P.C2[1] + P.D2[1]) / 2];
P.money = [(P.C2[0] + P.K[0]) / 2, (P.C2[1] + P.K[1]) / 2];
P.love = [(P.D2[0] + P.K[0]) / 2, (P.D2[1] + P.K[1]) / 2];
// Age ring: an octagon outside the octagram, clockwise from A (left), one side per decade.
// octAt(i, off) = the i-th of 64 age marks along the octagon, pushed `off` units outward from that side.
const RING_R = R + 30;
const OV = Array.from({ length: 9 }, (_, d) => { const a = Math.PI + (d * Math.PI) / 4; return [c + Math.cos(a) * RING_R, c + Math.sin(a) * RING_R]; });
const octAt = (i: number, off: number): [number, number] => {
  const d = Math.floor(i / 8) % 8, t = (i % 8) / 8, n = Math.PI + ((d + 0.5) * Math.PI) / 4;
  const x = OV[d][0] + (OV[d + 1][0] - OV[d][0]) * t, y = OV[d][1] + (OV[d + 1][1] - OV[d][1]) * t;
  return [x + Math.cos(n) * off, y + Math.sin(n) * off];
};
const vAt = (d: number, off: number): [number, number] => { const a = Math.PI + (d * Math.PI) / 4; return [c + Math.cos(a) * (RING_R + off), c + Math.sin(a) * (RING_R + off)]; };

// Named lines through the wheel. Tap one to light its points and read them in order.
type LineKey = "love" | "money" | "tail" | "talents" | "father" | "mother" | "sky" | "earth";
const LINES: Record<LineKey, { label: string; icon: string; pts: MatrixKey[]; text: string }> = {
  love: { label: "Love", icon: "heart", pts: ["D2", "love", "K"], text: "What you need in love and what you bring. It starts where your karmic lesson meets other people and ends where love and money cross." },
  money: { label: "Money", icon: "coin", pts: ["C2", "money", "K"], text: "How money comes to you. It starts where the material world meets relationships and ends where love and money cross." },
  tail: { label: "Karmic tail", icon: "tail", pts: ["D", "D1", "D2"], text: "A pattern carried in from before, read from the bottom point inward: the old habit, how it shows up, and the way out." },
  talents: { label: "Talents", icon: "star", pts: ["B", "B1", "B2"], text: "Your gifts, read from the top point inward: the talent, how it grows with practice, and where it draws its energy." },
  father: { label: "Father's line", icon: "tree", pts: ["F", "F1", "F2", "E", "H2", "H1", "H"], text: "What your father's side passes down: values and beliefs at the top left, work and money at the bottom right." },
  mother: { label: "Mother's line", icon: "tree", pts: ["G", "G1", "G2", "E", "I2", "I1", "I"], text: "What your mother's side passes down: values and beliefs at the top right, home and family at the bottom left." },
  sky: { label: "Sky", icon: "sky", pts: ["B", "B1", "B2", "B3", "E", "D2", "D1", "D"], text: "The spiritual line, top to bottom: talents through to the karmic task. Its sum is your Sky line purpose." },
  earth: { label: "Earth", icon: "earth", pts: ["A", "A1", "A2", "A3", "E", "C2", "C1", "C"], text: "The material line, left to right: personality through to the material world. Its sum is your Earth line purpose." },
};
const ICON: Record<string, React.ReactNode> = {
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  coin: <><circle cx="12" cy="12" r="8" /><path d="M12 7v10M14.5 9.5h-4a1.6 1.6 0 0 0 0 3.2h3a1.6 1.6 0 0 1 0 3.2h-4" /></>,
  tail: <><path d="M12 4v6a4 4 0 1 0 4 4" /><path d="M14 12l2 2 2-2" /></>,
  star: <path d="M12 4l2.3 5 5.2.5-4 3.5 1.2 5.2L12 15.6 7.3 18.2 8.5 13l-4-3.5 5.2-.5z" />,
  tree: <path d="M12 20v-8M12 12l-5-4M12 12l5-4M7 8V5M17 8V5" />,
  sky: <path d="M12 21V3M8 7l4-4 4 4" />,
  earth: <path d="M21 12H3M7 8l-4 4 4 4" />,
};
const Icon = ({ n }: { n: string }) => <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICON[n]}</svg>;
const RING = ["A", "F", "B", "G", "C", "H", "D", "I"] as const;

type Look = { r: number; fill: string; stroke: string; ink: string; fs: number };
const LOOK: Record<string, Look> = {
  main: { r: 25, fill: INK, stroke: IVORY, ink: IVORY, fs: 22 },
  center: { r: 33, fill: INK, stroke: IVORY, ink: IVORY, fs: 28 },
  corner: { r: 21, fill: INK, stroke: "#E8E0D2CC", ink: IVORY, fs: 18 },
  mid: { r: 17, fill: INK, stroke: "#E8E0D266", ink: IVORY, fs: 15 },
  inner: { r: 15, fill: INK, stroke: "#E8E0D266", ink: IVORY, fs: 14 },
  lm: { r: 14, fill: INK, stroke: "#E8E0D299", ink: IVORY, fs: 13 },
};
// Size by role; colour by chakra where the point has one (ivory outline on ink otherwise).
const lookOf = (k: MatrixKey): Look & { ch?: Chakra } => {
  const base = "ABCD".includes(k) && k.length === 1 ? LOOK.main : k === "E" ? LOOK.center : "FGHI".includes(k) && k.length === 1 ? LOOK.corner
    : k.endsWith("1") ? LOOK.mid : LOOK.inner;
  const l = k === "K" || k === "money" || k === "love" ? LOOK.lm : base, ch = CHAKRA_OF[k];
  return ch ? { ...l, fill: ch.color, stroke: ch.color, ink: ch.ink, ch } : l;
};
const ORDER: MatrixKey[] = ["F1", "G1", "H1", "I1", "F2", "G2", "H2", "I2", "A1", "B1", "C1", "D1", "A2", "B2", "C2", "D2", "A3", "B3", "K", "money", "love", "F", "G", "H", "I", "A", "B", "C", "D", "E"];

const fmtAge = (a: number) => String(+a.toFixed(2));

type Pick = { kind: "point"; k: MatrixKey } | { kind: "purpose"; k: keyof FullMatrix["purposes"] } | { kind: "age"; i: number } | { kind: "line"; k: LineKey };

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

  const line = pick.kind === "line" ? LINES[pick.k] : null, lit = new Set<MatrixKey>(line?.pts ?? []);
  const sel = pick.kind === "line" ? { n: m.points.E, label: "", text: "" }
    : pick.kind === "point" ? { n: m.points[pick.k], ...MATRIX_WHEEL[pick.k] }
    : pick.kind === "purpose" ? { n: m.purposes[pick.k], ...MATRIX_PURPOSE[pick.k] }
    : { n: m.ages[pick.i].value, label: `Age ${fmtAge(m.ages[pick.i].age)}`, text: "The energy leading this stretch of the age line, on the outer ring of the wheel." };
  const name = arcanaName(sel.n, "marseille");

  const oct = RING.map((k) => P[k].join(",")).join(" ");
  const sq = (ks: readonly MatrixKey[]) => ks.map((k) => P[k].join(",")).join(" ");
  const onKey = (e: React.KeyboardEvent, p: Pick) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setPick(p); } };

  return (
    <div className="mx">
      <div className="mx-lines" role="group" aria-label="Lines of the matrix">
        {(Object.keys(LINES) as LineKey[]).map((k) => (
          <button key={k} type="button" aria-pressed={pick.kind === "line" && pick.k === k} className={`mx-line${pick.kind === "line" && pick.k === k ? " on" : ""}`}
            onClick={() => setPick(pick.kind === "line" && pick.k === k ? { kind: "point", k: "E" } : { kind: "line", k })}>
            <Icon n={LINES[k].icon} />{LINES[k].label}
          </button>
        ))}
      </div>
      <div className="mx-top">
        <svg className="mx-wheel" viewBox="18 18 604 604" role="group" aria-label="Destiny Matrix wheel. Each point is a button.">
          <defs>
            <filter id="mx-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="6" /></filter>
          </defs>
          <g stroke="#C9B8A3" fill="none">
            <polygon points={OV.slice(0, 8).map((v) => v.join(",")).join(" ")} strokeOpacity={0.55} strokeWidth={1.5} />
            <polygon points={oct} strokeOpacity={0.3} />
            <polygon points={sq(["F", "G", "H", "I"])} strokeOpacity={0.6} strokeWidth={1.5} />
            <polygon points={sq(["A", "B", "C", "D"])} strokeOpacity={0.6} strokeWidth={1.5} />
            <line x1={P.A[0]} y1={c} x2={P.C[0]} y2={c} strokeOpacity={0.3} />
            <line x1={c} y1={P.B[1]} x2={c} y2={P.D[1]} strokeOpacity={0.3} />
            <polyline points={sq(["C2", "K", "D2"])} strokeOpacity={0.7} strokeDasharray="5 5" strokeWidth={1.5} />
          </g>
          {/* Generation lines: arrows from the center out. Male (father's side) muted violet to F and H,
              female (mother's side) oxblood-red to G and I. Colours as before, brighter for contrast. */}
          <defs>
            <marker id="mx-ar-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#9B6FC0" /></marker>
            <marker id="mx-ar-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#C2413F" /></marker>
          </defs>
          {([["F2", "m"], ["H2", "m"], ["G2", "f"], ["I2", "f"]] as const).map(([k, g]) => {
            const [x, y] = P[k], dx = x - c, dy = y - c, L = Math.hypot(dx, dy), a = 40 / L, b = (L - 22) / L;
            return <line key={k} x1={c + dx * a} y1={c + dy * a} x2={c + dx * b} y2={c + dy * b} stroke={g === "m" ? "#9B6FC0" : "#C2413F"} strokeWidth={2} markerEnd={`url(#mx-ar-${g})`} />;
          })}
          <text className="mx-gen" transform={`translate(${c - 40} ${c - 60}) rotate(45)`} textAnchor="middle">father&apos;s</text>
          <text className="mx-gen" transform={`translate(${c + 40} ${c - 60}) rotate(-45)`} textAnchor="middle">mother&apos;s</text>
          {line && <polyline points={sq(line.pts)} fill="none" stroke={IVORY} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" opacity={0.9} />}

          {m.ages.map((s, i) => {
            if (s.point) {
              const d = i / 8, [x, y] = vAt(d, 30);
              return <text key={i} x={x} y={y - 2} textAnchor="middle" className="mx-age">{s.age}<tspan x={x} dy={14} className="mx-yrs">years</tspan></text>;
            }
            const [x, y] = octAt(i, 0), [tx, ty] = octAt(i, 18), five = i % 8 === 4;
            const now = i === nowIdx, on = pick.kind === "age" && pick.i === i;
            return (
              <g key={i} className={`mx-pt${on ? " on" : ""}`} tabIndex={0} role="button" aria-label={`Age ${fmtAge(s.age)}: ${s.value}, ${arcanaName(s.value, "marseille")}${now ? ", your current age" : ""}`}
                onClick={() => setPick({ kind: "age", i })} onKeyDown={(e) => onKey(e, { kind: "age", i })}>
                <circle cx={x} cy={y} r={now ? 6 : five ? 4.5 : 3} fill={now ? IVORY : five ? "#0E0C0D" : "#D6C8B4"} stroke={five && !now ? "#D6C8B4" : "none"} strokeWidth={1.5} />
                <circle cx={tx} cy={ty} r={12} fill="transparent" />
                <text x={tx} y={ty + 4} textAnchor="middle" className={now ? "mx-n now" : "mx-n"}>{s.value}</text>
              </g>
            );
          })}

          {ORDER.map((k) => {
            const l = lookOf(k), [x, y] = P[k], on = pick.kind === "point" && pick.k === k;
            return (
              <g key={k} className={`mx-pt${on ? " on" : ""}${line ? (lit.has(k) ? " lit" : " dim") : ""}`} tabIndex={0} role="button"
                aria-label={`${MATRIX_WHEEL[k].label}: ${m.points[k]}, ${arcanaName(m.points[k], "marseille")}`}
                onClick={() => setPick({ kind: "point", k })} onKeyDown={(e) => onKey(e, { kind: "point", k })}>
                {l.ch && <circle cx={x} cy={y} r={l.r + 5} fill={l.ch.color} opacity={0.4} filter="url(#mx-glow)" className="mx-glow" />}
                <circle className={l.ch ? "mx-dot ch" : "mx-dot"} cx={x} cy={y} r={l.r} fill={l.fill} stroke={l.stroke} strokeWidth={1.5} />
                <text x={x} y={y + l.fs * 0.36} textAnchor="middle" fontSize={l.fs} fill={l.ink} className="mx-v">{m.points[k]}</text>
              </g>
            );
          })}
          {/* Love and money icons, as on most matrix charts: $ above the dashed line, heart below it. */}
          <text x={c + 72} y={c + 14} className="mx-ico money" textAnchor="middle" aria-hidden="true">$</text>
          <path aria-hidden="true" transform={`translate(${c - 14} ${c + 56}) scale(1.2)`} fill="#C2413F"
            d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
        </svg>

        {line ? (
        <div className="card mx-detail" aria-live="polite">
          <p className="eyebrow mx-eb"><Icon n={line.icon} />{line.label}{line.label.endsWith("line") ? "" : " line"}</p>
          <div className="mx-seq">
            {line.pts.map((k, j) => (
              <span key={k} className="mx-seq-i">{j > 0 && <span className="mx-arrow" aria-hidden="true">→</span>}
                <button type="button" onClick={() => setPick({ kind: "point", k })} aria-label={`${MATRIX_WHEEL[k].label}: ${m.points[k]}`}>{m.points[k]}</button></span>
            ))}
          </div>
          <p>{line.text}</p>
          <p className="hint">Tap a number to read it.</p>
        </div>
        ) : (
        <div className="card mx-detail" aria-live="polite">
          <p className="eyebrow">{sel.label}</p>
          <p className="mx-big">{sel.n}</p>
          <h3>{name}</h3>
          <p className="hook">{energy(sel.n).hook}</p>
          <p>{sel.text}</p>
          <p className="small"><strong>Light side:</strong> {energy(sel.n).light}</p>
          <p className="small"><strong>Shadow side:</strong> {energy(sel.n).shadow}</p>
          <p className="small"><Link href={`/numbers/${sel.n}`}>Everything about {sel.n}</Link></p>
          <p className="hint">Tap any point on the wheel, a line, a purpose or an age to read it.</p>
        </div>
        )}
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

      <details className="fold">
        <summary><span>Age line, 0 to 80</span><span className="muted small">What each stage of life carries</span></summary>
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
      </details>
      <ChakraTable m={m} />
      <p className="hint">The five main points (A to E) follow the standard method. The other points, especially love and money, are worked out differently by different schools.</p>
    </div>
  );
}

// Physical and energy body chart: each chakra reads two points, physical from the horizontal line (A to C),
// energy from the vertical line (B to D); emotions = both added. One common (Ladini-style) layout.
function ChakraTable({ m }: { m: FullMatrix }) {
  const rows = CHAKRA.map((ch) => { const p = m.points[ch.phys], e = m.points[ch.energy]; return { ch, p, e, em: red22(p + e) }; });
  const sum = (f: (r: (typeof rows)[number]) => number) => red22(rows.reduce((a, r) => a + f(r), 0));
  return (
    <details className="fold mx-chakra">
      <summary><span>Physical &amp; Energy Body Chart</span><span className="muted small">Your seven chakras in numbers</span></summary>
      <p className="muted small">Each chakra reads two points of your matrix: physical from the left-to-right line, energy from the top-to-bottom line. Emotions is both added. This is one common layout; schools differ. For reflection, not medical advice.</p>
      <div className="card table-wrap stack trio">
        <table>
          <thead><tr><th scope="col">Chakra</th><th scope="col">Physical</th><th scope="col">Energy</th><th scope="col">Emotions</th></tr></thead>
          <tbody>
            {rows.map(({ ch, p, e, em }) => (
              <tr key={ch.n}>
                <th scope="row">
                  <span className="ck">
                    <span className="ck-dot" style={{ background: ch.color, color: ch.ink, boxShadow: `0 0 14px ${ch.color}55` }} aria-hidden="true">{ch.n}</span>
                    <span><strong>{ch.name}</strong><br /><span className="muted small">{ch.en} · {ch.body}</span></span>
                  </span>
                </th>
                <td className="num" data-label="Physical">{p}</td><td className="num" data-label="Energy">{e}</td><td className="num" data-label="Emotions">{em}</td>
              </tr>
            ))}
            <tr className="ck-total">
              <th scope="row">Total</th>
              <td className="num" data-label="Physical">{sum((r) => r.p)}</td><td className="num" data-label="Energy">{sum((r) => r.e)}</td><td className="num" data-label="Emotions">{sum((r) => r.em)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </details>
  );
}
