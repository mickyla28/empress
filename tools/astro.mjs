// Empress astrology calculator (prototype). Tropical zodiac, geocentric.
// Usage:
//   node tools/astro.mjs natal    --date 2005-12-28 --time 18:45 --utc 8 --lat 15.145 --lon 120.5887
//   node tools/astro.mjs synastry --a fixtures.local.json#shan --b fixtures.local.json#charles
//   node tools/astro.mjs transits --profile fixtures.local.json#shan --year 2027
// Limits (see CLAUDE.md "Mistakes to avoid"): mean lunar node (true node can differ ~1.5 deg),
// hand-rolled Placidus, fixed obliquity 23.4377. Verify against Swiss Ephemeris before shipping.
import * as A from "astronomy-engine";
import fs from "node:fs";

const R = Math.PI / 180;
const SIGNS = ["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
const norm = (x) => ((x % 360) + 360) % 360;
export const fmt = (x) => `${SIGNS[Math.floor(norm(x) / 30)]} ${(norm(x) % 30).toFixed(1)}`;
const BODIES = ["Mercury","Venus","Mars","Jupiter","Saturn","Uranus","Neptune","Pluto"];

export function meanNode(d) {
  const jd = d.getTime() / 864e5 + 2440587.5, T = (jd - 2451545) / 36525;
  return norm(125.0445479 - 1934.1362891 * T);
}

export function positions(d) {
  const r = { Sun: A.SunPosition(d).elon, Moon: A.EclipticGeoMoon(d).lon };
  for (const b of BODIES) r[b] = A.Ecliptic(A.GeoVector(b, d, true)).elon;
  r.Node = meanNode(d);
  return r;
}

export function houses(d, lat, lon) {
  const eps = 23.4377 * R, ramc = norm(A.SiderealTime(d) * 15 + lon) * R, phi = lat * R;
  const deg = (x) => norm(x / R);
  const asc = deg(Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))));
  const mc = deg(Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(eps)));
  const cusp = (off, frac, above) => {
    let ra = ramc + off * R;
    for (let i = 0; i < 50; i++) {
      const l = Math.atan2(Math.sin(ra), Math.cos(ra) * Math.cos(eps));
      const dec = Math.asin(Math.sin(eps) * Math.sin(l));
      const ad = Math.asin(Math.tan(phi) * Math.tan(dec));
      ra = above ? ramc + frac * (Math.PI / 2 + ad) : ramc + Math.PI - frac * (Math.PI / 2 - ad);
    }
    return deg(Math.atan2(Math.sin(ra), Math.cos(ra) * Math.cos(eps)));
  };
  const c = { 1: asc, 10: mc, 11: cusp(30, 1/3, true), 12: cusp(60, 2/3, true), 2: cusp(120, 2/3, false), 3: cusp(150, 1/3, false) };
  c[4] = norm(mc + 180); c[7] = norm(asc + 180); c[5] = norm(c[11] + 180); c[6] = norm(c[12] + 180); c[8] = norm(c[2] + 180); c[9] = norm(c[3] + 180);
  return { asc, mc, placidus: c };
}

export const placidusHouse = (c, x) => {
  for (let i = 1; i <= 12; i++) { const a = c[i], b = c[(i % 12) + 1]; if (norm(x - a) < norm(b - a)) return i; }
};
export const wholeSignHouse = (asc, x) => ((Math.floor(norm(x) / 30) - Math.floor(asc / 30) + 12) % 12) + 1;

export function natal({ date, time = "12:00", utc, lat, lon }) {
  const [y, m, dd] = date.split("-").map(Number), [hh, mm] = time.split(":").map(Number);
  const d = new Date(Date.UTC(y, m - 1, dd, hh, mm) - utc * 3600e3);
  const p = positions(d);
  const out = { utc: d.toISOString(), planets: {}, moonPhaseDeg: A.MoonPhase(d) };
  let h = null;
  if (lat != null && lon != null) { h = houses(d, lat, lon); out.asc = fmt(h.asc); out.mc = fmt(h.mc); out.cusps = Object.fromEntries(Object.entries(h.placidus).map(([k, v]) => [k, fmt(v)])); }
  for (const [k, v] of Object.entries(p)) out.planets[k] = { lon: v, pos: fmt(v), ...(h && { placidus: placidusHouse(h.placidus, v), wholeSign: wholeSignHouse(h.asc, v) }) };
  const bySign = {};
  for (const k of ["Sun","Moon",...BODIES]) (bySign[SIGNS[Math.floor(p[k] / 30)]] ??= []).push(k);
  out.stelliums = Object.entries(bySign).filter(([, v]) => v.length >= 3).map(([s, v]) => `${s}: ${v.join(", ")}`);
  out._raw = { p, h, d };
  return out;
}

const ASPECTS = [[0, "conjunct", 8], [60, "sextile", 5], [90, "square", 7], [120, "trine", 7], [180, "opposite", 8]];
const SLOW = ["Uranus","Neptune","Pluto","Node","Asc"];

export function synastry(a, b) {
  const pa = { ...a._raw.p, Asc: a._raw.h?.asc }, pb = { ...b._raw.p, Asc: b._raw.h?.asc };
  const hits = [];
  for (const [k1, v1] of Object.entries(pa)) for (const [k2, v2] of Object.entries(pb)) {
    if (v1 == null || v2 == null) continue;
    if (["Uranus","Neptune","Pluto"].includes(k1) && ["Uranus","Neptune","Pluto"].includes(k2)) continue; // generational
    let x = Math.abs(v1 - v2) % 360; if (x > 180) x = 360 - x;
    for (const [ang, name, orb] of ASPECTS) {
      const lim = SLOW.includes(k1) || SLOW.includes(k2) ? Math.min(orb, 5) : orb;
      if (Math.abs(x - ang) <= lim) hits.push({ orb: +Math.abs(x - ang).toFixed(1), text: `A ${k1} ${name} B ${k2}` });
    }
  }
  hits.sort((x, y) => x.orb - y.orb);
  const overlay = (from, to) => to._raw.h ? Object.fromEntries(Object.entries(from._raw.p).map(([k, v]) => [k, placidusHouse(to._raw.h.placidus, v)])) : null;
  return { aspects: hits, bPlanetsInAHouses: overlay(b, a), aPlanetsInBHouses: overlay(a, b) };
}

export function transits(n, year) {
  const pts = { ...n._raw.p, Asc: n._raw.h?.asc, MC: n._raw.h?.mc };
  const TP = ["Jupiter","Saturn","Uranus","Neptune","Pluto","Node"], hits = {};
  for (let day = 0; day < 366; day += 2) {
    const d = new Date(Date.UTC(year, 0, 1) + day * 864e5);
    for (const t of TP) {
      const L = t === "Node" ? meanNode(d) : A.Ecliptic(A.GeoVector(t, d, true)).elon;
      for (const [k, v] of Object.entries(pts)) {
        if (v == null) continue;
        let x = Math.abs(L - v) % 360; if (x > 180) x = 360 - x;
        for (const [ang, name] of ASPECTS) {
          if (t === "Node" && ang !== 0 && ang !== 180) continue;
          if (Math.abs(x - ang) <= (t === "Jupiter" ? 2 : 1.5)) (hits[`${t} ${name} natal ${k}`] ??= new Set()).add(d.getUTCMonth() + 1);
        }
      }
    }
  }
  const eclipses = [];
  let e = A.SearchGlobalSolarEclipse(new Date(Date.UTC(year, 0, 1)));
  while (e.peak.date.getUTCFullYear() === year) { eclipses.push(`solar ${e.kind} ${e.peak.date.toISOString().slice(0, 10)} ${fmt(A.SunPosition(e.peak.date).elon)}`); e = A.NextGlobalSolarEclipse(e.peak); }
  let l = A.SearchLunarEclipse(new Date(Date.UTC(year, 0, 1)));
  while (l.peak.date.getUTCFullYear() === year) { eclipses.push(`lunar ${l.kind} ${l.peak.date.toISOString().slice(0, 10)} ${fmt(A.EclipticGeoMoon(l.peak.date).lon)}`); l = A.NextLunarEclipse(l.peak); }
  return { transits: Object.fromEntries(Object.entries(hits).map(([k, v]) => [k, [...v].join(",")])), eclipses };
}

// ---- CLI ----
function arg(n) { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : undefined; }
function load(ref) {
  const [file, key] = ref.split("#");
  return JSON.parse(fs.readFileSync(new URL(file, import.meta.url)))[key];
}
const strip = (o) => { const { _raw, ...rest } = o; return rest; };
const cmd = process.argv[2];
if (cmd === "natal") {
  console.log(JSON.stringify(strip(natal({ date: arg("date"), time: arg("time"), utc: +arg("utc"), lat: arg("lat") && +arg("lat"), lon: arg("lon") && +arg("lon") })), null, 2));
} else if (cmd === "synastry") {
  console.log(JSON.stringify(synastry(natal(load(arg("a"))), natal(load(arg("b")))), null, 2));
} else if (cmd === "transits") {
  console.log(JSON.stringify(transits(natal(load(arg("profile"))), +arg("year")), null, 2));
} else if (cmd) {
  console.error("Commands: natal | synastry | transits");
  process.exit(1);
}
