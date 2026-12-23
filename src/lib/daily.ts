import "server-only";
import { BODIES, GENERATIONAL, moonPhase, positions, signOf, wholeSignHouse, zonedToUtc, type Body, type Sign } from "@/lib/calc/astro";
import { reduce } from "@/lib/calc/numbers";
import { chart } from "@/lib/report";
import type { BirthInput } from "@/lib/birth";

// Daily reading: today's sky (at local noon) against the natal chart.
// Orbs (CLAUDE.md transit rule): Jupiter 2°, other planets 1.5°, node only conjunct/opposite.
// The Moon moves ~13° a day, so for it we use 6° (about half a day either side of noon).
type Natal = Body | "Rising" | "Midheaven";
const ASPECTS = [
  { angle: 0, name: "conjunct" }, { angle: 60, name: "sextile" }, { angle: 90, name: "square" },
  { angle: 120, name: "trine" }, { angle: 180, name: "opposite" },
] as const;
const orbFor = (t: Body) => (t === "Moon" ? 6 : t === "Jupiter" ? 2 : 1.5);
const SLOW: Body[] = ["Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"];

export type Transit = { transit: Body; natal: Natal; aspect: string; orb: number; slow: boolean };
export type Daily = {
  date: string; moonSign: Sign; moonHouse: number | null; phase: string; personalDay: number;
  today: Transit[]; background: Transit[]; timeKnown: boolean;
};

export function buildDaily(b: BirthInput, date: string, timeZone: string): Daily {
  const natal = chart(b);
  const now = positions(zonedToUtc(date, "12:00", timeZone));
  const points = { ...natal.p, ...(natal.h ? { Rising: natal.h.asc, Midheaven: natal.h.mc } : {}) } as Record<Natal, number>;
  if (!natal.timeKnown) delete (points as Partial<Record<Natal, number>>).Moon; // natal Moon too uncertain for 1.5° orbs

  const hits: Transit[] = [];
  for (const t of BODIES)
    for (const [n, v] of Object.entries(points) as [Natal, number][]) {
      if (GENERATIONAL.includes(t) && GENERATIONAL.includes(n as Body)) continue; // everyone your age has these
      let x = Math.abs(now[t] - v) % 360;
      if (x > 180) x = 360 - x;
      for (const a of ASPECTS) {
        if (n === "Node" && a.angle !== 0 && a.angle !== 180) continue;
        const orb = Math.abs(x - a.angle);
        if (orb <= orbFor(t)) hits.push({ transit: t, natal: n, aspect: a.name, orb: +orb.toFixed(1), slow: SLOW.includes(t) });
      }
    }
  hits.sort((x, y) => x.orb / orbFor(x.transit) - y.orb / orbFor(y.transit));

  const [y, m, d] = date.split("-").map(Number);
  const [, bm, bd] = b.birth_date.split("-").map(Number);
  const personalYear = reduce(reduce(bm) + reduce(bd) + reduce(y), false);
  const personalDay = reduce(reduce(personalYear + reduce(m), false) + reduce(d), false);

  return {
    date, timeKnown: natal.timeKnown,
    moonSign: signOf(now.Moon),
    moonHouse: natal.h ? wholeSignHouse(natal.h.asc, now.Moon) : null,
    phase: moonPhase(zonedToUtc(date, "12:00", timeZone)),
    personalDay,
    today: hits.filter((h) => !h.slow).slice(0, 4),
    background: hits.filter((h) => h.slow).slice(0, 3),
  };
}
