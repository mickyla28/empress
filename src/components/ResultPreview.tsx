import Link from "next/link";
import { arcanaName } from "@/lib/calc/numbers";
import { energy } from "@/lib/energies";
import { NUMBER } from "@/lib/meanings";
import { buildReport } from "@/lib/report";

// A short, real preview of a reading for a made-up person, shown wherever a visitor has no data yet
// (Shan, 2026-12-24: every page shows value before asking for anything). Same maths as a real reading.
async function maya() {
  "use cache";
  const r = buildReport({ full_name: "Maya", birth_date: "1997-03-11", birth_time: "21:10", birth_place: "Lisbon, Portugal", latitude: 38.72, longitude: -9.14, timezone: "Europe/Lisbon" });
  const sun = r.placements.find((p) => p.body === "Sun")!.sign;
  return { sun, moon: r.moonSigns[0], rising: r.asc?.sign ?? null, lifePath: r.numbers.lifePath, center: r.matrix.E };
}

export default async function ResultPreview({ href, label }: { href: string; label: string }) {
  const m = await maya();
  const e = energy(m.center);
  return (
    <section className="card preview" aria-label="Sample reading">
      <p className="sample-tag">Sample reading · Maya, made up</p>
      <dl className="pv-grid">
        <div><dt>Sun</dt><dd>{m.sun}</dd></div>
        <div><dt>Moon</dt><dd>{m.moon}</dd></div>
        <div><dt>Rising</dt><dd>{m.rising ?? "Needs a time"}</dd></div>
        <div><dt>Life Path</dt><dd>{m.lifePath}</dd></div>
        <div><dt>Matrix center</dt><dd>{m.center} · {arcanaName(m.center, "marseille")}</dd></div>
      </dl>
      <p className="hook">{e.hook}</p>
      <p className="muted small">Life Path {m.lifePath}: {NUMBER[m.lifePath]} Yours also gets every planet, the North Node story, numerology, the full matrix wheel and tarot birth cards.</p>
      <Link className="btn fill" href={href}>{label}</Link>
    </section>
  );
}
