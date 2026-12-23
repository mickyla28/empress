// Share links for compatibility results (/c/[code]). The code holds RESULTS only: first names, Sun/Moon/Rising
// signs, Life Paths, the couple matrix center and the top links. Never birth dates, times or places.
// Matrix points A–C are left out on purpose: A is the birth day and B the birth month.
// Everything is re-checked on the way in, because anyone can edit a URL.
import { SIGNS, type Sign } from "@/lib/calc/astro";

const POINTS = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto", "Node", "Rising"] as const;
const KINDS = ["conjunct", "sextile", "square", "trine", "opposite"] as const;
const LIFE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33];

export type ShareLink = { a: string; b: string; kind: (typeof KINDS)[number] };
export type Share = {
  names: [string, string];
  sun: [Sign, Sign]; moon: [Sign, Sign]; rising: [Sign | null, Sign | null];
  lifePath: [number, number]; center: number;
  easy: ShareLink[]; tricky: ShareLink[];
};

const cleanName = (s: unknown) => (typeof s === "string" ? s.replace(/[^\p{L}\p{M} '.-]/gu, "").trim().slice(0, 24) : "") || "Someone";
const sign = (x: unknown) => (SIGNS.includes(x as Sign) ? (x as Sign) : null);

function toB64(s: string) {
  const bytes = new TextEncoder().encode(s);
  let bin = ""; bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function fromB64(s: string) {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}

export function encodeShare(s: Share): string {
  const link = (l: ShareLink) => [POINTS.indexOf(l.a as never), POINTS.indexOf(l.b as never), KINDS.indexOf(l.kind)];
  return toB64(JSON.stringify([1, s.names, s.sun, s.moon, s.rising, s.lifePath, s.center, s.easy.map(link), s.tricky.map(link)]));
}

export function decodeShare(code: string): Share | null {
  if (!/^[A-Za-z0-9_-]{10,600}$/.test(code)) return null;
  try {
    const [v, names, sun, moon, rising, lp, center, easy, tricky] = JSON.parse(fromB64(code));
    if (v !== 1) return null;
    const pair = <T,>(x: unknown, f: (y: unknown) => T) => (Array.isArray(x) && x.length === 2 ? ([f(x[0]), f(x[1])] as [T, T]) : null);
    const s2 = pair(sun, sign), m2 = pair(moon, sign), r2 = pair(rising, (x) => (x === null ? null : sign(x)));
    const l2 = pair(lp, (x) => (LIFE.includes(x as number) ? (x as number) : null));
    const n2 = pair(names, cleanName);
    if (!s2 || !m2 || !r2 || !l2 || !n2 || s2.includes(null) || m2.includes(null) || l2.includes(null)) return null;
    if (!Number.isInteger(center) || center < 1 || center > 22) return null;
    const links = (x: unknown): ShareLink[] =>
      (Array.isArray(x) ? x : []).slice(0, 4).flatMap((l) =>
        Array.isArray(l) && POINTS[l[0]] && POINTS[l[1]] && KINDS[l[2]] ? [{ a: POINTS[l[0]], b: POINTS[l[1]], kind: KINDS[l[2]] }] : []);
    return { names: n2, sun: s2 as [Sign, Sign], moon: m2 as [Sign, Sign], rising: r2, lifePath: l2 as [number, number], center, easy: links(easy), tricky: links(tricky) };
  } catch {
    return null;
  }
}
