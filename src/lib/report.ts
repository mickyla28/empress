import "server-only";
import { BODIES, GENERATIONAL, degIn, houses, moonPhase, placidusHouse, positions, signOf, wholeSignHouse, zonedToUtc, type Body, type Sign } from "@/lib/calc/astro";
import { birthCards, dateNumbers, fullMatrix, matrix, nameNumbers } from "@/lib/calc/numbers";
import type { BirthInput } from "@/lib/birth";

export type Placement = { body: Body; sign: Sign; deg: number; placidus: number | null; whole: number | null };
export type Report = {
  name: string | null; date: string; time: string | null; place: string;
  timeKnown: boolean;
  placements: Placement[];
  asc: { sign: Sign; deg: number } | null;
  mc: { sign: Sign; deg: number } | null;
  moonSigns: Sign[]; // two entries when the Moon changes sign during an unknown-time birth day
  stelliums: { sign: Sign; bodies: Body[]; generational: Body[] }[];
  moonPhase: string;
  numbers: ReturnType<typeof dateNumbers> & { name: ReturnType<typeof nameNumbers> | null };
  matrix: ReturnType<typeof matrix>;
  matrixFull: ReturnType<typeof fullMatrix>;
  birthDate: string;
  birthCards: number[];
};

// Raw chart: positions (noon if no time) and houses (only with a time).
export function chart(b: BirthInput) {
  const timeKnown = !!b.birth_time;
  const at = zonedToUtc(b.birth_date, b.birth_time ?? "12:00", b.timezone);
  return { at, timeKnown, p: positions(at), h: timeKnown ? houses(at, b.latitude, b.longitude) : null };
}

export function buildReport(b: BirthInput): Report {
  const { at, timeKnown, p, h } = chart(b);
  const order: Body[] = [...BODIES, "Node"];
  const placements = order.map((body) => ({
    body, sign: signOf(p[body]), deg: +degIn(p[body]).toFixed(1),
    placidus: h ? placidusHouse(h.cusps, p[body]) : null,
    whole: h ? wholeSignHouse(h.asc, p[body]) : null,
  }));

  let moonSigns: Sign[] = [signOf(p.Moon)];
  if (!timeKnown) {
    const start = signOf(positions(zonedToUtc(b.birth_date, "00:00", b.timezone)).Moon);
    const end = signOf(positions(zonedToUtc(b.birth_date, "23:59", b.timezone)).Moon);
    if (start !== end) moonSigns = [start, end];
  }

  const bySign = new Map<Sign, Body[]>();
  for (const body of BODIES) bySign.set(signOf(p[body]), [...(bySign.get(signOf(p[body])) ?? []), body]);
  const stelliums = [...bySign].filter(([, v]) => v.length >= 3).map(([sign, bodies]) => ({ sign, bodies, generational: bodies.filter((x) => GENERATIONAL.includes(x)) }));

  return {
    name: b.full_name, date: b.birth_date, time: b.birth_time, place: b.birth_place, timeKnown,
    placements,
    asc: h ? { sign: signOf(h.asc), deg: +degIn(h.asc).toFixed(1) } : null,
    mc: h ? { sign: signOf(h.mc), deg: +degIn(h.mc).toFixed(1) } : null,
    moonSigns, stelliums, moonPhase: moonPhase(at),
    numbers: { ...dateNumbers(b.birth_date), name: b.full_name ? nameNumbers(b.full_name) : null },
    matrix: matrix(b.birth_date),
    matrixFull: fullMatrix(b.birth_date),
    birthDate: b.birth_date,
    birthCards: birthCards(b.birth_date),
  };
}
