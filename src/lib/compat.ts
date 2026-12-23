import "server-only";
import { GENERATIONAL, placidusHouse, signOf, type Body, type Sign } from "@/lib/calc/astro";
import { dateNumbers, fullMatrix, matrix } from "@/lib/calc/numbers";
import { encodeShare } from "@/lib/share";
import { SIGN } from "@/lib/meanings";
import { chart } from "@/lib/report";
import type { BirthInput } from "@/lib/birth";

// Synastry rules (CLAUDE.md): orbs 8 conj/opp, 7 square/trine, 5 sextile; max 5 for slow points
// (outer planets, node, Rising); skip outer-to-outer (generational, shared by everyone that age).
type Point = Body | "Rising";
const ASPECTS = [
  { angle: 0, name: "conjunct", orb: 8, kind: "intense" },
  { angle: 60, name: "sextile", orb: 5, kind: "easy" },
  { angle: 90, name: "square", orb: 7, kind: "tricky" },
  { angle: 120, name: "trine", orb: 7, kind: "easy" },
  { angle: 180, name: "opposite", orb: 8, kind: "tricky" },
] as const;
const SLOW: Point[] = ["Uranus", "Neptune", "Pluto", "Node", "Rising"];
const OVERLAY: Body[] = ["Sun", "Moon", "Venus", "Mars"];

export type Aspect = { a: Point; b: Point; name: string; kind: "easy" | "tricky" | "intense"; orb: number };
export type Person = { label: string; sun: Sign; moon: Sign; rising: Sign | null; lifePath: number; timeKnown: boolean };
export type Compat = {
  a: Person; b: Person;
  elements: { a: Record<string, number>; b: Record<string, number>; shared: string[] };
  aspects: Aspect[];
  overlays: { who: "a" | "b"; body: Body; house: number }[]; // who's planet lands in the other's house
  coupleCenter: number;
  moonUncertain: boolean;
  matrix: { key: MatrixRow; a: number; b: number; together: number }[];
  share: string; // results-only code for /c/[code]
  score: number; // 0–100: how much of the closest links flow vs rub (see scoreOf). Not a verdict.
};

// Match score (Shan asked for one, 2026-12-24). Astrology has no standard score, so this one is simple and
// explainable: each close link counts more the tighter it is (1 / (1 + orb)); easy links count for, tricky
// against, conjunctions half for. Score = easy share of the total, squeezed into 35–95 so no couple reads as
// doomed or perfect.
export function scoreOf(aspects: Aspect[]) {
  let good = 0, all = 0;
  for (const x of aspects) {
    const w = 1 / (1 + x.orb);
    all += w;
    good += x.kind === "easy" ? w : x.kind === "intense" ? w / 2 : 0;
  }
  return all ? Math.round(35 + 60 * (good / all)) : 65;
}

// Side-by-side Destiny Matrix: each person's point, and the couple point (both added, reduced to 1–22).
const MATRIX_ROWS = ["A", "B", "C", "D", "E", "love", "money"] as const;
export type MatrixRow = (typeof MATRIX_ROWS)[number];

const digitsSum = (n: number) => String(n).split("").reduce((x, c) => x + Number(c), 0);
const arcana = (n: number) => { while (n > 22) n = digitsSum(n); return n; };

export function buildCompat(A: BirthInput, B: BirthInput, labels: [string, string]): Compat {
  const ca = chart(A), cb = chart(B);
  // Without a birth time the Moon can be ~7° off, more than any orb: leave out its links and houses.
  const pts = (c: ReturnType<typeof chart>) => {
    const out = { ...c.p, ...(c.h ? { Rising: c.h.asc } : {}) } as Partial<Record<Point, number>>;
    if (!c.timeKnown) delete out.Moon;
    return out as Record<Point, number>;
  };
  const pa = pts(ca), pb = pts(cb);

  const aspects: Aspect[] = [];
  for (const [k1, v1] of Object.entries(pa) as [Point, number][])
    for (const [k2, v2] of Object.entries(pb) as [Point, number][]) {
      if (GENERATIONAL.includes(k1 as Body) && GENERATIONAL.includes(k2 as Body)) continue;
      if ((k1 === "Node" && k2 === "Node")) continue;
      let x = Math.abs(v1 - v2) % 360;
      if (x > 180) x = 360 - x;
      for (const asp of ASPECTS) {
        const lim = SLOW.includes(k1) || SLOW.includes(k2) ? Math.min(asp.orb, 5) : asp.orb;
        const orb = Math.abs(x - asp.angle);
        if (orb <= lim) aspects.push({ a: k1, b: k2, name: asp.name, kind: asp.kind, orb: +orb.toFixed(1) });
      }
    }
  aspects.sort((x, y) => x.orb - y.orb);

  const elems = (c: ReturnType<typeof chart>) => {
    const out: Record<string, number> = { Fire: 0, Earth: 0, Air: 0, Water: 0 };
    for (const body of ["Sun", "Moon", "Mercury", "Venus", "Mars"] as Body[]) out[SIGN[signOf(c.p[body])].element]++;
    if (c.h) out[SIGN[signOf(c.h.asc)].element]++;
    return out;
  };
  const ea = elems(ca), eb = elems(cb);
  const top = (e: Record<string, number>) => Object.entries(e).filter(([, v]) => v >= 2).map(([k]) => k);
  const shared = top(ea).filter((k) => top(eb).includes(k));

  const overlays: Compat["overlays"] = [];
  const use = (c: ReturnType<typeof chart>) => OVERLAY.filter((body) => body !== "Moon" || c.timeKnown);
  if (cb.h) for (const body of use(ca)) overlays.push({ who: "a", body, house: placidusHouse(cb.h.cusps, ca.p[body]) });
  if (ca.h) for (const body of use(cb)) overlays.push({ who: "b", body, house: placidusHouse(ca.h.cusps, cb.p[body]) });

  const ma = matrix(A.birth_date), mb = matrix(B.birth_date);
  const s1 = arcana(ma.A + mb.A), s2 = arcana(ma.B + mb.B), s3 = arcana(ma.C + mb.C), s4 = arcana(s1 + s2 + s3);
  const person = (c: ReturnType<typeof chart>, b: BirthInput, label: string): Person => ({
    label, sun: signOf(c.p.Sun), moon: signOf(c.p.Moon), rising: c.h ? signOf(c.h.asc) : null,
    lifePath: dateNumbers(b.birth_date).lifePath, timeKnown: c.timeKnown,
  });
  const fa = fullMatrix(A.birth_date).points, fb = fullMatrix(B.birth_date).points;
  const pa2 = person(ca, A, labels[0]), pb2 = person(cb, B, labels[1]);
  const best = aspects.slice(0, 12);
  const coupleCenter = arcana(s1 + s2 + s3 + s4);
  const link = (x: Aspect) => ({ a: x.a, b: x.b, kind: x.name as "conjunct" });
  const share = encodeShare({
    names: [labels[0], labels[1]], sun: [pa2.sun, pb2.sun], moon: [pa2.moon, pb2.moon], rising: [pa2.rising, pb2.rising],
    lifePath: [pa2.lifePath, pb2.lifePath], center: coupleCenter,
    easy: best.filter((x) => x.kind === "easy").slice(0, 3).map(link), tricky: best.filter((x) => x.kind === "tricky").slice(0, 2).map(link),
  });
  return {
    matrix: MATRIX_ROWS.map((key) => ({ key, a: fa[key], b: fb[key], together: arcana(fa[key] + fb[key]) })),
    share,
    score: scoreOf(best),
    a: pa2, b: pb2,
    elements: { a: ea, b: eb, shared },
    aspects: best,
    overlays,
    coupleCenter,
    moonUncertain: !ca.timeKnown || !cb.timeKnown,
  };
}
