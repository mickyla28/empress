import "server-only";
import * as A from "astronomy-engine";

// Ported from tools/astro.mjs. Checked against Swiss Ephemeris 2.10 on 2026-12-12:
// planets within 0.005°, Asc/MC/Placidus cusps within 0.001°. The node is the MEAN node
// (the true node can differ by up to ~1.5°); label it as such.
const R = Math.PI / 180;
export const SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"] as const;
export type Sign = (typeof SIGNS)[number];
export const BODIES = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"] as const;
export type Body = (typeof BODIES)[number] | "Node";
export const GENERATIONAL: Body[] = ["Uranus", "Neptune", "Pluto"];

export const norm = (x: number) => ((x % 360) + 360) % 360;
export const signOf = (x: number): Sign => SIGNS[Math.floor(norm(x) / 30)];
export const degIn = (x: number) => norm(x) % 30;

function meanNode(d: Date) {
  const jd = d.getTime() / 864e5 + 2440587.5, T = (jd - 2451545) / 36525;
  return norm(125.0445479 - 1934.1362891 * T);
}

export function positions(d: Date): Record<Body, number> {
  const r = { Sun: A.SunPosition(d).elon, Moon: A.EclipticGeoMoon(d).lon } as Record<Body, number>;
  for (const b of BODIES.slice(2)) r[b] = A.Ecliptic(A.GeoVector(b as A.Body, d, true)).elon;
  r.Node = meanNode(d);
  return r;
}

export function houses(d: Date, lat: number, lon: number) {
  const eps = 23.4377 * R, ramc = norm(A.SiderealTime(d) * 15 + lon) * R, phi = lat * R;
  const deg = (x: number) => norm(x / R);
  const asc = deg(Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))));
  const mc = deg(Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(eps)));
  const cusp = (off: number, frac: number, above: boolean) => {
    let ra = ramc + off * R;
    for (let i = 0; i < 50; i++) {
      const l = Math.atan2(Math.sin(ra), Math.cos(ra) * Math.cos(eps));
      const dec = Math.asin(Math.sin(eps) * Math.sin(l));
      const ad = Math.asin(Math.tan(phi) * Math.tan(dec));
      ra = above ? ramc + frac * (Math.PI / 2 + ad) : ramc + Math.PI - frac * (Math.PI / 2 - ad);
    }
    return deg(Math.atan2(Math.sin(ra), Math.cos(ra) * Math.cos(eps)));
  };
  const c: Record<number, number> = { 1: asc, 10: mc, 11: cusp(30, 1 / 3, true), 12: cusp(60, 2 / 3, true), 2: cusp(120, 2 / 3, false), 3: cusp(150, 1 / 3, false) };
  c[4] = norm(mc + 180); c[7] = norm(asc + 180); c[5] = norm(c[11] + 180); c[6] = norm(c[12] + 180); c[8] = norm(c[2] + 180); c[9] = norm(c[3] + 180);
  return { asc, mc, cusps: c };
}

export const placidusHouse = (c: Record<number, number>, x: number) => {
  for (let i = 1; i <= 12; i++) { const a = c[i], b = c[(i % 12) + 1]; if (norm(x - a) < norm(b - a)) return i; }
  return 12;
};
export const wholeSignHouse = (asc: number, x: number) => ((Math.floor(norm(x) / 30) - Math.floor(norm(asc) / 30) + 12) % 12) + 1;

// Moon phase name from the Sun–Moon angle (0 = new moon).
export function moonPhase(d: Date) {
  const a = A.MoonPhase(d);
  const names = ["New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous", "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent"];
  return names[Math.floor(((a + 22.5) % 360) / 45)];
}

// Local birth date/time in an IANA zone -> UTC instant (handles historical offsets and DST).
export function zonedToUtc(date: string, time: string, timeZone: string) {
  const [y, m, d] = date.split("-").map(Number), [hh, mm] = time.split(":").map(Number);
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  const offsetAt = (t: number) => {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(t)).map((x) => [x.type, x.value]));
    return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute) - t;
  };
  let t = guess - offsetAt(guess);
  t = guess - offsetAt(t);
  return new Date(t);
}

// Moon right now, for /journal: phase name, Sun–Moon angle (0 new, 180 full), and the next new and full moon.
export function moonNow(d: Date) {
  const angle = A.MoonPhase(d);
  return {
    name: moonPhase(d), angle,
    nextNew: A.SearchMoonPhase(0, d, 35)!.date.toISOString(),
    nextFull: A.SearchMoonPhase(180, d, 35)!.date.toISOString(),
  };
}
export type MoonNow = ReturnType<typeof moonNow>;
